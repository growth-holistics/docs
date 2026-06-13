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
const SEC = path.join(DOCS_ROOT, 'docs/docs/security-compliance');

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

    // --- tables: full width, with borders chosen per table ----------------
    // Pandoc tags every table with <w:tblStyle w:val="Table"/>, but that style
    // doesn't exist in the Google Doc we use as the reference, so tables render
    // borderless. Their widths are also inconsistent ("auto" shrinks the
    // signatory box and some sub-processor tables to a stub). Normalise each
    // table to 100% page width, then choose borders per table: data tables
    // (sub-processor lists) get visible single-line borders so they read as
    // proper boxes, while the signature block (the table containing
    // "Signature:") gets transparent borders and 7 blank lines above it for
    // room to sign. <w:tblW> only ever appears in a table's <w:tblPr>, so
    // appending the borders right after it lands them in the right place.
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
    const sigSpacing = '<w:p/>'.repeat(7);

    // Drop fixed layout so columns autofit to the full width we set below.
    xml = xml.replace(/<w:tblLayout w:type="fixed"\s*\/>/g, '');
    xml = xml.replace(/<w:tbl>[\s\S]*?<\/w:tbl>/g, (tbl) => {
      const isSignature = tbl.includes('Signature:');
      const borders = isSignature ? invisibleBorders : visibleBorders;
      const out = tbl.replace(
        /<w:tblW\b[^>]*\/>/g,
        `<w:tblW w:type="pct" w:w="5000"/>${borders}`,
      );
      return isSignature ? sigSpacing + out : out;
    });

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

// ---- assemble the full document -----------------------------------------
let master = read('data-processing-agreement.md');

// The main body ends with the %%SIGNATORY%% token (the signature block). The
// annexes (1-3 and the SCC annexes 4A/4B/5) each live in their own file and are
// only linked from the DPA page, so we reassemble the full document from those
// files here, appended after the signature block.
const SPLIT = '%%SIGNATORY%%';
const splitAt = master.indexOf(SPLIT);
if (splitAt === -1) {
  throw new Error(`Could not find "${SPLIT}" marker in data-processing-agreement.md`);
}
const beforeAnnex = master.slice(0, splitAt + SPLIT.length);

const full = [
  clean(beforeAnnex).trim(),
  annexBody('annex-subject-matter.md', 'Annex 1: Subject Matter and Details of Data Processing'),
  annexBody('annex-security-measures.md', 'Annex 2: Security Measures'),
  annexBody('annex-sub-processors.md', 'Annex 3: List of Holistics Sub-Processors'),
  annexBody('annex-eu-scc-controller-to-processor.md', 'Annex 4A: EU SCC Module 2 (Controller to Processor)'),
  annexBody('annex-eu-scc-processor-to-processor.md', 'Annex 4B: EU SCC Module 3 (Processor to Processor)'),
  annexBody('annex-uk-scc.md', 'Annex 5: UK SCC (Controller to Processor)'),
].join('\n\n');

// ---- inject token values for the chosen profile -------------------------
const resolved = full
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
