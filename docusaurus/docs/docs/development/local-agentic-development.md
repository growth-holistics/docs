---
title: "Local development with AI agents"
sidebar_label: "Local Agentic Dev"
description: "Build Holistics projects locally with coding agents like Claude Code, Cursor, or GitHub Copilot — connected to your workspace via MCP and kept in continuous sync with the cloud via the Holistics CLI."
image: "https://media.holistics.io/7b14d90e-local-IDE-thumbnail.png"
slug: "/docs/development/local-agentic-development"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Introduction

Holistics supports using a coding agent (Claude Code, Cursor, GitHub Copilot, Codex) for BI development. You edit AML locally in your IDE, the [Holistics CLI](/docs/cli) keeps those files in continuous sync with a cloud dev branch, and the [MCP server](/docs/ai/connect-external-tools/mcp-server) gives the agent access to your workspace to run queries, get sample data, or inspect data warehouse schemas.

<VideoPlayer src="https://media.holistics.io/10c27b47--Captions--Local-dev-experience.mp4" width="100%" />

Three moving parts:

- **Holistics CLI**: bidirectional sync between your local files and a Holistics dev branch
- **MCP server**: live workspace access for the agent (explore models, run AQL, inspect schemas)
- **Holistics skills**: reusable AML/AQL workflows the agent can invoke

:::tip Prefer a plain IDE, no agent?
The CLI sync workflow stands on its own. Follow steps 1–3 below to get continuous sync between VS Code (or any editor) and Holistics, and skip the MCP + skills setup in steps 4–5.
:::

## Prerequisites

Before you begin, make sure you have:

- A Holistics project [connected to an external Git repository](/docs/git-version-control/external-git) (GitHub, GitLab, Bitbucket, etc.)
- [Holistics CLI](/docs/cli) installed and authenticated
- A coding agent (Claude Code, Cursor, GitHub Copilot, Codex). Optional if you only want IDE + sync.

## How it fits together

<!-- Diagram source: https://claude.ai/design/p/ccad23ff-dfa8-4a3d-8c41-0eac8a160448?file=Local+Dev+Diagram+v2.html -->

![Local agentic development — how it fits together](https://media.holistics.io/b2252252-ai-local-dev-workflow.png)

## Setup

### 1. Enable Git Workflow and connect repository

In Holistics, enable **Git Workflow** for your project and connect it to an external Git repository (GitHub, GitLab, or Bitbucket).

This is a one-time setup per project.

See [Connect to an external Git repository](/docs/git-version-control/external-git) for the full guide.

### 2. Set up your local project

Clone the repository, create a branch, and open it in your IDE:

```bash
git clone git@github.com:your-org/your-holistics-repository.git
cd your-holistics-repository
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

First, install the Holistics CLI. See [CLI installation](/docs/cli) for platform-specific instructions.

Then authenticate. The CLI supports two methods: OAuth (recommended) and API key.

#### Option A: OAuth login (recommended)

Run `holistics auth` with your region. The CLI opens your browser to complete login, no API key to create or copy.

<p className="picker-label">App domain</p>

<Tabs groupId="holistics-region" queryString className="tabs--button">
  <TabItem value="apac" label="APAC (secure.holistics.io)">

    ```bash
    holistics auth secure
    ```

  </TabItem>
  <TabItem value="us" label="US (us.holistics.io)">

    ```bash
    holistics auth us
    ```

  </TabItem>
  <TabItem value="eu" label="EU (eu.holistics.io)">

    ```bash
    holistics auth eu
    ```

  </TabItem>
  <TabItem value="custom" label="Custom domain">

    Pass the full custom domain as the address:

    ```bash
    holistics auth <your-domain>.holistics.io
    ```

  </TabItem>
</Tabs>

![oauth-popup](https://media.holistics.io/4560b65d-oauth-popup.png)

#### Option B: API key

Find your API key under `Account Settings` in Holistics and pass it as the second argument.

![](https://media.holistics.io/4a2b763e-account-settings.png)

<Tabs groupId="holistics-region" queryString className="tabs--button">
  <TabItem value="apac" label="APAC (secure.holistics.io)">

    ```bash
    holistics auth secure <api_key>
    ```

  </TabItem>
  <TabItem value="us" label="US (us.holistics.io)">

    ```bash
    holistics auth us <api_key>
    ```

  </TabItem>
  <TabItem value="eu" label="EU (eu.holistics.io)">

    ```bash
    holistics auth eu <api_key>
    ```

  </TabItem>
  <TabItem value="custom" label="Custom domain">

    ```bash
    holistics auth <your-domain>.holistics.io <api_key>
    ```

  </TabItem>
</Tabs>

A successful auth prints:

```
Logging into https://<secure/us/eu>.holistics.io
Authentication successful. Info:
- ID: 12345
- Email: user@acme.com
- Server URL: https://<secure/us/eu>.holistics.io
```

See [Holistics CLI](/docs/cli) for full auth options.

Then, from the project root, start continuous bidirectional sync between your local files and the Holistics cloud dev branch:

```bash
holistics sync-code .
```

![](https://media.holistics.io/b13f5d0b-CleanShot-2026-05-14-at-16-49-16.gif)

Leave this running in a terminal tab while you work. Local file saves push to the cloud within seconds, and the browser preview updates without a manual refresh. Edits made in the Holistics UI flow back to your local files automatically.

To stop the sync, press `Ctrl+C`.

### 4. Give your agent MCP tools

MCP tools give your coding agent live, read-only access to your Holistics workspace. With them, the agent can:

- Explore datasets, models, and dimensions before suggesting changes
- Execute AQL queries to validate logic against real data
- Execute visualizations
- Inspect data sources and table schemas
- Search Holistics docs

Without MCP, the agent is guessing at your AML from filenames and conventions. With it, the agent can read your actual models and run AQL before suggesting changes.

You have two ways to enable these tools:

#### Option A: `holistics mcp` CLI (recommended)

If you already authenticated the CLI in step 3, you can invoke MCP tools directly. No extra MCP server setup or per-agent configuration needed.

List available tools:

```bash
holistics mcp
```

Inspect a tool's schema:

```bash
holistics mcp execute_aql --help
```

Call a tool:

```bash
holistics mcp list_datasets '{}'
holistics mcp execute_aql '{"dataset_name":"sales","query":"..."}'
echo '{"dataset_name":"sales"}' | holistics mcp fetch_dataset
```

By default this targets the Development environment. Use `--live` to hit the published Reporting environment:

```bash
holistics mcp --live list_datasets '{}'
```

Your coding agent can shell out to `holistics mcp <tool> <params>` for any task that needs workspace context.

#### Option B: Holistics MCP Server

If your agent has native MCP client support (Claude Code, Cursor, Codex, etc.), connect it to the [Holistics MCP Server](/docs/ai/connect-external-tools/mcp-server) for a tighter integration. See the [MCP Server guide](/docs/ai/connect-external-tools/mcp-server) for client-specific setup.

### 5. Install Holistics skills

The [holistics/skills](https://github.com/holistics/skills) repository packages reusable AML/AQL/analytics workflows as plugins your agent can invoke. The most relevant one for local development:

- **`holistics-development`**: building AMQL (models, datasets, dashboards) with coding agents

Install in Claude Code via the plugin marketplace:

```
/plugin marketplace add holistics/skills
```

Then install via `/plugin` > `Marketplaces` > `holistics-skills` > `Browse plugins` > `holistics-development`.

For other AI agents, import the skill files directly from the repository.

## Daily workflow

With the pieces above wired up, the loop looks like:

```diagram
   ╭─────────────────╮     describe change      ╭──────────────────╮
   │       You       │ ───────────────────────▶ │   Coding Agent   │
   ╰────────▲────────╯                          ╰─────────┬────────╯
            │                                             │
   preview  │                                             │ explore + query
   + tweak  │                                             │ (CLI + Skill)
            │                                             ▼
   ╭────────┴────────╮                          ╭──────────────────╮
   │  Holistics UI   │                          │  Local AML files │
   │   (dev branch)  │                          │     (in IDE)     │
   ╰────────▲────────╯                          ╰─────────┬────────╯
            │                                             │
            │           holistics sync-code               │
            ╰─────────────────◀───────────────────────────╯
                       bidirectional sync
```

1. Open your project in your agent and describe the change you want: a new model, a new metric, a dashboard tweak.
2. The agent explores your workspace through MCP, edits AML files locally, and follows the patterns from the installed skills.
3. `sync-code` pushes each save to your Holistics dev branch within seconds.
4. Preview in the Holistics UI. Any tweaks you make there sync back to your local files.
5. Iterate with the agent until the change is ready.

## Ship to production

### Commit and push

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

### Code review and merge

Have your team review the changes. Once approved, merge to your master branch.

### Publish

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

### Publish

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

### VS Code extension

The [Holistics VS Code extension](/docs/development/vscode-extension) adds IntelliSense, hover docs, go-to-definition, and real-time diagnostics for AML. Useful for human-authored edits, and agents running inside VS Code or Cursor pick up the same hover info and definitions as extra context.

### Lineage

:::tip Coming soon
`holistics aml lineage` will let you dump your project's lineage graph as JSON for refactor planning and integrations with external metadata tools. Stay tuned.
:::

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

- [Use AI agents with MCP Server](/docs/ai/connect-external-tools/mcp-server)
- [Connect to an external Git repository](/docs/git-version-control/external-git)
- [Set up PR workflows with GitHub](/docs/continuous-integration/github-pr-workflow)
- [Configure CI/CD with the Validation API](/docs/continuous-integration/validation-api)
- [Auto-publish on merge](/docs/continuous-integration/auto-publish)
