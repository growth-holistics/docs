#!/usr/bin/env node
/**
 * Transform OpenAPI spec links from Redoc hash-based format to Docusaurus paths.
 *
 * Redoc format:  #tag/Jobs/operation/Jobs_Get
 * Docusaurus:    /api/v2/reference/jobs-get
 *
 * Usage: node scripts/transform-openapi.js <input.yml> <output.yml>
 */

const fs = require('fs');

const input = process.argv[2];
const output = process.argv[3];

if (!input || !output) {
  console.error('Usage: node transform-openapi.js <input.yml> <output.yml>');
  process.exit(1);
}

let content = fs.readFileSync(input, 'utf8');

// Transform operation links: #tag/TagName/operation/Operation_Id -> /api/v2/reference/operation-id
// Example: #tag/Jobs/operation/Jobs_Get -> /api/v2/reference/jobs-get
content = content.replace(
  /#tag\/[A-Za-z-]+\/operation\/([A-Za-z_]+)/g,
  (match, operationId) => {
    const slug = operationId.toLowerCase().replace(/_/g, '-');
    return `/api/v2/reference/${slug}`;
  }
);

// Transform tag-only links: #tag/TagName -> /api/v2/reference/tag-name
// Example: #tag/Jobs -> /api/v2/reference/jobs
// Use negative lookahead to avoid matching #tag/X/operation/... (already handled above)
content = content.replace(
  /#tag\/([A-Za-z-]+)(?!\/)/g,
  (match, tagName) => {
    const slug = tagName.toLowerCase();
    return `/api/v2/reference/${slug}`;
  }
);

fs.writeFileSync(output, content);
console.log(`Transformed: ${input} -> ${output}`);
