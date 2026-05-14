---
title: "Local development with external IDEs"
sidebar_label: "Local Development"
description: "Develop Holistics analytics code locally using VS Code, Cursor, or any IDE of your choice, with continuous bidirectional sync between local and cloud via the Holistics CLI."
---

## Introduction

Holistics is built for development outside the UI. Everything in Holistics (models, datasets, metrics, dashboards) is defined as code, version controlled in Git, and can be managed through CLI and API.

This guide walks you through a typical local development workflow using your preferred IDE, with continuous bidirectional sync between your local files and the Holistics cloud via the `holistics sync-code` CLI command.

<VideoPlayer src="https://media.holistics.io/bdbd3a0f--Captions--Local-dev-experience.mp4" width="100%" />

## Prerequisites

Before you begin, make sure you have:

- A Holistics project [connected to an external Git repository](/docs/git-version-control/external-git) (GitHub, GitLab, Bitbucket, etc.)
- [Holistics CLI](/docs/cli) installed and authenticated (`holistics auth <api_key>`) — required for `sync-code` and `aml validate`

## Quickstart

Five commands to get up and running. Detailed steps below for reference.

```bash
git clone <your-holistics-repo>
cd <your-holistics-repo>
git checkout -b feature/my-change
holistics sync-code .   # leave running; edit AML in your IDE, preview in browser
git push -u origin feature/my-change   # when ready, open a PR
```

## Development workflow

Here's the typical workflow for developing Holistics analytics code locally:

```mermaid
sequenceDiagram
    actor Dev as Developer
    participant IDE as Local IDE
    participant H as Holistics
    participant Repo as Remote Git Repository

    Note over IDE,H: Git Setup
    IDE->>IDE: holistics sync-code .

    rect rgb(240, 248, 255)
    Note over IDE,H: Active development (continuous bidirectional sync)
        IDE->>H: Save AML file → sync to dev branch
        Dev->>H: Preview / edit in Holistics UI
        H->>IDE: Sync changes back to local file
    end

    rect rgb(255, 245, 238)
    Note over IDE,Repo: Ship to production
        IDE->>Repo: git add / commit / push
        Repo->>Repo: Review & merge PR
        Repo-->>H: Auto-publish or manual deploy
    end
```

:::tip
With `holistics sync-code` running, you can mix surfaces freely. Some tasks (repositioning dashboard widgets, browsing warehouse schema) are easier in the Holistics UI; others (refactors, bulk edits) are easier in your IDE. Both stay in sync without manual pushes or pulls.
:::

### 1. Enable Git Workflow and connect your repository

In Holistics, enable **Git Workflow** for your project and connect it to an external Git repository (GitHub, GitLab, or Bitbucket). This is a one-time setup per project.

See [Connect to an external Git repository](/docs/git-version-control/external-git) for the full walkthrough.

### 2. Set up your local project

Clone the repo, create a feature branch, and open it in your IDE:

```bash
git clone git@github.com:your-org/your-holistics-repo.git
cd your-holistics-repo
git checkout -b feature/add-new-dashboard
```

A typical project structure looks like:

```
your-holistics-repository/
├── models/
│   ├── orders.model.aml
│   └── users.model.aml
├── datasets/
│   └── ecommerce.dataset.aml
└── dashboards/
    └── sales_overview.page.aml
```

### 3. Authenticate the CLI and start the sync

First, authenticate the CLI with your Holistics API key (find it under **Users > Settings** in the Holistics app):

```bash
holistics auth <api_key>
```

If your account is on the EU or US server, prepend the region:

```bash
holistics auth secure <api_key>   # APAC server
holistics auth eu <api_key>   # EU server
holistics auth us <api_key>   # US server
```

A successful auth prints:

```
Logging into https://<secure/us/eu>.holistics.io
Authentication successful. Info:
- ID: 12345
- Email: user@acme.com
- Server URL: https://<secure/us/eu>.holistics.io
```

Your API key is saved to `~/.holistics.yml` for subsequent commands. See [Holistics CLI](/docs/cli) for full auth options.

Then, from the project root, start continuous bidirectional sync between your local files and the Holistics cloud dev branch:

```bash
holistics sync-code .
```

Leave this running in a terminal tab while you work. Local file saves push to the cloud within seconds, and the browser preview updates without a manual refresh. Edits made in the Holistics UI flow back to your local files automatically. To stop the sync, press `Ctrl+C`.

:::info Before and after
Previously, you had to `git commit` and `git push` to preview a change in the browser. With `holistics sync-code`, that's no longer needed for active development. Git push is now reserved for the production-deploy step (pull request and merge).
:::

### 4. Ship to production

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

### 5. Code review and merge

Have your team review the changes. Once approved, merge to your master branch.

### 6. Publish

Publish either:

- Manually through the Holistics UI
- Set up a GitHub Action to auto-publish on merge using the [Publish API](/docs/continuous-integration/auto-publish)
- Call the Publish API locally

## Tooling

### Validation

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

### AI-assisted development

Pair AI coding agents (Claude Code, Cursor, Codex, etc.) with two Holistics integrations to speed up local development:

**1. MCP Server**

The [Holistics MCP Server](/docs/ai/mcp-server) exposes tools to:

- Explore datasets, models, and dimensions
- Execute AQL queries
- Execute visualizations
- Inspect data sources and table schemas
- Search Holistics docs

**2. Skills**

The [holistics/skills](https://github.com/holistics/skills) repo packages reusable AML/AQL/analytics workflows as plugins. Relevant for local AMQL development:

- `holistics-development` — building AMQL projects (models, datasets, dashboards) with coding agents

Install in Claude Code via the plugin marketplace:

```
/plugin marketplace add holistics/skills
```

Then install the plugins you need via `/plugin` > `Marketplaces` > `holistics-skills` > `Browse plugins` > `holistics-development`.

For other AI agents, import the skill files directly from the repo.

### Lineage

:::tip Coming soon
`holistics aml lineage` will let you dump your project's lineage graph as JSON for refactor planning and integrations with external metadata tools. Stay tuned.
:::

### Publish API

Trigger a publish from a script or CI/CD using the [`submit_publish` endpoint](/api/v2/reference/aml-studio-projects-submit-deploy). The endpoint returns a job ID that you can poll via `/jobs/<id>/result` for completion.

```bash
curl -X POST \
  -H "X-Holistics-Key: $HOLISTICS_API_KEY" \
  -H "Content-Type: application/json" \
  "https://<your-holistics-domain>/api/v2/aml_studio/projects/submit_publish"
```

Expected response:

```json
{
  "job": {
    "id": "abc123",
    "status": "running"
  }
}
```

Pair this with the [Validation API](/docs/continuous-integration/validation-api) on PRs and an auto-publish action on merge for end-to-end CI/CD. See [Auto-publish on merge](/docs/continuous-integration/auto-publish) for a full GitHub Action example.

## Troubleshooting

### Changes not appearing in Holistics

- Confirm `holistics sync-code .` is still running in your terminal (it stops on `Ctrl+C` or when the terminal closes)
- Make sure you're previewing the same branch the sync is configured for
- If `sync-code` is not running, you can fall back to `git commit && git push` and switch branches in the Holistics UI to preview

### Validation errors

- Run `holistics aml validate` locally before pushing
- Check the [AML reference](/as-code/aml) for syntax details

### Merge conflicts

- If both local and UI changes were made on the same branch, resolve conflicts locally with `git pull --rebase` before pushing

## What's next

- [Connect to an external Git repository](/docs/git-version-control/external-git)
- [Set up PR workflows with GitHub](/docs/continuous-integration/github-pr-workflow)
- [Configure CI/CD with the Validation API](/docs/continuous-integration/validation-api)
- [Auto-publish on merge](/docs/continuous-integration/auto-publish)
- [Use AI agents with MCP Server](/docs/ai/mcp-server)
