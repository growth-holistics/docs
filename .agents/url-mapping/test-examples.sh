#!/bin/bash

# URL Generation Test Examples
# This script demonstrates how get-doc-url.js handles various file types

echo "=== Holistics Documentation URL Generation Examples ==="
echo ""

echo "1. Standard documentation file:"
echo "   File: docusaurus/docs/api/jobs.md"
echo -n "   URL:  "
node .agents/url-mapping/get-doc-url.js docusaurus/docs/api/jobs.md
echo ""

echo "2. Index file (becomes parent directory):"
echo "   File: docusaurus/docs/api/index.md"
echo -n "   URL:  "
node .agents/url-mapping/get-doc-url.js docusaurus/docs/api/index.md
echo ""

echo "3. Nested documentation:"
echo "   File: docusaurus/docs/as-code/better-than-yaml.md"
echo -n "   URL:  "
node .agents/url-mapping/get-doc-url.js docusaurus/docs/as-code/better-than-yaml.md
echo ""

echo "4. Release notes with custom slug (relative to /release-notes):"
echo "   File: docusaurus/release-notes/2023/02-12.md"
echo "   Slug: 2023-02-api-data-alert"
echo -n "   URL:  "
node .agents/url-mapping/get-doc-url.js docusaurus/release-notes/2023/02-12.md
echo ""

echo "5. Release notes with relative slug (recent example):"
echo "   File: docusaurus/release-notes/2026/filter-auto-apply.md"
echo "   Slug: filter-auto-apply (no year prefix)"
echo -n "   URL:  "
node .agents/url-mapping/get-doc-url.js docusaurus/release-notes/2026/filter-auto-apply.md
echo ""

echo "6. Error handling - non-existent file:"
echo "   File: docusaurus/docs/fake/file.md"
node .agents/url-mapping/get-doc-url.js docusaurus/docs/fake/file.md 2>&1 | head -1
echo ""

echo "=== Testing Complete ==="
