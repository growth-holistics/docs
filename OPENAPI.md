# OpenAPI

The API reference at `/api/v2/reference/` is auto-generated from the OpenAPI spec using `docusaurus-openapi-docs`. The spec source lives in the **holistics** repository at `openapi/`.

> **Note:** The generated MDX files in `docs/api/v2/reference/` are not committed to git. They are regenerated during CI/CD from `static/api/v2.yml`. For local development, run `yarn api-docs:gen` after `yarn install`.

## Setup: Link the holistics repo (optional)

Create a symlink to your local holistics repo for easier workflow below.

```bash
cd /path/to/docs
ln -s /path/to/holistics holistics
```

After setup, your structure should look like:
```
docs/
├── holistics -> /path/to/holistics   # Symlink
│   └── openapi/                      # OpenAPI spec source
│   └── dist/openapi/                 # Built spec files
└── docusaurus/
    └── static/api/v2.yml             # Where spec gets copied
```

## Commands

All commands should be run from the `docusaurus/` directory.

| Command | Description |
|---------|-------------|
| `yarn api-docs:sync` | Sync spec from holistics repo to `static/api/v2.yml`. Requires symlink or `HOLISTICS_REPO` env var. |
| `yarn api-docs:gen` | Generate MDX files from `static/api/v2.yml`. Can run standalone. |
| `yarn api-docs:sync-and-gen` | Run both sync and gen (full regeneration). |

### Full regeneration (requires holistics repo)

After changes to the OpenAPI spec in holistics repo:

```bash
cd docusaurus
yarn api-docs:sync-and-gen

# Verify build
yarn build
```

### Regenerate from existing spec (no holistics repo needed)

If you already have an updated `static/api/v2.yml`:

```bash
cd docusaurus
yarn api-docs:gen

# Verify build
yarn build
```

This is useful in CI/CD pipelines where the spec file is committed directly.

## Why the transform script?

The OpenAPI spec in holistics uses Redoc-style hash-based links (e.g., `#tag/Jobs/operation/Jobs_Get`) for local Redoc preview. The transform script converts these to Docusaurus paths (e.g., `/api/v2/reference/jobs-get`) when copying to the docs repo.
