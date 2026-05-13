---
title: "Local development with external IDEs"
sidebar_label: "Local Development"
description: "Develop Holistics analytics code locally using VS Code, Cursor, or any IDE of your choice, with continuous bidirectional sync between local and cloud via the Holistics CLI."
---

## Introduction

Holistics is built for development outside the UI. Everything in Holistics (models, datasets, metrics, dashboards) is defined as code, version controlled in Git, and can be managed through CLI and API.

This guide walks you through a typical local development workflow using your preferred IDE, with continuous bidirectional sync between your local files and the Holistics cloud via the `holistics sync-code` CLI command.

## Prerequisites

Before you begin, make sure you have:

- A Holistics project [connected to an external Git repository](/docs/git-version-control/external-git) (GitHub, GitLab, Bitbucket, etc.)
- Git installed on your local machine
- An IDE of your choice (VS Code, Cursor, etc.)
- [Holistics CLI](/docs/cli) installed and authenticated (`holistics auth <api_key>`)
  - Required for `holistics sync-code` (continuous bidirectional sync between local and cloud) and `holistics aml validate`

## Development workflow

Here's the typical workflow for developing Holistics analytics code locally:

```mermaid
sequenceDiagram
    actor Dev as Developer
    participant IDE as Local IDE
    participant CLI as holistics sync-code
    participant H as Holistics
    participant Repo as Remote Repository<br/>(GitHub/GitLab/Bitbucket)

    Note over IDE,H: One-time Setup
    H->>Repo: Connect project to external Git
    Repo->>IDE: git clone
    IDE->>IDE: git checkout -b feature/branch
    IDE->>CLI: holistics sync-code .

    rect rgb(240, 248, 255)
    Note over IDE,H: Active development (continuous, no git push needed)
        IDE->>CLI: Save AML file
        CLI->>H: Push change to dev branch (seconds)
        Dev->>H: Preview in browser
        Dev->>H: Edit in Holistics UI<br/>(e.g. reposition widgets)
        H->>CLI: Push change back
        CLI->>IDE: Update local file on disk
    end

    rect rgb(255, 245, 238)
    Note over IDE,Repo: Ship to production
        IDE->>Repo: git add / commit / push
        Repo->>Repo: Review & merge PR
        Repo-->>H: Auto-publish or manual deploy
    end
```

How it works:

- **One-time setup:**
  - [Connect your Holistics project to an external Git repo](/docs/git-version-control/external-git)
  - Clone the repo and create a feature branch
  - Install and authenticate the [Holistics CLI](/docs/cli)
- **Active development with `holistics sync-code`:**
  - Run `holistics sync-code .` from the project root to start continuous bidirectional sync
  - Save AML files in your IDE: changes land in the cloud dev branch within seconds, and the browser preview updates without a refresh
  - Edit in the Holistics UI (for example, reposition dashboard widgets): changes flow back to your local files automatically
  - No `git commit` or `git push` is needed to preview changes during active development
- **Ship to production:**
  - `git add`, `git commit`, `git push` your branch when the change is ready for review
  - Open a pull request
  - Review and merge to publish to production

:::tip
With `holistics sync-code` running, you can mix surfaces freely. Some tasks (repositioning dashboard widgets, browsing warehouse schema) are easier in the Holistics UI; others (refactors, bulk edits) are easier in your IDE. Both stay in sync without manual pushes or pulls.
:::

### 1. Clone your repository

Clone your Holistics project repository to your local machine:

```bash
git clone git@github.com:your-org/your-holistics-repo.git
cd your-holistics-repo
```

### 2. Create a development branch

Create a new branch for your changes:

```bash
git checkout -b feature/add-new-dashboard
```

### 3. Open in your IDE

Open the project in your preferred IDE and start editing AML files. Your project structure typically looks like:

```
your-holistics-repo/
├── models/
│   ├── orders.model.aml
│   └── users.model.aml
├── datasets/
│   └── ecommerce.dataset.aml
└── dashboards/
    └── sales_overview.page.aml
```

### 4. Start the sync

From the project root, start continuous bidirectional sync between your local files and the Holistics cloud dev branch:

```bash
holistics sync-code .
```

Leave this running in a terminal tab while you work. Local file saves push to the cloud within seconds, and the browser preview updates without a manual refresh. Edits made in the Holistics UI flow back to your local files automatically. To stop the sync, press `Ctrl+C`.

For the full command reference, see [`holistics sync-code`](/docs/cli/sync-code).

:::info Before and after
Previously, you had to `git commit` and `git push` to preview a change in the browser. With `holistics sync-code`, that's no longer needed for active development. Git push is now reserved for the production-deploy step (pull request and merge).
:::

### 5. (Optional) Validate your code

You can validate your AML at any time, either locally with the CLI or in CI/CD with the Validation API:

- **[CLI validation](/docs/cli/aml#validate)** for local validation:

  ```bash
  holistics aml validate
  ```

- **[Validation API](/docs/continuous-integration/validation-api)** for project-level validation in CI/CD pipelines:

  ```bash
  curl -X POST https://<holistics domain>/api/v2/aml_studio/projects/submit_validate \
    -H "X-Holistics-Key: $HOLISTICS_API_KEY" \
    -d '{
      "branch": "feature/add-new-dashboard"
      "commit-oid": "abc123def456",
    }'
  ```

Both approaches integrate cleanly into CI/CD workflows. For example, you can set up a GitHub Action to run `holistics aml validate` on every push to ensure code quality before merging.

### 6. Ship to production

When your change is ready for review, commit and push your branch:

```bash
git add .
git commit -m "Add new sales dashboard"
git push -u origin feature/add-new-dashboard
```

Then open a pull request through:

- Your Git tooling (`gh pr create`, GitLab CLI, etc.)
- Your Git host's web UI (GitHub, GitLab, etc.)
- The [Holistics web UI](/docs/continuous-integration/github-pr-workflow)

### 7. Code review and merge

Have your team review the changes. Once approved, merge to your master branch.

### 8. Publish

Publish either:

- Manually through the Holistics UI
- Set up a GitHub Action to auto-publish on merge using the [Publish API](/docs/continuous-integration/auto-publish)
- Call the Publish API locally

## IDE tooling

### VS Code extension

We offer a [VS Code extension](https://marketplace.visualstudio.com/items?itemName=holistics.holistics-aml-vscode-ext) that enhances your local development experience with:

- **Syntax highlighting** for AML files
- **Autocomplete** for AML keywords and properties
- **Hover information** showing documentation for AML elements
- **Go-to-definition** to navigate between models, datasets, and dashboards

To install, search for "Holistics" in the VS Code Extensions marketplace, or run:

```bash
code --install-extension holistics.holistics-aml-vscode-ext
```

### Other IDEs

AML files are plain text, so any IDE works for editing. Popular choices include:

- **Cursor**
- **JetBrains IDEs**
- **Vim/Neovim**
- **Zed**

### AI-assisted development

Use AI coding tools like Claude Code or Cursor with Holistics' [MCP Server](/docs/ai/mcp-server) to:

- Query your data using natural language

## Troubleshooting

### Changes not appearing in Holistics

- Confirm `holistics sync-code .` is still running in your terminal (it stops on `Ctrl+C` or when the terminal closes)
- Make sure you're previewing the same branch the sync is configured for
- If `sync-code` is not running, you can fall back to `git commit && git push` and switch branches in the Holistics UI to preview

### Validation errors

- Run `holistics aml validate` locally before pushing
- Check the [AML reference](/as-code/aml) for syntax details

### Merge conflicts

- If both local and UI changes were made on the same branch, resolve conflicts locally with `git pull` before pushing

## What's next

- [Connect to an external Git repository](/docs/git-version-control/external-git)
- [Set up PR workflows with GitHub](/docs/continuous-integration/github-pr-workflow)
- [Configure CI/CD with the Validation API](/docs/continuous-integration/validation-api)
- [Auto-publish on merge](/docs/continuous-integration/auto-publish)
- [Use AI agents with MCP Server](/docs/ai/mcp-server)

:::tip Coming soon
`holistics aml lineage` will let you dump your project's lineage graph as JSON for refactor planning and integrations with external metadata tools. Stay tuned.
:::
