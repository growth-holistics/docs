# Holistics Docs

[![CircleCI](https://circleci.com/gh/holistics/docs/tree/master.svg?style=svg&circle-token=fd3e22499cb69b516b959424dd94d2ef14c95d0a)](https://circleci.com/gh/holistics/docs/tree/master)

## Setup

### Option 1: Using Flox (Recommended)

First make sure you have [Flox](https://flox.dev/docs/install-flox/install/) installed.

Then set up the development environment & start server with:

```bash
flox activate
cd docusaurus
yarn install
yarn start
```

This will automatically set up the correct Node.js version and dependencies in an isolated environment.

### Option 2: Manual Setup

Install Node v22 and above.

Then:

```bash
cd docusaurus
yarn install
yarn start
```

## Running `yarn build` to test the changes

Make sure you run `yarn build` to test the changes. This makes sure internal links are working.

## OpenAPI

OpenAPI doc is currently hosted inside **holistics** repository. Therefore, in order to modify its content, it is necessary to setup and run holistics locally.

1. In Asana "Access Request" project, request access to private npm packages.

2. [(To be updated) Refer to this document for the next steps](https://www.notion.so/holistics/API-framework-e0457a97a4914986bb8eae2db4e73b24#47e9c8271c0245e19690f663596a7d45)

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

### Bump the Node version in circleCI

For major Docusaurus upgrade, you'd need to upgrade the Node image version in the CI. To do that, you would need to change the version in the CI config: https://github.com/holistics/docs/blob/master/.circleci/config.yml#L6. Additionally, you will need to contact a Triet to add the new Node image to the production environment.

This repo has Node 16.14, which is relatively new so this should not be a concern in the near future.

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
