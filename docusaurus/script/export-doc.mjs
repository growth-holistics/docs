#!/usr/bin/env node
/*
 * Export a SINGLE legal Markdown page to a self-contained .docx.
 *
 * Unlike export-dpa.mjs (which reassembles the DPA + all its annexes into one
 * document), this is a generic one-file exporter for pages that stand on their
 * own — e.g. the Terms of Service, or the DPA body by itself. It strips
 * Docusaurus/MDX-only syntax, resolves the DPA's %%CONTACT%%/%%SIGNATORY%%
 * tokens when present, and runs Pandoc (Markdown -> HTML -> .docx) so the raw
 * <ol type="a"> lettered lists and signatory <table> survive as native,
 * editable Word lists/tables.
 *
 *   node script/export-doc.mjs --in docs/docs/legal/terms-of-service.md
 *   node script/export-doc.mjs --in <md> --out /tmp/x.docx
 *   node script/export-doc.mjs --in <md> --signatory      # append a signing block
 *   node script/export-doc.mjs --in <md> --title "Custom Title"
 *
 * The document title comes from the source's sidebar_label (title case) by
 * default; --title overrides it. --signatory appends the signature block to the
 * .docx only (it is never a token in the Markdown, so it stays off the public
 * site). Output defaults to dpa-export/<source-basename>.docx. Requires Pandoc.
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
const inArg = getArg('in', null);
if (!inArg) {
  console.error('Usage: node script/export-doc.mjs --in <markdown file> [--out <docx>]');
  process.exit(1);
}
const inPath = path.resolve(inArg);
const profile = getArg('profile', 'legal'); // for DPA token resolution

const base = path.basename(inPath).replace(/\.mdx?$/, '');
const outPath = path.resolve(
  getArg('out', path.join(DOCS_ROOT, 'dpa-export', `${base}.docx`)),
);

// Reuse the DPA's reference doc (Arial + heading styles from the signed Google
// Doc) so exports look consistent. Pass --reference-doc none to skip.
const refArg = getArg('reference-doc', path.join(__dirname, 'dpa-reference.docx'));
const referenceDoc =
  refArg !== 'none' && fs.existsSync(refArg) ? path.resolve(refArg) : null;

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
    // drop admonition blocks entirely, content included (:::tip ... :::)
    .replace(/^:::[a-z]+\b.*\n[\s\S]*?^:::[ \t]*$/gim, '')
    // strip JSX-style wrappers (<div style={{...}}>, <span ... className=...>),
    // keep inner text. The ToS uses a JSX <span> for a material-icons glyph.
    .replace(/<(div|span)\b[^>]*>/gi, '')
    .replace(/<\/(div|span)>/gi, '')
    // <strong>/<b> -> markdown emphasis (Pandoc honors ** inside HTML lists)
    .replace(/<\/?(?:strong|b)>/gi, '**')
    // decode the HTML entities used in the source
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&#10;/g, '\n');
}

// ---- DPA token resolution (no-op for files without the tokens) ----------
function resolveTokens(text) {
  if (!/%%CONTACT(_NAME|_POSITION|_EMAIL)?%%|%%SIGNATORY%%/.test(text)) return text;
  const vars = yaml.load(fs.readFileSync(path.join(SEC, '_dpa.vars.yml'), 'utf8'));
  const pick = (key) => {
    const v = vars?.[key]?.[profile];
    if (v === undefined) throw new Error(`Missing _dpa.vars.yml -> ${key}.${profile}`);
    return v;
  };
  return text
    .replace(/%%CONTACT_NAME%%/g, pick('contact_name'))
    .replace(/%%CONTACT_POSITION%%/g, pick('contact_position'))
    .replace(/%%CONTACT_EMAIL%%/g, pick('contact_email'))
    .replace(/%%CONTACT%%/g, pick('contact'))
    .replace(/%%SIGNATORY%%/g, pick('signatory'));
}

// ---- docx post-processing (bullets + tables) ----------------------------
// Same fixes as export-dpa.mjs: swap the Symbol/Wingdings bullet glyphs (which
// render as boxes in many viewers) for plain Unicode bullets in Arial, and give
// tables full width + visible borders.
function postProcessDocx(docxPath) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'doc-docx-'));
  try {
    execFileSync('unzip', ['-qq', '-o', docxPath, '-d', tmp]);

    const numXml = path.join(tmp, 'word', 'numbering.xml');
    if (fs.existsSync(numXml)) {
      let n = fs.readFileSync(numXml, 'utf8');
      n = n
        .replace(//g, '●') // Symbol bullet   -> ● (solid circle)
        .replace(//g, '▪') // Wingdings square -> ▪ (small square)
        .replace(/w:(ascii|hAnsi|cs)="(?:Symbol|Wingdings)"/g, 'w:$1="Arial"');
      fs.writeFileSync(numXml, n, 'utf8');
    }

    const docXml = path.join(tmp, 'word', 'document.xml');
    let xml = fs.readFileSync(docXml, 'utf8');

    // --- tight lists: restore their bullets -------------------------------
    // Pandoc tags items in a "tight" list (markdown bullets with no blank line
    // between them) with the paragraph style "Compact". Our reference doc,
    // exported from the signed Google Doc, never defines that style, so those
    // items lose their list bullet and render as flush-left paragraphs while
    // "loose" lists (blank line between items) render fine. Dropping the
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

    // Build a full-width tblBorders block with the given border value:
    // "single" for data tables (visible boxes) and "none" for the signature
    // block (invisible/transparent lines).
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

    // Drop fixed layout so columns autofit to the full width set below.
    xml = xml.replace(/<w:tblLayout w:type="fixed"\s*\/>/g, '');

    // Normalise each table to 100% page width, then choose borders per table.
    // The signature block (a table containing "Signature:") gets transparent
    // borders, and each of its rows is marked <w:cantSplit/> so the whole block
    // stays on one page instead of breaking across a page boundary. Every other
    // table keeps visible single-line borders so data tables read as boxes.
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
        // inconsistently across Word and LibreOffice. Replace the whole run
        // with a real paragraph break carrying a fixed space-before, so the gap
        // lands reliably between "Signature:" and the name block everywhere.
        // Single <w:br/> between the name/date lines aren't touched.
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
    // against the content above it. Insert an empty spacer paragraph right
    // before the signature table; the keepNext pass below binds it to the table
    // so they never separate across a page break.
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
    // sub-headings use letters or roman numerals, so they are not matched.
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

    fs.writeFileSync(docXml, xml, 'utf8');

    fs.rmSync(docxPath, {force: true});
    execFileSync('zip', ['-qq', '-X', '-r', docxPath, '.'], {cwd: tmp});
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
}

// ---- run ----------------------------------------------------------------
const rawSrc = fs.readFileSync(inPath, 'utf8');

// Title for the .docx heading. The website renders the title from frontmatter,
// but clean() strips frontmatter, so without this the export would have no
// header (unlike the DPA, whose title is a heading in its body). Prefer
// sidebar_label: per the docs style guide the frontmatter `title` is sentence
// case ("Terms of service") for the web page, while sidebar_label is title
// case ("Terms of Service") — the latter reads correctly as a document title
// and matches the left nav. Override with --title; prepend it as an H1 below.
const fmMatch = rawSrc.match(/^---\n([\s\S]*?)\n---\n/);
const frontmatter = fmMatch ? yaml.load(fmMatch[1]) || {} : {};
const titleArg = getArg('title', null);
// Auto-derived titles get a "Holistics" prefix so a standalone export reads as
// a branded legal document ("Holistics Terms of Service"), consistent with the
// DPA's "Holistics Data Processing Agreement". Skip the prefix if it is already
// there; an explicit --title is always used verbatim.
const autoTitle = frontmatter.sidebar_label || frontmatter.title || base;
const docTitle =
  titleArg ?? (/^holistics\b/i.test(autoTitle) ? autoTitle : `Holistics ${autoTitle}`);

// Optionally append the signature block (export only). Deliberately NOT a
// %%SIGNATORY%% token in the Markdown: that would render on the public docs
// site too. Pass --signatory to add it just to the .docx, reusing the DPA's
// signatory block from _dpa.vars.yml for the chosen profile.
const wantSignatory = args.includes('--signatory');

let cleaned = clean(rawSrc);
if (wantSignatory && !/%%SIGNATORY%%/.test(cleaned)) {
  cleaned += '\n\n%%SIGNATORY%%';
}

let resolved = resolveTokens(cleaned)
  // blank paragraph after "Last Updated" so it isn't crammed against the next line
  .replace(
    /^(_Last Updated:[^\n]*_|\*\*Last updated\*\*:[^\n]*)$/gim,
    '$1\n\n&nbsp;',
  );

// Prepend the document title as a heading, unless the body already opens with
// its own heading. Use H2 (##) to match the DPA export's title level (and the
// reference doc's heading styling).
if (docTitle && !/^\s*#{1,6}\s/.test(resolved)) {
  resolved = `## ${docTitle}\n\n${resolved}`;
}

fs.mkdirSync(path.dirname(outPath), {recursive: true});
const mdPath = outPath.replace(/\.docx$/, '') + '.md';
fs.writeFileSync(mdPath, resolved, 'utf8');
console.log(`Wrote intermediate markdown: ${mdPath}`);

try {
  const htmlPath = mdPath.replace(/\.md$/, '.html');
  execFileSync('pandoc', [mdPath, '--from=markdown', '--to=html', '-o', htmlPath]);
  const pandocArgs = [htmlPath, '--from=html', '-o', outPath];
  if (referenceDoc) pandocArgs.push(`--reference-doc=${referenceDoc}`);
  execFileSync('pandoc', pandocArgs, {stdio: 'inherit'});
  postProcessDocx(outPath);
  console.log(
    `\n✅ Exported ${base}${referenceDoc ? ' (styled from dpa-reference.docx)' : ''} -> ${outPath}`,
  );
} catch (err) {
  console.error(
    '\n❌ Export failed (Pandoc missing, or post-processing error).\n' +
      `   ${err?.message ?? err}\n` +
      `   The assembled markdown is still available at: ${mdPath}`,
  );
  process.exit(1);
}
