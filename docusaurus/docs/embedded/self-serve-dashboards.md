---
title: "Self-Serve Dashboard Creation"
sidebar_label: "Self-Serve Dashboards"
description: "Enable your embed users to create, save, and manage their own dashboards"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

Self-serve dashboard creation transforms your application from a static reporting tool into a powerful analytics platform. By enabling this, you empower your users to build, save, and manage their own dashboards independently, eliminating the need to wait for your team to create every report.

![Self-serve dashboard](https://media.holistics.io/bc8ae269-embed-portal-personal-dashboard.jpg)

:::info Embed Portal only
This feature is only available with [Embed Portal](/embedded/embed-portal/). It is not supported in Single Dashboard embedding.
:::

## How it works
The self-serve workflow provides a seamless transition from raw data exploration to persistent, version-controlled dashboards:
1. Embed users explore data using [interactive features](/embedded/embed-portal/interactive-embedding) (data exploration, drill down, etc.)
2. When they want to keep their work, they save it to a dashboard
3. Dashboards are stored in their personal or shared workspace
4. Behind the scenes, these dashboards are saved as code files in your Git repository

<VideoPlayer src="https://media.holistics.io/46a63394-user-save-explore-to-personal-dashboard.mp4" />

:::info Managing user dashboards
Administrators can view, audit, or manage these user-generated dashboards. For detailed instructions, see our guide on [managing user dashboards](/embedded/manage-user-dashboards).
:::

## Setup

### Step 1: Enable Git integration

User dashboards are saved as code files in your Git repository. To set this up:

1. [Enable explicit Git integration](/docs/git-version-control) in Holistics
2. If using external Git, ensure write access and disable protected branch restrictions for the branch where dashboards are stored

### Step 2: Include datasets in your Embed Portal

Users can only build dashboards from datasets included in your portal. To define what they can explore and build from, add the relevant datasets to your Embed Portal:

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

**Best for:** B2C applications, individual analytics, personal trackers.

```js
const embed_payload = {
  "embed_user_id": "user_123",

  "permissions": {
    "enable_personal_workspace": true
  }
}
```
![Personal workspace](https://media.holistics.io/14fc5ebe-embed-portal-personal-workspace.jpg)

#### Shared workspace

A collaborative space where team members can view and edit dashboards together.

**Best for:** B2B applications, team analytics, department dashboards.

```js
const embed_payload = {
  "embed_user_id": "user_123",
  "embed_org_id": "team_alpha",

  "permissions": {
    "org_workspace_role": "editor"  // or "viewer" for read-only
  }
}
```
![Shared workspace](https://media.holistics.io/219cf6e7-embed-portal-shared-workspace.jpg)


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

![Personal and shared workspace combined](https://media.holistics.io/cd829ce1-embed-portal-shared-and-personal-workspace.jpg)


For detailed configuration options and user isolation, see [Identity & Workspace Settings](/embedded/identity-workspace).

## What users can do

Once configured, your users' capabilities are defined by their workspace access and assigned roles:

| Action scope | Personal workspace | Shared workspace (Viewer) | Shared workspace (Editor) |
| :--- | :---: | :---: | :---: |
| **PERSONAL WORKSPACE** | | | |
| Create, edit, delete dashboards | ✅ | — | — |
| **SHARED WORKSPACE** | | | |
| View dashboards | — | ✅ | ✅ |
| Create, edit, delete dashboards | — | ❌ | ✅ |

For detailed configuration options and user isolation, see [Identity & Workspace Settings](/embedded/identity-workspace).

## Related resources

- [Identity & Workspace Settings](/embedded/identity-workspace) - Deep dive on permissions and user isolation
- [Interactive Embedding](/embedded/embed-portal/interactive-embedding) - Enable data exploration features
- [Managing User Dashboards](/embedded/manage-user-dashboards) - Admin guide for viewing and managing user-created dashboards
