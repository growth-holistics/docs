#!/usr/bin/env node

/**
 * Get Documentation URL from File Path
 *
 * This script determines the final public URL for a given markdown file
 * in the Holistics documentation repository by parsing frontmatter and
 * applying Docusaurus routing rules.
 *
 * Usage:
 *   node .agents/get-doc-url.js <file-path>
 *   node .agents/get-doc-url.js docusaurus/docs/aml/models.md
 *
 * Output:
 *   https://docs.holistics.io/aml/models
 */

const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://docs.holistics.io';

function extractFrontmatter(content) {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return {};
  }

  const frontmatterText = match[1];
  const frontmatter = {};

  // Parse YAML-like frontmatter (simple key-value pairs)
  const lines = frontmatterText.split('\n');
  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;

    const key = line.substring(0, colonIndex).trim();
    let value = line.substring(colonIndex + 1).trim();

    // Remove quotes if present
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    frontmatter[key] = value;
  }

  return frontmatter;
}

function getDocUrl(filePath) {
  // Normalize path separators
  filePath = filePath.replace(/\\/g, '/');

  // Check if file exists
  const absolutePath = path.resolve(filePath);
  if (!fs.existsSync(absolutePath)) {
    return { error: `File not found: ${filePath}` };
  }

  // Read file content
  const content = fs.readFileSync(absolutePath, 'utf8');
  const frontmatter = extractFrontmatter(content);

  // Determine the route base path based on the file location
  // Docs: routeBasePath: '/' (root)
  // Release Notes: routeBasePath: '/release-notes'
  let routeBasePath = '';
  let isReleaseNotes = false;

  if (filePath.includes('/docs/')) {
    routeBasePath = '';  // Docs are at root
  } else if (filePath.includes('/release-notes/')) {
    routeBasePath = 'release-notes';  // Release notes have their own base
    isReleaseNotes = true;
  }

  // If custom slug exists in frontmatter, use it
  if (frontmatter.slug) {
    let slug = frontmatter.slug;

    // If slug starts with /, it's absolute from site root
    if (slug.startsWith('/')) {
      return {
        url: BASE_URL + slug,
        source: 'frontmatter slug (absolute)',
        slug: frontmatter.slug
      };
    }

    // Otherwise, it's relative to the routeBasePath
    const finalPath = routeBasePath ? `${routeBasePath}/${slug}` : slug;

    return {
      url: `${BASE_URL}/${finalPath}`,
      source: 'frontmatter slug (relative to routeBasePath)',
      slug: frontmatter.slug,
      routeBasePath: routeBasePath || '/',
      resolvedPath: finalPath
    };
  }

  // Extract relative path from docs or release-notes directory
  let relativePath = '';

  if (filePath.includes('/docs/')) {
    relativePath = filePath.split('/docs/')[1];
  } else if (filePath.includes('/release-notes/')) {
    relativePath = 'release-notes/' + filePath.split('/release-notes/')[1];
  } else {
    return { error: 'File path must be under docusaurus/docs/ or docusaurus/release-notes/' };
  }

  // Remove .md or .mdx extension
  relativePath = relativePath.replace(/\.mdx?$/, '');

  // Handle index.md files (they become the parent directory URL)
  if (relativePath.endsWith('/index')) {
    relativePath = relativePath.replace(/\/index$/, '');
  }

  // Build final URL
  const url = relativePath ? `${BASE_URL}/${relativePath}` : BASE_URL;

  return {
    url,
    source: 'file path',
    relativePath
  };
}

// CLI Usage
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error('Usage: node get-doc-url.js <file-path>');
    console.error('Example: node get-doc-url.js docusaurus/docs/aml/models.md');
    process.exit(1);
  }

  const filePath = args[0];
  const result = getDocUrl(filePath);

  if (result.error) {
    console.error('Error:', result.error);
    process.exit(1);
  }

  console.log(result.url);
}

module.exports = { getDocUrl };
