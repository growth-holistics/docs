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
 *
 * Requires Pandoc on PATH (https://pandoc.org). Most people should NOT run this
 * by hand — use the "Export DPA" GitHub Action (.github/workflows/export-dpa.yml),
 * which runs it for you and gives you the file to download.
 */

import fs from 'fs';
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
const outPath = path.resolve(
  getArg('out', path.join(DOCS_ROOT, 'dpa-export', 'Holistics-DPA.docx')),
);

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
    // admonition fences (:::tip Title ... :::) -> keep inner text only
    .replace(/^:::[a-z]+(?:\s+.*)?$/gim, '')
    .replace(/^:::$/gim, '')
    // strip JSX-style <div style={{...}}> wrappers, keep inner content
    .replace(/<div[^>]*>/gi, '')
    .replace(/<\/div>/gi, '')
    // decode the HTML entities used in the source
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&#10;/g, '\n');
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
  .replace(/%%SIGNATORY%%/g, pick('signatory'));

// ---- write intermediate markdown + run pandoc ---------------------------
fs.mkdirSync(path.dirname(outPath), {recursive: true});
const mdPath = outPath.replace(/\.docx$/, '') + `.${profile}.md`;
fs.writeFileSync(mdPath, resolved, 'utf8');
console.log(`Wrote intermediate markdown: ${mdPath}`);

try {
  execFileSync('pandoc', [mdPath, '--from=markdown', '-o', outPath], {
    stdio: 'inherit',
  });
  console.log(`\n✅ Exported ${profile} DPA -> ${outPath}`);
} catch (err) {
  console.error(
    '\n❌ Pandoc failed or is not installed. Install from https://pandoc.org\n' +
      `   The assembled markdown is still available at: ${mdPath}`,
  );
  process.exit(1);
}
