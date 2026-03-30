---
title: "Local development with external IDEs"
sidebar_label: "Local Development"
description: "Develop Holistics analytics code locally using VS Code, Cursor, or any IDE of your choice"
---

## Introduction

Holistics is built for development outside the UI. Everything in Holistics (models, datasets, metrics, dashboards) is defined as code, version controlled in Git, and can be managed through CLI and API.

This guide walks you through a typical local development workflow using your preferred IDE.

## Prerequisites

Before you begin, make sure you have:

- A Holistics project [connected to an external Git repository](/docs/git-version-control/external-git) (GitHub, GitLab, Bitbucket, etc.)
- Git installed on your local machine
- An IDE of your choice (VS Code, Cursor, etc.)

## Development workflow

Here's the typical workflow for developing Holistics analytics code locally:

```mermaid
sequenceDiagram
    actor Dev as Developer
    participant IDE as Local IDE
    participant Repo as Remote Repository<br/>(GitHub/GitLab/Bitbucket)
    participant H as Holistics

    Note over IDE,H: One-time Setup
    H->>Repo: Connect project to external Git
    Repo->>IDE: git clone
    IDE->>IDE: git checkout -b feature/branch

    rect rgb(240, 248, 255)
    Note over IDE,H: Local → Remote → Holistics
        IDE->>IDE: Edit AML files
        IDE->>IDE: Validate (holistics aml validate)
        IDE->>Repo: git commit & push
        Repo-->>H: Sync changes
        Dev->>H: Switch to branch & refresh
    end

    rect rgb(255, 245, 238)
    Note over IDE,H: Holistics → Remote → Local
        Dev->>H: Make changes in UI<br/>(e.g. reposition dashboard widgets)
        Dev->>H: Commit changes in Holistics
        H->>Repo: Auto-push to branch
        Repo->>IDE: git pull
    end

    Note over IDE,H: Ship
    IDE->>Repo: Create Pull Request
    Repo->>Repo: Review & merge
    Repo-->>H: Auto-publish or manual deploy
```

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

### 3. Make changes in your IDE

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

### 4. Push and preview

Push your changes to your branch:

```bash
git add .
git commit -m "Add new sales dashboard"
git push -u origin feature/add-new-dashboard
```

In the Holistics web UI, switch to your branch to preview your changes.

### 5. Validate your code

Validate your changes using one of these methods:

- **[CLI validation](/docs/cli/aml#validate)** for local validation:

  ```bash
  holistics aml validate
  ```

- **[Validation API](/docs/continuous-integration/validation-api)** for project-level validation in CI/CD pipelines

Both integrate cleanly into CI/CD workflows — for example, a GitHub Action that validates on every commit.

### 6. Create a pull request

Create a pull request either:

- Locally via your Git tooling (`gh pr create`, GitLab CLI, etc.)
- Through your Git hosting provider's web UI (GitHub, GitLab, etc.)
- Through the [Holistics web UI](/docs/continuous-integration/github-pr-workflow)

### 7. Code review and merge

Have your team review the changes. Once approved, merge to your master branch.

### 8. Publish

Publish using the Holistics web UI, or set up a GitHub workflow to [auto-publish via the Publish API](/docs/continuous-integration/auto-publish).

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

For AI-assisted development with tools like Claude Code or Cursor, see [MCP Server for AI Agents](/docs/ai/mcp-server).

## What's next

- [Connect to an external Git repository](/docs/git-version-control/external-git)
- [Set up PR workflows with GitHub](/docs/continuous-integration/github-pr-workflow)
- [Configure CI/CD with the Validation API](/docs/continuous-integration/validation-api)
- [Auto-publish on merge](/docs/continuous-integration/auto-publish)
- [Use AI agents with MCP Server](/docs/ai/mcp-server)
