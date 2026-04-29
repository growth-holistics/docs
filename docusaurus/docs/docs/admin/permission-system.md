---
title: "Permission system"
sidebar_label: "Permission System"
description: "How Holistics's layered permission model works — workspaces, object-level access, and data-level controls."
---

Holistics enforces permissions in layers. When a user opens a dashboard, runs a query, or browses content, several checks run in sequence — each one deciding what the user can see and do.

This page explains the model. For the specific configuration steps, follow the cross-links to each layer's dedicated doc.

## The permission model

Permission decisions in Holistics happen in this order:

1. **Authentication & role** — Is the user signed in? What [role](/docs/admin/user-roles) do they hold (Admin / Analyst / Explorer / Viewer)? Roles control what *features* a user can use.
2. **Workspace boundary** — Which [workspace area](#workspace-types) is the content in? Personal workspaces are private to the owner, the Public workspace is shared across the org, and "Shared with me" surfaces what others have shared.
3. **Object-level access** — Does the user have access to this specific [data source](#data-source-level-permission) or [dashboard](#dashboard-level-permission)? Admins assign these explicitly.
4. **Data-level access** — Within an accessible dataset, which rows and columns is the user allowed to see? This is enforced by [row-level permissions](/docs/access-control/row-level-permission), [column-level permissions](/docs/access-control/column-level-permission), and [date-based access](/docs/access-control/date-based-access-control).

A user must pass *every* layer that applies. A higher layer's deny short-circuits the lower ones.

## Workspace types {#workspace-types}

Holistics organizes content into three workspace areas, each with its own visibility rules:

<img alt="Holistics workspaces view showing Public, Shared With Me, and Personal workspaces" title="" src="https://media.holistics.io/83cd4ff1-workspaces.png" />

### Public workspace {#public-workspace}
Your company's shared workspace. [Certain accounts](/docs/admin/user-roles#role-permissions-matrix) within your tenant/organization have access.

### Shared with me {#shared-with-me}
Personal folders, dashboards, and reports that other users have shared with you.

- **Non-admin users**: view-only access.
- **Admins**: extra management rights — see [Manage users' personal content](/docs/admin/manage-users-personal-content#admin-permissions-on-users-personal-workspaces).

### Personal workspace {#personal-workspace}
Where you keep your own folders, dashboards, and reports for experimenting. Items here are visible only to you and to [admins](/docs/admin/manage-users-personal-content), until [you share them](#dashboard-level-permission). Other users you share with can view but not modify.

## Data source-level permission

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/cba9e20-69c0b32-perm-share-with.png" width="956" height="280" />

**Administrators** share data sources to specific analysts from the Manage Data Sources page.

**Data Analysts** can't view or modify the database credentials of any data source.

Behind the scenes, the database user used to query the data source is the one Holistics has on file. So an analyst can only run queries against the schemas and tables allowed for that database user — Holistics enforces access by leveraging your database's own access control.

## Dashboard-level permission

With **User Access**, you can share reports, dashboards, and folders with **specific users or groups**.

For example, to share the Ecommerce Dashboard with a particular user or group, click **Share → Share by Users/Groups**:

<img alt="" title="" src="https://res.cloudinary.com/holistics/image/upload/v1586849175/1_rptfa6.gif" width="1920" height="1038" />

To publish a dashboard to all users in your org, add the **All users** tag instead:

<img alt="Publish my dashboard to all users" title="" src="https://cdn.holistics.io/docs/permission/dashboard_permission.png" width="1786" height="1131" />

## Data-level permissions

For controlling *which rows and columns* each user sees within a dataset, see the [Data Access Control](/docs/access-control) section:

- [Row-level permission](/docs/access-control/row-level-permission)
- [Row-level permission as code](/docs/access-control/row-level-permission-as-code)
- [Column-level permission](/docs/access-control/column-level-permission)
- [Date-based access control](/docs/access-control/date-based-access-control)
- [Database passthrough authentication](/docs/access-control/database-passthrough-authentication)
