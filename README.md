# Holistics Docs

This repository contains the documentation site for Holistics, including setup instructions and guides for contributing or running the docs locally.


## Setup

Requirements: Node v22 (or above), yarn 4.

### Option 1: Using mise (recommended)

Mise is a simple, lightweight runtime manager, allowing you to install different versions of Node, Ruby, Python, etc.

First install [mise](https://mise.jdx.dev/getting-started.html).

Then ask mise to auto set up env. This will automatically set up the correct Node.js version and yarn.

```bash
cd docusaurus
mise install
```

```
corepack enable
corepack prepare yarn@stable --activate
```

Then install dependencies and start server with:

```
yarn install
yarn start
```

### Option 2: Using Flox

First make sure you have [Flox](https://flox.dev/docs/install-flox/install/) installed.

Then set up the development environment & start server with. This will automatically set up the correct Node.js version and dependencies in an isolated environment.

```bash
flox activate
```

Install dependencies and start server:

```
cd docusaurus
yarn install
yarn start
```

### Option 3: Manual Setup

Install Node v22, install yarn.

Then

```bash
cd docusaurus
yarn install
yarn start
```

## Running `yarn build` to test the changes

Make sure you run `yarn build` to test the changes. This makes sure internal links are working.

## OpenAPI / API Reference

The API reference at `/api/v2/reference/` is auto-generated from the OpenAPI spec using `docusaurus-openapi-docs`. The spec source lives in the **holistics** repository at `openapi/`.

### Setup: Link the holistics repo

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

### Regenerating API docs

After changes to the OpenAPI spec in holistics repo:

```bash
# 1. Build the spec (in holistics repo)
cd holistics
pnpm api-docs:build

# 2. Transform and copy the built spec to docs repo
# The transform script converts Redoc hash-based links to Docusaurus paths
node /path/to/docs/docusaurus/scripts/transform-openapi.js \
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

### Troubleshooting MDX errors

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

## How to setup redirects for docs

Add your redirects in [the redirect file](docusaurus/redirects.yml). You can use `yarn build` and then `yarn serve` to test if the redirect works before deploying it.

## Common troubleshooting tips

### I didn't change anything yet suddenly I am not able to run `yarn build` or `yarn serve`

Firstly, ensure that you have used the correct Node version.

The Node version in `docs-v2` only requires nvm >= 14 while this repo requires 16 and up. To see the minimum required version, check this link: https://docusaurus.io/docs/installation#requirements.

If you are using nvm, run `nvm version` in your local to check if it meets the minimum required version.

Then, try running `yarn install` and restart the server.

Do you have conflicting ports? By default, local docs will run on port 3000, but if you are already having some applications running in this port, it would not be able to start. You have two options:

- Exit your terminal and restart. This will kill running applications so hopefully when you log back, the port is empty.
- Run `sudo lsof -i:3000` in your current terminal to verify if there is some application using the port.

If all else fails, your best bet is to copy and paste the error message and search on Github issues of the Docusaurus repo.

### The search function does not work anymore

If you find that the new docs are not getting indexed (i.e not being searchable or archived docs still show up), access the Algolia admin page (https://crawler.algolia.com/admin/) and try to rerun the index generation manually. To ensure that the newly generated index works, use its Docsearch Preview function in the page to search.

Remember that changes in Algolia configurations in `docusaurus.config.yml` cause the automatic search refresh to fail, so if the newly generated search does work, simply delete it and re-generate again.

## Tips for upgrading Docusaurus version

### Bump dependencies to their latest version

Check the plugins section in `docusaurus.config.js` and dependencies in `package.json` to ensure they are in a relatively new version. Some of the add-ons' old versions are not compatible with the new Docusarus, therefore they would not be able to build (especially `redocusaurus`).

When you encounter weird build issues, try looking up the dependencies' Github issues to see if there are incompatibilities between them.

### If the intended version conflicts with the current code, wait for another patch

Some Docusaurus upgrades do not play well with the current code. If you have read the error message and see that a part of the code (especially the integrated openAPI section, or dark mode), do not bump to the new version. Instead, try again in 2 weeks for the newer version to see if this fixes the problem.

### Always read the error message

A helpful tip is to copy-paste the error message and search for it in stackoverflow. Most issues can be circumvented using existing tips.

## Supported Docs features

### Katex syntax

This syntax is used to write math equations for docs.

Usage: https://katex.org/

Example of usage in Docs: https://docs.holistics.io/guides/calculate-percent-of-total#use-case-1-the-simple-percent-of-total-sales-per-category


### Collapsible box

Usage: [See this Github Gist](https://gist.github.com/quynhethereal/d56cd778cc4d031ab40dfc97a8d700d9)

Example of usage in Docs: https://docs.holistics.io/docs/git-version-control#high-level-mechanism

### Tabs

Usage: https://docusaurus.io/docs/markdown-features/tabs

Example of usage in Docs: https://docs.holistics.io/guides/handle-nested-json#creating-custom-field-for-a-specific-json-property

### Custom CSS

To change styles in Docusaurus, use this file: https://github.com/holistics/docs/blob/master/docusaurus/src/css/custom.css

## Known issues

This section documents the known issues with this repo:

### Swizzle components

[Swizzle components](https://docusaurus.io/docs/swizzling) allow us to customize our pages. However, it is experimental so swizzled components when upgrading to a newer Docusaurus version might not work! Currently, I'm using it to create feedback component in Docusaurus page: https://github.com/holistics/docs/blob/master/docusaurus/src/theme/DocPaginator/index.js.
