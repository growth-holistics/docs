/**
 * Postinstall patch for docusaurus-theme-openapi-docs.
 *
 * This script fixes crashes caused by circular $ref in OpenAPI schemas.
 * When schemas have circular references (e.g., Condition -> Is -> Condition),
 * the allof-merge library produces sparse arrays with null entries, and marks
 * circular refs with the string 'circular()' instead of an object.
 *
 * This script applies four surgical patches:
 *   1. getSchemaName() - returns "" for null/undefined schema
 *   2. AnyOneOf - filters out null/undefined entries before mapping
 *   3. Properties & DiscriminatorNode - guards against discriminator being
 *      the string 'circular()' instead of an object, preventing
 *      "Cannot create property 'mapping' on string 'circular()'" errors
 *   4. findDiscriminator() - returns undefined for null/undefined schema,
 *      preventing "Cannot read properties of undefined (reading 'discriminator')"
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

function patchDiscriminatorCircularGuard() {
  const filePath = path.join(THEME_ROOT, "theme/Schema/index.js");
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, "utf8");
  const marker = "// [PATCHED] guard against circular discriminator string";

  if (content.includes(marker)) return; // already patched

  // Guard against discriminator being a string like 'circular()'
  // in Properties component
  const original1 = "if (discriminator && !discriminator.mapping) {";
  const patched1 = `if (discriminator && typeof discriminator === 'object' && !discriminator.mapping) { ${marker}`;

  if (content.includes(original1)) {
    content = content.replace(original1, patched1);
    console.log("[patch] Applied circular discriminator guard to Properties in Schema/index.js");
  }

  // Guard in DiscriminatorNode - check if discriminator.mapping exists before accessing
  const original2 = "if (!discriminator.mapping) {\n    Object.entries(discriminatedSchemas)";
  const patched2 = `if (typeof discriminator === 'object' && !discriminator.mapping) { // [PATCHED] circular guard\n    Object.entries(discriminatedSchemas)`;

  if (content.includes(original2)) {
    content = content.replace(original2, patched2);
    console.log("[patch] Applied circular discriminator guard to DiscriminatorNode in Schema/index.js");
  }

  fs.writeFileSync(filePath, content, "utf8");
}

function patchFindDiscriminator() {
  const filePath = path.join(THEME_ROOT, "theme/Schema/index.js");
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, "utf8");
  const marker = "// [PATCHED] null guard for findDiscriminator";

  if (content.includes(marker)) return; // already patched

  // Add null guard at the start of findDiscriminator
  const original = "const findDiscriminator = (schema) => {\n  if (schema.discriminator)";
  const patched = `const findDiscriminator = (schema) => {\n  ${marker}\n  if (!schema) return undefined;\n  if (schema.discriminator)`;

  if (!content.includes(original)) {
    console.warn("[patch] Could not find findDiscriminator pattern in Schema/index.js — skipping");
    return;
  }

  content = content.replace(original, patched);
  fs.writeFileSync(filePath, content, "utf8");
  console.log("[patch] Applied null guard to findDiscriminator in Schema/index.js");
}

patchSchemaJs();
patchSchemaIndexJs();
patchDiscriminatorCircularGuard();
patchFindDiscriminator();
