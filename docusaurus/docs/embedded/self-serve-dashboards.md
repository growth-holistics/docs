---
title: "Self-Serve Dashboard Creation"
sidebar_label: "Self-Serve Dashboards"
description: "Enable your embed users to create, save, and manage their own dashboards"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

Self-serve dashboard creation lets your embed users build their own dashboards directly within your application. Instead of waiting for your team to create every report, users can explore data and save their insights independently.

:::info Embed Portal only
This feature is only available with [Embed Portal](/embedded/embed-portal/). It is not supported in Single Dashboard embedding.
:::

## How it works

1. Embed users explore data using [interactive features](/embedded/embed-portal/interactive-embedding) (data exploration, drill down, etc.)
2. When they want to keep their work, they save it as a dashboard
3. Dashboards are stored in their personal or shared workspace
4. Behind the scenes, these dashboards are saved as code files in your Git repository

For administrators who need to view and manage these dashboards, see [Managing user dashboards](/embedded/manage-user-dashboards).

## Setup

### Step 1: Enable Git integration

User dashboards are saved as code files in your Git repository. To set this up:

1. [Enable explicit Git integration](/docs/git-version-control) in Holistics
2. If using external Git, ensure write access and disable protected branch restrictions for the branch where dashboards are stored

### Step 2: Include datasets in your embed portal

Embed users can only build dashboards from datasets they have access to. Add the datasets you want them to explore to your embed portal:

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_dashboard,    // Dashboard users can view
    sales_dataset,      // Dataset users can explore and build from
    products_dataset,   // Another dataset for self-serve
  ],
}
```

### Step 3: Configure user workspaces

Embed users need somewhere to save their dashboards. You can give them a personal workspace, access to a shared workspace, or both.

#### Personal workspace

A private space where each user creates dashboards only they can see.

**Best for:** Individual analytics, personal trackers, B2C applications

```js
const embed_payload = {
  "embed_user_id": "user_123",

  "permissions": {
    "enable_personal_workspace": true
  }
}
```

#### Shared workspace

A collaborative space where team members can view and edit dashboards together.

**Best for:** Team analytics, department dashboards, B2B applications

```js
const embed_payload = {
  "embed_user_id": "user_123",
  "embed_org_id": "team_alpha",

  "permissions": {
    "org_workspace_role": "editor"  // or "viewer" for read-only
  }
}
```

#### Combining both

Users can have access to both personal and shared workspaces:

```js
const embed_payload = {
  "embed_user_id": "user_123",
  "embed_org_id": "team_alpha",

  "permissions": {
    "enable_personal_workspace": true,
    "org_workspace_role": "editor"
  }
}
```

For detailed configuration options and user isolation, see [Identity & Workspace Settings](/embedded/embed-portal/identity-workspace-settings).

## What users can do

Once configured, your users can:

| Action | Personal Workspace | Shared Workspace (Editor) | Shared Workspace (Viewer) |
|--------|-------------------|---------------------------|---------------------------|
| Create dashboards | Yes | Yes | No |
| Edit their dashboards | Yes | Yes | No |
| Delete their dashboards | Yes | Yes | No |
| View dashboards | Yes | Yes | Yes |

## Related resources

- [Identity & Workspace Settings](/embedded/embed-portal/identity-workspace-settings) - Deep dive on permissions and user isolation
- [Interactive Embedding](/embedded/embed-portal/interactive-embedding) - Enable data exploration features
- [Managing User Dashboards](/embedded/manage-user-dashboards) - Admin guide for viewing and managing user-created dashboards
