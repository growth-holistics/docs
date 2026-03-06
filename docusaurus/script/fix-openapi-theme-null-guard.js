/**
 * Postinstall patch for docusaurus-theme-openapi-docs.
 *
 * The allof-merge library produces sparse arrays with null entries when merging
 * duplicate anyOf/oneOf arrays inside allOf schemas (common with circular $ref).
 * The theme's AnyOneOf component then crashes calling getSchemaName(undefined).
 *
 * This script applies two surgical null guards:
 *   1. getSchemaName() returns "" for null/undefined schema
 *   2. AnyOneOf filters out null/undefined entries before mapping
 */
const fs = require("fs");
const path = require("path");

const THEME_ROOT = path.resolve(
  __dirname,
  "../node_modules/docusaurus-theme-openapi-docs/lib"
);

function patchSchemaJs() {
  const filePath = path.join(THEME_ROOT, "markdown/schema.js");
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, "utf8");
  const marker = "// [PATCHED] null guard for getSchemaName";

  if (content.includes(marker)) return; // already patched

  // Add null guard at the top of getSchemaName
  const original = "function getSchemaName(schema, circular) {\n    if (schema.items)";
  const patched = `function getSchemaName(schema, circular) {\n    ${marker}\n    if (!schema) return "";\n    if (schema.items)`;

  if (!content.includes(original)) {
    console.warn("[patch] Could not find getSchemaName pattern in schema.js — skipping");
    return;
  }

  content = content.replace(original, patched);
  fs.writeFileSync(filePath, content, "utf8");
  console.log("[patch] Applied null guard to getSchemaName in schema.js");
}

function patchSchemaIndexJs() {
  const filePath = path.join(THEME_ROOT, "theme/Schema/index.js");
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, "utf8");
  const marker = "// [PATCHED] filter null entries from anyOf/oneOf";

  if (content.includes(marker)) return; // already patched

  // Filter null entries before mapping in AnyOneOf
  // The original code: schema[key]?.map((anyOneSchema, index) => {
  const original = "schema[key]?.map((anyOneSchema, index) => {";
  const patched = `schema[key]?.filter(Boolean).map((anyOneSchema, index) => { ${marker}`;

  if (!content.includes(original)) {
    console.warn("[patch] Could not find AnyOneOf map pattern in Schema/index.js — skipping");
    return;
  }

  content = content.replace(original, patched);
  fs.writeFileSync(filePath, content, "utf8");
  console.log("[patch] Applied null filter to AnyOneOf in Schema/index.js");
}

patchSchemaJs();
patchSchemaIndexJs();
