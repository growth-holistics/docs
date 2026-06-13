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
 *   node script/export-doc.mjs --in docs/docs/security-compliance/terms-of-service.md
 *   node script/export-doc.mjs --in <md> --out /tmp/x.docx
 *
 * Output defaults to dpa-export/<source-basename>.docx. Requires Pandoc on PATH.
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
  if (!/%%CONTACT%%|%%SIGNATORY%%/.test(text)) return text;
  const vars = yaml.load(fs.readFileSync(path.join(SEC, '_dpa.vars.yml'), 'utf8'));
  const pick = (key) => {
    const v = vars?.[key]?.[profile];
    if (v === undefined) throw new Error(`Missing _dpa.vars.yml -> ${key}.${profile}`);
    return v;
  };
  return text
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
    // Blank paragraphs inserted above the signature table so there is room to
    // sign (the signed Google Doc leaves vertical space before the block).
    const sigSpacing = '<w:p/>'.repeat(7);

    // Drop fixed layout so columns autofit to the full width set below.
    xml = xml.replace(/<w:tblLayout w:type="fixed"\s*\/>/g, '');

    // Normalise each table to 100% page width, then choose borders per table:
    // the signature block (the one containing "Signature:") gets transparent
    // borders and 7 blank lines above it; every other table keeps visible
    // single-line borders so sub-processor / data tables read as proper boxes.
    xml = xml.replace(/<w:tbl>[\s\S]*?<\/w:tbl>/g, (tbl) => {
      const isSignature = tbl.includes('Signature:');
      const borders = isSignature ? invisibleBorders : visibleBorders;
      const out = tbl.replace(
        /<w:tblW\b[^>]*\/>/g,
        `<w:tblW w:type="pct" w:w="5000"/>${borders}`,
      );
      return isSignature ? sigSpacing + out : out;
    });

    fs.writeFileSync(docXml, xml, 'utf8');

    fs.rmSync(docxPath, {force: true});
    execFileSync('zip', ['-qq', '-X', '-r', docxPath, '.'], {cwd: tmp});
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
}

// ---- run ----------------------------------------------------------------
const resolved = resolveTokens(clean(fs.readFileSync(inPath, 'utf8')))
  // blank paragraph after "Last Updated" so it isn't crammed against the next line
  .replace(
    /^(_Last Updated:[^\n]*_|\*\*Last updated\*\*:[^\n]*)$/gim,
    '$1\n\n&nbsp;',
  );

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
