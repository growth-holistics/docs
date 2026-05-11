# Holistics Documentation URL Mapping Guide

This guide explains how to infer the final documentation URL from markdown file paths in this repository. This is essential when referencing Holistics documentation in RFP responses or external communications.

## Quick Start: Use the Script

**For agents:** The most reliable way to get the documentation URL for any file is to run the provided script:

```bash
node .agents/url-mapping/get-doc-url.js <file-path>
```

**Examples:**

```bash
# Standard doc file
$ node .agents/url-mapping/get-doc-url.js docusaurus/docs/api/jobs.md
https://docs.holistics.io/api/jobs

# Index file
$ node .agents/url-mapping/get-doc-url.js docusaurus/docs/api/index.md
https://docs.holistics.io/api

# Release notes (with custom slug)
$ node .agents/url-mapping/get-doc-url.js docusaurus/release-notes/2023/02-12.md
https://docs.holistics.io/2023-02-api-data-alert
```

The script handles:
- Custom `slug` fields in frontmatter
- Index file routing (`index.md` → parent directory URL)
- Release notes paths
- API documentation paths

## Base URL

All documentation is hosted at: **https://docs.holistics.io**

## URL Mapping Rules

### Standard File Path to URL Conversion

The general rule for converting a markdown file path to its public URL:

```
docusaurus/docs/{path}/{filename}.md → https://docs.holistics.io/{path}/{filename}
```

**Examples:**

| File Path | Public URL |
|-----------|------------|
| `docusaurus/docs/aml/models.md` | `https://docs.holistics.io/aml/models` |
| `docusaurus/docs/setup/data-sources/mysql.md` | `https://docs.holistics.io/setup/data-sources/mysql` |
| `docusaurus/docs/reporting/dashboards/filters.md` | `https://docs.holistics.io/reporting/dashboards/filters` |

### Index Files

Files named `index.md` become the parent folder's URL:

```
docusaurus/docs/{path}/index.md → https://docs.holistics.io/{path}
```

**Examples:**

| File Path | Public URL |
|-----------|------------|
| `docusaurus/docs/aml/index.md` | `https://docs.holistics.io/aml` |
| `docusaurus/docs/setup/index.md` | `https://docs.holistics.io/setup` |

### Custom Slugs (Frontmatter Override)

Some documentation files define a custom `slug` in their frontmatter, which overrides the default URL:

```markdown
---
title: "Page Title"
slug: /custom-url-path
---
```

**How to detect:** You must read the file's frontmatter to check for a `slug` field. If present, the URL becomes:

```
https://docs.holistics.io{slug}
```

**Example:**

```markdown
---
title: "Getting Started"
slug: /quick-start
---
```
File: `docusaurus/docs/introduction/getting-started.md`  
URL: `https://docs.holistics.io/quick-start` (not `/introduction/getting-started`)

### Release Notes

Release notes follow a special pattern:

```
docusaurus/release-notes/{year}/{filename}.md → https://docs.holistics.io/release-notes/{year}/{filename}
```

**Examples:**

| File Path | Public URL |
|-----------|------------|
| `docusaurus/release-notes/2026/april-2026.md` | `https://docs.holistics.io/release-notes/2026/april-2026` |
| `docusaurus/release-notes/2025/december-2025.md` | `https://docs.holistics.io/release-notes/2025/december-2025` |

### API Documentation

API reference docs are auto-generated from the OpenAPI spec. The pattern is:

```
docusaurus/docs/api/v2/reference/{endpoint-name}.md → https://docs.holistics.io/api/v2/reference/{endpoint-name}
```

**Examples:**

| File Path | Public URL |
|-----------|------------|
| `docusaurus/docs/api/v2/reference/users-list.md` | `https://docs.holistics.io/api/v2/reference/users-list` |
| `docusaurus/docs/api/v2/reference/dashboards-get.md` | `https://docs.holistics.io/api/v2/reference/dashboards-get` |

## Algorithm for URL Inference

When an agent needs to determine the documentation URL from a file path:

1. **Extract the relative path:**
   - Remove `docusaurus/docs/` or `docusaurus/release-notes/` prefix
   - Remove the `.md` or `.mdx` extension

2. **Check for custom slug:**
   - Read the file's frontmatter
   - If a `slug` field exists, use `https://docs.holistics.io{slug}`

3. **Apply index.md rule:**
   - If the filename is `index.md`, use the parent folder path
   - Example: `aml/index.md` → `/aml`

4. **Build the final URL:**
   - Concatenate `https://docs.holistics.io/` + relative path
   - Ensure no trailing slash

## Common Patterns by Section

### Analytics Modeling Language (AML)
- Base path: `docusaurus/docs/aml/`
- URL pattern: `https://docs.holistics.io/aml/*`

### Setup & Configuration
- Base path: `docusaurus/docs/setup/`
- URL pattern: `https://docs.holistics.io/setup/*`

### Reporting
- Base path: `docusaurus/docs/reporting/`
- URL pattern: `https://docs.holistics.io/reporting/*`

### Data Modeling
- Base path: `docusaurus/docs/data-modeling/`
- URL pattern: `https://docs.holistics.io/data-modeling/*`

### Dashboard Controls
- Base path: `docusaurus/docs/dashboard-controls/`
- URL pattern: `https://docs.holistics.io/dashboard-controls/*`

## Script Implementation Details

The `get-doc-url.js` script works by:

1. **Reading the file** and parsing frontmatter
2. **Checking for custom slug** - If a `slug` field exists in frontmatter, it takes precedence
3. **Extracting relative path** - Removes `docusaurus/docs/` or `docusaurus/release-notes/` prefix
4. **Handling index files** - Files named `index.md` become the parent directory URL
5. **Building final URL** - Combines base URL with the processed path

The script source is available at `.agents/url-mapping/get-doc-url.js` and can be used programmatically:

```javascript
const { getDocUrl } = require('./.agents/url-mapping/get-doc-url.js');

const result = getDocUrl('docusaurus/docs/aml/models.md');
console.log(result.url);  // https://docs.holistics.io/aml/models
console.log(result.source);  // 'file path' or 'frontmatter slug'
```

## Important Notes

1. **Always check frontmatter first** - Custom slugs override the default path-based URL
2. **Case sensitivity** - URLs are case-sensitive; preserve the exact casing from file paths
3. **Archived content** - Files in `docusaurus/archive/` are not published and have no public URL
4. **Redirects** - Some old URLs redirect to new locations via `docusaurus/redirects.yml`
5. **MDX files** - Both `.md` and `.mdx` files follow the same URL mapping rules

## Example Usage in RFP Responses

When referencing Holistics documentation in RFP answers:

**Bad:**
> "See the documentation at docusaurus/docs/aml/models.md"

**Good:**
> "For detailed information, see: https://docs.holistics.io/aml/models"

**Better:**
> "Holistics supports advanced data modeling capabilities. [Learn more about AML Models](https://docs.holistics.io/aml/models)."
