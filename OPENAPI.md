# OpenAPI

The API reference at `/api/v2/reference/` is auto-generated from the OpenAPI spec using `docusaurus-openapi-docs`. The spec source lives in the **holistics** repository at `openapi/`.

## Setup: Link the holistics repo

Create a symlink to your local holistics repo for easier workflow:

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

## Regenerating API docs

After changes to the OpenAPI spec in holistics repo:

```bash
# 1. Build the spec (in holistics repo)
cd holistics
pnpm api-docs:build

# 2. Transform and copy the built spec to docs repo
# The transform script converts Redoc hash-based links to Docusaurus paths
node ./docusaurus/scripts/transform-openapi.js \
  dist/openapi/current.public.yml \
  /path/to/docs/docusaurus/static/api/v2.yml

# 3. Regenerate API docs (in docs repo)
cd /path/to/docs/docusaurus
yarn docusaurus clean-api-docs holisticsApi
yarn docusaurus gen-api-docs holisticsApi

# 4. Verify build
yarn build
```

Or if you have the symlink set up:

```bash
# From docs repo root
node docusaurus/scripts/transform-openapi.js \
  holistics/dist/openapi/current.public.yml \
  docusaurus/static/api/v2.yml

cd docusaurus
yarn docusaurus clean-api-docs holisticsApi
yarn docusaurus gen-api-docs holisticsApi
yarn build
```

**Why the transform script?**

The OpenAPI spec in holistics uses Redoc-style hash-based links (e.g., `#tag/Jobs/operation/Jobs_Get`) for local Redoc preview. The transform script converts these to Docusaurus paths (e.g., `/api/v2/reference/jobs-get`) when copying to the docs repo.

## Troubleshooting MDX errors

If `yarn build` fails with MDX errors after regenerating, the OpenAPI spec likely contains HTML that's incompatible with MDX v3. Common fixes:

| Error | Cause | Fix in OpenAPI spec |
|-------|-------|---------------------|
| `Expected closing tag for <br>` | `<br>` without self-close | Use `<br />` or Markdown newlines |
| `Unexpected closing slash` | `</br>` invalid tag | Use `<br />` or Markdown newlines |
| `Could not parse expression` | `{` or `}` in text | Escape as `\{` or `\}` |

Prefer Markdown over HTML in OpenAPI descriptions:
- Use `**bold**` instead of `<b>bold</b>`
- Use `*italic*` instead of `<i>italic</i>`
- Use `[link text](/path)` instead of `<a href="/path">link text</a>`

See `holistics/openapi/README.md` for full writing guidelines