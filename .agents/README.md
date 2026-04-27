# .agents/

This directory contains documentation and utilities specifically designed for AI agents that work with the Holistics documentation repository.

## Purpose

When AI agents are used to answer RFP (Request for Proposal) questions or create external content referencing Holistics documentation, they need reliable ways to:

1. **Generate accurate documentation URLs** from file paths
2. **Understand the documentation structure** and routing rules
3. **Reference documentation consistently** in external communications

## Directory Structure

```
.agents/
├── README.md              # This file
├── projects/              # Project-specific knowledge for AI agents
│   └── swizzled-components.md  # Tracks customized Docusaurus components
└── url-mapping/           # URL inference utilities
    ├── get-doc-url.js     # Script to convert file paths to URLs
    ├── url-mapping.md     # Comprehensive URL mapping guide
    └── test-examples.sh   # Verification script
```

## Quick Start

```bash
node .agents/url-mapping/get-doc-url.js docusaurus/docs/path/to/file.md
```

## Available Utilities

### url-mapping/

Tools for inferring documentation URLs from markdown file paths. See [url-mapping/url-mapping.md](url-mapping/url-mapping.md) for details.

## Examples

```bash
# Get URL for a standard doc page
$ node .agents/url-mapping/get-doc-url.js docusaurus/docs/reporting/dashboards/filters.md
https://docs.holistics.io/reporting/dashboards/filters

# Get URL for an index page
$ node .agents/url-mapping/get-doc-url.js docusaurus/docs/aml/index.md
https://docs.holistics.io/aml

# Get URL for release notes (may have custom slug)
$ node .agents/url-mapping/get-doc-url.js docusaurus/release-notes/2026/april-2026.md
https://docs.holistics.io/release-notes/2026/april-2026
```

## Contributing

When adding new agent utilities:
1. Create a subfolder for the utility category
2. Include a README or guide explaining usage
3. Update this README with the new utility
