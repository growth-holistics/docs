---
title: "Managing user-created dashboards"
sidebar_label: "Manage User Dashboards"
description: "Learn how to view, monitor, and manage user-created dashboards stored as code files in your Development environment"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

When your embed users [create personal and shared dashboards through Embedded Analytics](/embedded/embed-portal/identity-workspace-settings), these User-Generated Dashboards (UGDs) are automatically stored in your Development environment as code files. This guide helps administrators understand, monitor, and manage these dashboards effectively.

## Prerequisites
### Git version control setup

**UGD creation requires explicit Git integration to be enabled** because all user-generated dashboards must be persisted in your Git repository.

**Required Git Configuration:**
- [Enable explicit Git integration](/docs/git-version-control) in Holistics
- If you're using external Git, please ensure:
  - Git repository with write access
  - Disable protected branch restrictions for the branch where UGDs are stored

## Understanding UGD Storage

### Folder structure overview

UGDs are organized within the `modules/embedding/` directory of your AML codebase.

```
📦 AML Studio
┗ 📂 modules/
  ┗ 📂 embedding/
    ┣ 📂 org_${embed_org_id}/
    ┃ ┣ 📂 shared_workspace/
    ┃ ┃ ┗ 📜 ${uname_with_postfix}.page.aml
    ┃ ┗ 📂 personal_workspace/
    ┃   ┗ 📂 user_${embed_user_id}/
    ┃     ┗ 📜 ${uname_with_postfix}.page.aml
    ┣ 📂 org__DEFAULT_ORG_
    ┃ ┗ 📂 personal_workspace/
    ┃   ┗ 📂 user_${embed_user_id}/
    ┗ 📂 org_${another_org_id}/
      ┣ 📂 shared_workspace/
      ┗ 📂 personal_workspace/
```

Example:
![UGD folder structure in AML Studio](https://media.holistics.io/82f0e8cb-embed-portal-ugd.jpg)

### File organization details

**Organization's Shared Workspace:**
- Path: `modules/embedding/org_${embed_org_id}/shared_workspace/`
- Contains: Dashboards created by [editors](/embedded/embed-portal/identity-workspace-settings#understanding-organization-roles) in this organization's shared workspace
- Folder is only created when users with ["editor" role](/embedded/embed-portal/identity-workspace-settings#understanding-organization-roles) create dashboards in the organization's shared workspace

**Personal Workspace:**
- Path: `modules/embedding/org_${embed_org_id}/personal_workspace/user_${embed_user_id}/`
- Contains: Personal dashboards belonging to a specific user within this organization
- Folder is only created when personal workspace is enabled and users actually create personal dashboards

**Default Organization:**
When `embed_org_id` is empty, personal dashboards will be stored in `modules/embedding/org__DEFAULT_ORG_/personal_workspace/user_${embed_user_id}/`. This special organization only supports personal workspace (no shared workspace available).

**Important Storage Principle:**
Users belong to organizations, so personal workspace folders are nested within the organization structure. This ensures proper data isolation between different organizations. For detailed security architecture explanation, see [How user isolation works](/embedded/embed-portal/identity-workspace-settings#how-user-isolation-works).

### Dashboard file naming conventions

- Format: `${uname_with_postfix}.page.aml`
- The `uname_with_postfix` is automatically generated from the dashboard title & a unique string to ensure the file/object name is unique

## Viewing and managing UGDs

### UGD management guidelines

**UGD Storage Purpose:**
- Code storage for dependency management and refactoring
- Admin visibility when modeling changes breaks UGDs
- UGD ownership/metadata stored in database, not files

**What Admins Can Do:**
- ✅ **View and edit file contents**: Dashboard titles, descriptions, settings, visualizations, layouts
- ✅ **Update references**: Fix dataset/field references when modeling changes

**What Admins Cannot Do:**
- ❌ **File operations**: Create, rename, move, or delete UGD files in UI
- ❌ **Structure changes**: Modify folder organization or file names
- ❌ **Manual creation**: New files won't appear in the user workspace
