#!/usr/bin/env node
/*
 * Export the Data Processing Agreement to a single self-contained document.
 *
 * The DPA is authored once as Markdown in the docs site, split across a few
 * files for the website. This script reassembles those pieces into ONE
 * document, injects the `legal` profile values from _dpa.vars.yml (real
 * contact + signatory), strips Docusaurus/MDX-only syntax, and runs Pandoc to
 * produce a .docx that a customer's legal team can redline.
 *
 *   node script/export-dpa.mjs                 # -> dpa-export/Holistics-DPA.docx
 *   node script/export-dpa.mjs --profile web   # redacted version (rarely needed)
 *   node script/export-dpa.mjs --out /tmp/x.docx
 *   node script/export-dpa.mjs --columns 2     # two newspaper columns (default is 1)
 *
 * The output is a single-column document styled (fonts, headings) from the
 * signed Google Doc (https://go.holistics.io/dpa) via --reference-doc. Pass
 * --columns 2 for a two-column layout; Pandoc's markdown->docx writer has no
 * column knob, so we post-process the .docx (it is a zip) to set the column
 * count + tighter margins on the document's section properties directly. Note
 * that wide tables (e.g. the sub-processor lists) get cramped in two columns.
 *
 * Requires Pandoc on PATH (https://pandoc.org). Most people should NOT run this
 * by hand — use the "Export DPA" GitHub Action (.github/workflows/export-dpa.yml),
 * which runs it for you and gives you the file to download.
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import {fileURLToPath} from 'url';
import {execFileSync} from 'child_process';
import yaml from 'js-yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCS_ROOT = path.resolve(__dirname, '..'); // docusaurus/
const SEC = path.join(DOCS_ROOT, 'docs/docs/legal');

// ---- args ---------------------------------------------------------------
const args = process.argv.slice(2);
const getArg = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 && args[i + 1] ? args[i + 1] : def;
};
const profile = getArg('profile', 'legal'); // 'legal' | 'web'
const columns = Math.max(1, parseInt(getArg('columns', '1'), 10) || 1);
const outPath = path.resolve(
  getArg('out', path.join(DOCS_ROOT, 'dpa-export', 'Holistics-DPA.docx')),
);

// Style template exported from the signed Google Doc (https://go.holistics.io/dpa).
// Pandoc reads fonts (Arial) and heading styles from this so the output matches
// the real document. Override with --reference-doc; pass "none" to skip it.
const refArg = getArg('reference-doc', path.join(__dirname, 'dpa-reference.docx'));
const referenceDoc =
  refArg !== 'none' && fs.existsSync(refArg) ? path.resolve(refArg) : null;

// ---- load token values --------------------------------------------------
const vars = yaml.load(fs.readFileSync(path.join(SEC, '_dpa.vars.yml'), 'utf8'));
const pick = (key) => {
  const v = vars?.[key]?.[profile];
  if (v === undefined) throw new Error(`Missing _dpa.vars.yml -> ${key}.${profile}`);
  return v;
};

const read = (file) => fs.readFileSync(path.join(SEC, file), 'utf8');

// ---- markdown cleanup (Docusaurus/MDX -> Pandoc-friendly) ---------------
function clean(md) {
  return md
    // drop YAML frontmatter
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    // drop <head>...</head> (noindex meta etc.)
    .replace(/<head>[\s\S]*?<\/head>/gi, '')
    // drop HTML comments
    .replace(/<!--[\s\S]*?-->/g, '')
    // drop MDX expression comments {/* ... */}
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    // drop admonition blocks entirely, content included. Removes the top
    // ":::tip Where to sign this document" callout and each annex's redundant
    // ":::info Notes" ("this is part of the DPA") block, so the export starts at
    // the document's own heading.
    .replace(/^:::[a-z]+\b.*\n[\s\S]*?^:::[ \t]*$/gim, '')
    // strip JSX-style <div style={{...}}> wrappers, keep inner content
    .replace(/<div[^>]*>/gi, '')
    .replace(/<\/div>/gi, '')
    // Pandoc keeps the TEXT inside inline <strong>/<b> within HTML-block lists
    // but drops the bold styling, so convert them to markdown emphasis (which it
    // does honor). The source keeps <strong> because the website renders it
    // reliably; here we translate for the .docx writer.
    .replace(/<\/?(?:strong|b)>/gi, '**')
    // decode the HTML entities used in the source
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&#10;/g, '\n');
}

// ---- docx post-processing (bullets + columns + margins) -----------------
// A .docx is a zip, so we unzip, rewrite a couple of XML parts, and re-zip.
// Uses the `unzip`/`zip` CLIs (present on macOS and CI).
//
//  - numbering.xml: Pandoc renders bullet lists with the char U+F0B7 in the
//    "Symbol" font (and Wingdings for sub-levels). Many viewers lack those
//    fonts and show a box / "X" instead of a bullet, so we swap them for plain
//    Unicode bullets in Arial (matching the Google Doc's solid "●").
//  - document.xml: the page layout (column count, margins) lives in the
//    body-level <w:sectPr>; we set the requested column count and tighten
//    margins so two columns have room to breathe.
function postProcessDocx(docxPath, numColumns) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dpa-docx-'));
  try {
    execFileSync('unzip', ['-qq', '-o', docxPath, '-d', tmp]);

    // --- bullets: kill the Symbol/Wingdings glyphs that render as "X" -----
    const numXml = path.join(tmp, 'word', 'numbering.xml');
    if (fs.existsSync(numXml)) {
      let n = fs.readFileSync(numXml, 'utf8');
      n = n
        .replace(//g, '●') // Symbol bullet  -> ● (solid circle)
        .replace(//g, '▪') // Wingdings sq.  -> ▪ (small square)
        .replace(
          /w:(ascii|hAnsi|cs)="(?:Symbol|Wingdings)"/g,
          'w:$1="Arial"',
        );
      fs.writeFileSync(numXml, n, 'utf8');
    }

    const docXml = path.join(tmp, 'word', 'document.xml');
    let xml = fs.readFileSync(docXml, 'utf8');

    // --- tight lists: restore their bullets -------------------------------
    // Pandoc tags items in a "tight" list (markdown bullets with no blank line
    // between them) with the paragraph style "Compact". Our reference doc never
    // defines that style, so those items lose their list bullet and render as
    // flush-left paragraphs while "loose" lists render fine. Dropping the
    // dangling style reference lets them fall back to default list formatting,
    // so the bullet (from their intact <w:numPr>) shows again.
    xml = xml.replace(/<w:pStyle w:val="Compact"\s*\/>/g, '');

    // --- paragraph spacing: separate the numbered clauses -----------------
    // The reference doc sets no space after a paragraph, so every block sits
    // flush against the next: the numbered X.X clauses (which are plain
    // paragraphs, not list items) and the X.X.X bullets alike. Add a half-line
    // (120 twips ≈ 6pt) of space after paragraphs by default, on docDefaults so
    // it applies document-wide (individual styles can still override). This is
    // what gives each clause its own breathing room.
    const stylesXml = path.join(tmp, 'word', 'styles.xml');
    if (fs.existsSync(stylesXml)) {
      let st = fs.readFileSync(stylesXml, 'utf8');
      if (/<w:pPrDefault>[\s\S]*?<w:spacing\b[^>]*\/>/.test(st)) {
        // docDefaults already has a default <w:spacing> (line height): add w:after.
        st = st.replace(
          /(<w:pPrDefault>[\s\S]*?<w:spacing\b)([^>]*?)(\s*\/>)/,
          (m, a, attrs, c) =>
            /w:after=/.test(attrs) ? m : `${a}${attrs} w:after="120"${c}`,
        );
      } else if (/<w:pPrDefault>\s*<w:pPr>/.test(st)) {
        st = st.replace(
          /<w:pPrDefault>\s*<w:pPr>/,
          '<w:pPrDefault><w:pPr><w:spacing w:after="120"/>',
        );
      } else if (/<w:docDefaults>/.test(st)) {
        st = st.replace(
          '<w:docDefaults>',
          '<w:docDefaults><w:pPrDefault><w:pPr><w:spacing w:after="120"/></w:pPr></w:pPrDefault>',
        );
      }
      fs.writeFileSync(stylesXml, st, 'utf8');
    }

    // --- tables: full width, with borders chosen per table ----------------
    // Pandoc tags every table with <w:tblStyle w:val="Table"/>, but that style
    // doesn't exist in the Google Doc we use as the reference, so tables render
    // borderless. Their widths are also inconsistent ("auto" shrinks the
    // signatory box and some sub-processor tables to a stub). Normalise each
    // table to 100% page width, then choose borders per table: data tables
    // (sub-processor lists) get visible single-line borders so they read as
    // proper boxes, while the signature block (the table containing
    // "Signature:") gets transparent borders (its signing room comes from the
    // blank lines baked into the %%SIGNATORY%% table itself). <w:tblW> only
    // ever appears in a table's <w:tblPr>, so appending the borders right after
    // it lands them in the right place.
    const mkBorders = (val) => {
      const edge = (e) =>
        `<w:${e} w:val="${val}" w:sz="4" w:space="0" w:color="auto"/>`;
      return (
        '<w:tblBorders>' +
        ['top', 'left', 'bottom', 'right', 'insideH', 'insideV']
          .map(edge)
          .join('') +
        '</w:tblBorders>'
      );
    };
    const visibleBorders = mkBorders('single');
    const invisibleBorders = mkBorders('none');

    // Inject a child element (e.g. <w:keepNext/>) into a paragraph's <w:pPr>,
    // creating the <w:pPr> if absent. Shared by the keep-table-together pass
    // below and the keep-paragraph-above-signature pass further down.
    const addPPrChild = (p, child) => {
      if (/<w:pStyle [^>]*\/>/.test(p))
        return p.replace(/(<w:pStyle [^>]*\/>)/, `$1${child}`);
      if (/<w:pPr>/.test(p)) return p.replace('<w:pPr>', `<w:pPr>${child}`);
      if (/<w:pPr\/>/.test(p))
        return p.replace('<w:pPr/>', `<w:pPr>${child}</w:pPr>`);
      return p.replace(/^(<w:p\b[^>]*>)/, `$1<w:pPr>${child}</w:pPr>`);
    };

    // Keep an entire table on a single page. Mark every row <w:cantSplit/> so a
    // row never breaks mid-cell, then bind every row but the last to the row
    // after it with <w:keepNext/> on its paragraphs. A table that no longer
    // fits in the space left on the current page then moves wholesale to the
    // top of the next page instead of splitting across the break. The only case
    // Word can't honor is a table taller than a full page (already at the top
    // of a page and impossible to keep whole): keepNext can't manufacture space
    // that isn't there, so that table falls back to a natural break.
    const keepWhole = (tbl) => {
      const rows = tbl.match(/<w:tr\b[\s\S]*?<\/w:tr>/g) || [];
      let i = 0;
      return tbl.replace(/<w:tr\b[\s\S]*?<\/w:tr>/g, (row) => {
        const last = i === rows.length - 1;
        i += 1;
        let r = row.replace(/(<w:tr\b[^>]*>)(\s*<w:trPr>)?/, (m, open, trPr) =>
          trPr
            ? `${open}${trPr}<w:cantSplit/>`
            : `${open}<w:trPr><w:cantSplit/></w:trPr>`,
        );
        if (!last) {
          r = r.replace(/<w:p\b[^>]*>[\s\S]*?<\/w:p>/g, (p) =>
            addPPrChild(p, '<w:keepNext/>'),
          );
        }
        return r;
      });
    };

    // Drop fixed layout so columns autofit to the full width we set below.
    xml = xml.replace(/<w:tblLayout w:type="fixed"\s*\/>/g, '');
    xml = xml.replace(/<w:tbl>[\s\S]*?<\/w:tbl>/g, (tbl) => {
      const isSignature = tbl.includes('Signature:');
      const isParties = tbl.includes('Data exporter (Customer)');
      const borders = isSignature ? invisibleBorders : visibleBorders;

      // The Annex 1 "List of parties" table is a digital fill-in form: the
      // data-exporter column is left blank for the customer to type into. Pin a
      // fixed layout with explicit column widths so that empty column keeps a
      // generous, predictable width (instead of collapsing under autofit while
      // the long importer address hogs the row), and give each body row a
      // minimum height so a blank cell is still a visible box to click into.
      if (isParties) {
        // twips: label | exporter (blank) | importer; sums to the 9360 page
        // text width (Letter 12240 - 2x1440 margins).
        const cols = [1980, 3780, 3600];
        const grid =
          '<w:tblGrid>' +
          cols.map((w) => `<w:gridCol w:w="${w}"/>`).join('') +
          '</w:tblGrid>';
        let out = tbl
          .replace(
            /<w:tblW\b[^>]*\/>/,
            `<w:tblW w:type="dxa" w:w="9360"/>${borders}<w:tblLayout w:type="fixed"/>`,
          )
          .replace(/<w:tblGrid>[\s\S]*?<\/w:tblGrid>/, grid);
        // Width each cell to match its column (cells cycle label/exporter/importer).
        let col = 0;
        out = out.replace(/<w:tc><w:tcPr\s*\/>/g, () => {
          const w = cols[col % cols.length];
          col += 1;
          return `<w:tc><w:tcPr><w:tcW w:type="dxa" w:w="${w}"/></w:tcPr>`;
        });
        // Minimum height on the body rows (the header row already has <w:trPr>).
        out = out.replace(
          /<w:tr><w:tc>/g,
          '<w:tr><w:trPr><w:trHeight w:hRule="atLeast" w:val="567"/></w:trPr><w:tc>',
        );
        return keepWhole(out);
      }

      let out = tbl.replace(
        /<w:tblW\b[^>]*\/>/g,
        `<w:tblW w:type="pct" w:w="5000"/>${borders}`,
      );
      if (isSignature) {
        // The signing gap. The source puts a run of <w:br/> between
        // "Signature:" and the name block, but a stack of line breaks renders
        // inconsistently (Word and LibreOffice place the gap differently, which
        // is what made it look like the space sat on the wrong side). Replace
        // the whole run with a real paragraph break carrying a fixed
        // space-before, so the gap lands reliably between "Signature:" and the
        // name block in every viewer. Single <w:br/> between the name/date
        // lines aren't touched (they're not consecutive runs of two or more).
        out = out.replace(
          /(?:<w:r><w:br\s*\/><\/w:r>){2,}/g,
          '</w:p><w:p><w:pPr><w:spacing w:before="2400" w:after="0"/></w:pPr>',
        );
      }
      // keepWhole marks every row <w:cantSplit/>, which for the single-row
      // signature block keeps "Signature:" on the same page as the name/date
      // lines below it.
      return keepWhole(out);
    });

    // Breathing room above each signature block so "Signature:" isn't crammed
    // against the content above it (e.g. the last sub-processor table). Insert
    // an empty spacer paragraph right before the signature table; the keepNext
    // pass below then binds that spacer to the table so they never separate
    // across a page break.
    xml = xml.replace(
      /(<w:tbl>(?:(?!<\/w:tbl>)[\s\S])*?Signature:)/g,
      '<w:p><w:pPr><w:spacing w:before="360" w:after="0"/></w:pPr></w:p>$1',
    );

    // Keep the paragraph directly above each signature block on the same page
    // as it (<w:keepNext/>), so the signature always has some content above it
    // rather than being orphaned at the top of an otherwise-empty page.
    xml = xml.replace(
      /<w:p\b[^>]*>(?:(?!<\/w:p>)[\s\S])*<\/w:p>(?=\s*<w:tbl>(?:(?!<\/w:tbl>)[\s\S])*?Signature:)/g,
      (p) => addPPrChild(p, '<w:keepNext/>'),
    );

    // Start each annex on a fresh page. Annex top headings are Heading2
    // paragraphs whose text begins with "Annex <digit>"; internal annex
    // sub-headings use letters or roman numerals, so they are not matched
    // (nor are the "Core documents and annexes" links, which aren't Heading2).
    // Match against the paragraph's *concatenated* run text, not a single
    // <w:t>: Pandoc sometimes splits a heading into separate runs (e.g.
    // "Annex" / " " / "4: ...") and a per-run test would miss "Annex 4".
    xml = xml.replace(
      /<w:p\b[^>]*>(?:(?!<\/w:p>)[\s\S])*<\/w:p>/g,
      (p) => {
        if (!/<w:pStyle w:val="Heading2"\s*\/>/.test(p)) return p;
        const text = (p.match(/<w:t[^>]*>(.*?)<\/w:t>/g) || [])
          .map((t) => t.replace(/<[^>]+>/g, ''))
          .join('');
        return /^\s*Annex \d/.test(text)
          ? p.replace(
              /(<w:pStyle w:val="Heading2"\s*\/>)/,
              '$1<w:pageBreakBefore/>',
            )
          : p;
      },
    );

    // --- page layout: columns + margins -----------------------------------
    if (numColumns > 1) {
      // Newspaper-style columns with a ~0.3in gutter between them.
      const cols = `<w:cols w:num="${numColumns}" w:space="425" w:equalWidth="1"/>`;
      // Tighter margins (~0.75in). Twips: 1in = 1440.
      const pgMar =
        '<w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080" ' +
        'w:header="720" w:footer="720" w:gutter="0"/>';

      const beforeCols = xml;
      xml = xml
        .replace(/<w:cols\b[^>]*\/>/g, cols)
        .replace(/<w:cols\b[^>]*>[\s\S]*?<\/w:cols>/g, cols);
      if (xml === beforeCols) {
        // No <w:cols> found (unexpected) — inject one into each body sectPr.
        xml = xml.replace(/<\/w:sectPr>/g, `${cols}</w:sectPr>`);
      }
      if (/<w:pgMar\b[^>]*\/>/.test(xml)) {
        xml = xml.replace(/<w:pgMar\b[^>]*\/>/g, pgMar);
      } else {
        // Bare Pandoc output (no reference doc) omits page size/margins.
        const pgSz = '<w:pgSz w:w="12240" w:h="15840"/>'; // US Letter
        xml = xml.replace(/<w:sectPr>/g, `<w:sectPr>${pgSz}${pgMar}`);
      }
    }

    fs.writeFileSync(docXml, xml, 'utf8');

    // Re-zip from inside the extracted dir so paths stay relative. Rebuild
    // fresh to avoid stale entries.
    fs.rmSync(docxPath, {force: true});
    execFileSync('zip', ['-qq', '-X', '-r', docxPath, '.'], {cwd: tmp});
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
}

// Pull the body of an annex file: drop frontmatter + the ":::info Notes" block,
// then prepend a clean heading so it reads as a section of the whole document.
function annexBody(file, heading) {
  const body = clean(read(file)).trim();
  return `## ${heading}\n\n${body}`;
}

// ---- SCC incorporation by reference -------------------------------------
// The full verbatim text of the EU SCCs (Module 2/3) and the UK Addendum is
// ~100KB of fixed, unmodifiable Commission/ICO boilerplate — the bulk of the
// exported page count, and nothing a customer can redline (EU SCC Clause 2
// forbids altering it). The party-specific Appendix content the SCCs rely on
// lives in this DPA's Annex 1 (list of parties / description of transfer /
// competent SA), Annex 2 (security measures) and Annex 3 (sub-processors), all
// of which stay in the export. So the signing copy incorporates the SCCs by
// reference (version-pinned to the official instrument) instead of reproducing
// them; the website annex pages keep the full text as a convenience reference.
const sccByReference = `## Annex 4: Standard Contractual Clauses (incorporated by reference)

The Standard Contractual Clauses identified below are incorporated into this DPA by reference and form an integral part of it. The applicable Module is determined by the Customer's actual role under European Data Protection Law (see **Annex 1.A**), and the Appendix/Annexes to the Standard Contractual Clauses are populated by **Annex 1** (Subject Matter and Details of Data Processing), **Annex 2** (Security Measures) and **Annex 3** (List of Holistics Sub-Processors) of this DPA.

By signing this DPA, the parties are deemed to have executed the Standard Contractual Clauses identified below as of the effective date of this DPA. No signature in addition to this DPA is required.

**(a) EU Standard Contractual Clauses.** The Standard Contractual Clauses approved by European Commission Implementing Decision (EU) 2021/914 of 4 June 2021, in their official published form, comprising:

- **Module Two (Controller to Processor)** — applies, to the extent that the Customer acts as a controller of the personal data in the Customer Database; and
- **Module Three (Processor to Processor)** — applies, to the extent that the Customer acts as a processor on behalf of one or more third-party controllers (for example, in embedded analytics deployments).

The applicable Module is determined by the Customer's actual role under European Data Protection Law (see Annex 1.A); where the role is mixed, each Module applies to the corresponding processing. These Clauses are referred to elsewhere in this DPA as Annex 4.

Official text: https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj. An unmodified convenience copy (both Modules) is published at https://docs.holistics.io/legal/annex-eu-scc.

**(b) UK International Data Transfer Addendum.** The International Data Transfer Addendum to the EU Commission Standard Contractual Clauses, version B1.0, issued by the UK Information Commissioner under section 119A of the Data Protection Act 2018 and in force from 21 March 2022, applies to Restricted Transfers subject to the UK GDPR (referred to elsewhere in this DPA as Annex 5).

Official text: https://ico.org.uk/for-organisations/guide-to-data-protection/guide-to-the-general-data-protection-regulation-gdpr/international-data-transfer-agreement-and-guidance/. An unmodified convenience copy is published at https://docs.holistics.io/legal/annex-uk-scc (Annex 5).

**(c) Precedence and no modification.** The Standard Contractual Clauses are reproduced on the Holistics documentation site for convenience only. To the extent of any conflict between a convenience copy and the official text published at the source identified above, the official text prevails. The parties have not modified the Standard Contractual Clauses; any commercial or operational terms agreed between the parties are set out in this DPA and do not amend the Standard Contractual Clauses.`;

// ---- assemble the full document -----------------------------------------
let master = read('data-processing-agreement.md');

// Document title. The body no longer carries an in-body heading (it duplicated
// the frontmatter title on the web page), so inject it here as the .docx's
// top heading. Derived from sidebar_label with a "Holistics" prefix, matching
// export-doc.mjs, so the export keeps its "Holistics Data Processing Agreement
// (DPA)" header.
const dpaFm = (master.match(/^---\n([\s\S]*?)\n---\n/) || [])[1];
const dpaMeta = dpaFm ? yaml.load(dpaFm) || {} : {};
const dpaAutoTitle = dpaMeta.sidebar_label || dpaMeta.title || 'Data Processing Agreement';
const docTitle = /^holistics\b/i.test(dpaAutoTitle)
  ? dpaAutoTitle
  : `Holistics ${dpaAutoTitle}`;

// The main body ends with the %%SIGNATORY%% token (the signature block). The
// annexes (1-3) each live in their own file and are only linked from the DPA
// page, so we reassemble the full document from those files here, appended
// after the signature block. The SCC annexes (4A/4B/5) are incorporated by
// reference (see sccByReference above) rather than reproduced verbatim.
const SPLIT = '%%SIGNATORY%%';
const splitAt = master.indexOf(SPLIT);
if (splitAt === -1) {
  throw new Error(`Could not find "${SPLIT}" marker in data-processing-agreement.md`);
}
const beforeAnnex = master.slice(0, splitAt + SPLIT.length);

const full = [
  `## ${docTitle}`,
  clean(beforeAnnex).trim(),
  annexBody('annex-subject-matter.md', 'Annex 1: Subject Matter and Details of Data Processing'),
  annexBody('annex-security-measures.md', 'Annex 2: Security Measures'),
  annexBody('annex-sub-processors.md', 'Annex 3: List of Holistics Sub-Processors'),
  sccByReference,
].join('\n\n');

// ---- inject token values for the chosen profile -------------------------
const resolved = full
  .replace(/%%CONTACT_NAME%%/g, pick('contact_name'))
  .replace(/%%CONTACT_POSITION%%/g, pick('contact_position'))
  .replace(/%%CONTACT_EMAIL%%/g, pick('contact_email'))
  .replace(/%%CONTACT%%/g, pick('contact'))
  .replace(/%%SIGNATORY%%/g, pick('signatory'))
  // Add a blank paragraph after each "Last Updated" line so it isn't crammed
  // against the next section, matching the Google Doc. Pandoc collapses plain
  // blank lines, so we drop in an explicit empty (&nbsp;) paragraph.
  .replace(
    /^(_Last Updated:[^\n]*_|\*\*Last updated\*\*:[^\n]*)$/gim,
    '$1\n\n&nbsp;',
  );

// ---- write intermediate markdown + run pandoc ---------------------------
fs.mkdirSync(path.dirname(outPath), {recursive: true});
const mdPath = outPath.replace(/\.docx$/, '') + `.${profile}.md`;
fs.writeFileSync(mdPath, resolved, 'utf8');
console.log(`Wrote intermediate markdown: ${mdPath}`);

try {
  // Convert Markdown -> HTML -> .docx (two Pandoc passes) rather than straight
  // Markdown -> .docx. The DPA body is authored almost entirely as raw HTML
  // (<ol type="a"> lettered lists, nested sub-lists, the signatory <table>).
  // Pandoc's *markdown* reader passes raw HTML through untouched, so the .docx
  // writer flattens those lettered lists into plain paragraphs and drops HTML
  // tables. Pandoc's *html* reader parses them into native lists/tables instead,
  // so going through HTML preserves the a/b/c nesting and the editable signatory
  // table. The intermediate .html is kept next to the .md for debugging.
  const htmlPath = mdPath.replace(/\.md$/, '.html');
  execFileSync('pandoc', [mdPath, '--from=markdown', '--to=html', '-o', htmlPath]);
  const pandocArgs = [htmlPath, '--from=html', '-o', outPath];
  if (referenceDoc) pandocArgs.push(`--reference-doc=${referenceDoc}`);
  execFileSync('pandoc', pandocArgs, {stdio: 'inherit'});
  postProcessDocx(outPath, columns);
  console.log(
    `\n✅ Exported ${profile} DPA (${columns}-column${referenceDoc ? ', styled from dpa-reference.docx' : ''}) -> ${outPath}`,
  );
} catch (err) {
  console.error(
    '\n❌ Export failed (Pandoc missing, or post-processing error).\n' +
      `   ${err?.message ?? err}\n` +
      `   The assembled markdown is still available at: ${mdPath}`,
  );
  process.exit(1);
}
