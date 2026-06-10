---
title: "User roles"
sidebar_label: "User Roles"
description: "Learn about the different user types in Holistics and how they can help you streamline your workflow"
---

## Roles in Holistics
There are four user roles in Holistics:

- **Admin**: Has all privileges of other roles, plus the ability to manage users, data sources, billing,... and impersonate other users.
- **Analyst**: Can create & edit reports, dashboards, data models and datasets on the data sources shared with them. Analysts cannot manage users, or connect new data sources.
- **Explorer**: Can view and explore datasets & dashboards that are shared with them. Explorers can create and edit dashboard when granted appropriate permission or in personal workspace.
- **Viewer (Business User)**: Can only view reports and dashboards that are shared with them.

For more information on the difference between these roles, see the [role permissions matrix](#role-permissions-matrix) below.

## Role permissions matrix
All permissions for each role are listed below to help you decide which role to assign. This matrix reflects Holistics 4.0.

How to read the matrix:

- ✅ means the role has the permission, ❌ means it does not.
- **CRUD** stands for create, read, update, and delete.
- Superscript markers (such as <sup>1</sup>) point to the conditions listed beneath each table.

### Data sources

<div class="permissions-matrix" />

| Permission | Viewer | Explorer | Analyst | Admin |
|---|:---:|:---:|:---:|:---:|
| CRUD and manage data sources (access, connection credentials, etc.) | ❌ | ❌ | ❌ | ✅ |

### SQL Editor

<div class="permissions-matrix" />

| Permission | Viewer | Explorer | Analyst | Admin |
|---|:---:|:---:|:---:|:---:|
| Access SQL Editor and write adhoc queries | ❌ | ❌ | ✅ | ✅ |
| Execute adhoc queries in SQL Editor | ❌ | ❌ | ✅ <sup>1</sup> | ✅ |

**Conditions:**
1. Only if the data source is shared with the user.

### Data models

<div class="permissions-matrix" />

| Permission | Viewer | Explorer | Analyst | Admin |
|---|:---:|:---:|:---:|:---:|
| Access Development workspace | ❌ | ❌ | ✅ | ✅ |
| CRUD data models | ❌ | ❌ | ✅ | ✅ |
| Preview or retrieve data from models, datasets, and reports in Modeling | ❌ | ❌ | ✅ <sup>1</sup> | ✅ |
| Integrate with Git (connect to or disconnect an external repository) | ❌ | ❌ | ✅ | ✅ |
| Restore to a previous version | ❌ | ❌ | ✅ | ✅ |
| Deploy to production | ❌ | ❌ | ✅ | ✅ |

**Conditions:**
1. On shared data sources only.

### Datasets

<div class="permissions-matrix" />

| Permission | Viewer | Explorer | Analyst | Admin |
|---|:---:|:---:|:---:|:---:|
| View, explore, and build from a dataset:<br />• View in team workspace<br />• Explore the dataset and its widgets<br />• Create widgets and filters<br />• CRUD business calculations | ❌ | ✅ <sup>1</sup> | ✅ <sup>2</sup> | ✅ |
| CRUD and manage datasets (data models, relationships, user access, and row-level permission rules) | ❌ | ❌ | ✅ <sup>3</sup> | ✅ |
| View a custom field's definition and generated SQL | ❌ | ❌ | ✅ <sup>2</sup> | ✅ |

**Conditions:**
1. If the dataset is shared with the user.
2. If the underlying data source is shared, or the dataset is shared.
3. If the underlying data source is shared.

### Folders

<div class="permissions-matrix" />

| Permission | Viewer | Explorer | Analyst | Admin |
|---|:---:|:---:|:---:|:---:|
| View any folder and its child resources (folders, dashboards) | ✅ <sup>1</sup> | ✅ <sup>1</sup> | ✅ <sup>2</sup> | ✅ |
| Create, update, and delete a folder and its child folders, reports, and dashboards | ❌ | ✅ <sup>3</sup> | ✅ | ✅ |

**Conditions:**
1. If the folder is shared with the user.
2. Widget data is hidden unless the underlying data source is shared with the user.
3. If the folder is shared with Edit permission.

### Dashboards

<div class="permissions-matrix" />

| Permission | Viewer | Explorer | Analyst | Admin |
|---|:---:|:---:|:---:|:---:|
| Create dashboard | ❌ | ✅ <sup>1</sup> | ✅ | ✅ |
| View and interact with a dashboard:<br />• View in team workspace<br />• Filter, cross-filter, and drill<br />• Export | ✅ <sup>2</sup> | ✅ <sup>2</sup> | ✅ <sup>3</sup> | ✅ |
| Edit dashboard metadata (title, description) | ❌ | ✅ <sup>4</sup> | ✅ | ✅ |
| Lock dashboard | ❌ | ❌ | ✅ <sup>5</sup> | ✅ |
| CRUD filters | ❌ | ✅ <sup>4</sup> | ✅ <sup>6</sup> | ✅ |
| CRUD widgets | ❌ | ✅ <sup>4</sup> | ✅ <sup>6</sup> | ✅ |
| Copy and move dashboards or widgets | ❌ | ✅ <sup>7</sup> | ✅ <sup>8</sup> | ✅ <sup>8</sup> |
| Explore a widget | ❌ | ✅ <sup>9</sup> | ✅ <sup>6</sup> | ✅ |
| Share access with other users | ❌ | ✅ <sup>10</sup> | ✅ | ✅ |
| CRUD data schedules and shareable links | ❌ | ❌ | ✅ | ✅ |
| CRUD data alerts | ❌ | ❌ | ✅ | ✅ |
| CRUD embedded analytics | ❌ | ❌ | ❌ | ✅ |
| Edit cache settings | ❌ | ✅ <sup>4</sup> | ✅ | ✅ |
| Enable or disable drill-through and cross-filtering | ❌ | ✅ <sup>11</sup> | ✅ | ✅ |

**Conditions:**
1. In personal workspace, or if the folder is shared with Edit permission.
2. If the dashboard is shared with the user.
3. Widget data is only visible if the underlying data source or dataset is shared with the user.
4. If the user owns the dashboard, or is [granted Edit permission](https://community.holistics.io/t/launched-ability-for-explorers-to-edit-create-canvas-dashboard-in-reporting/2082).
5. If the user owns the dashboard.
6. If the underlying data source or dataset is shared.
7. In personal workspace only, or with Edit permission on both the dashboard and the destination folder.
8. Between personal and team workspace.
9. If the dataset is shared.
10. In personal workspace only.
11. If the user owns the dashboard (3.0 dashboards only).

### Admin management

<div class="permissions-matrix" />

| Permission | Viewer | Explorer | Analyst | Admin |
|---|:---:|:---:|:---:|:---:|
| Workspace settings, billing, etc. | ❌ | ❌ | ❌ | ✅ |
| Invite and manage users and user attributes | ❌ | ❌ | ❌ | ✅ |
| [Log in as another user (impersonation)](/docs/admin/impersonation) | ❌ | ❌ | ✅ <sup>1</sup> | ✅ <sup>2</sup> |

**Conditions:**
1. See [when the impersonator is an analyst](/docs/admin/impersonation#when-impersonator-is-an-analyst) for details.
2. See [when the impersonator is an admin](/docs/admin/impersonation#when-impersonator-is-an-admin) for details.

### Holistics as-code (4.0)

<div class="permissions-matrix" />

| Permission | Viewer | Explorer | Analyst | Admin |
|---|:---:|:---:|:---:|:---:|
| Access the Data Modeling layer | ❌ | ❌ | ✅ | ✅ |

## Edit user role
To edit a user's role, from **User Management Dashboard**:

<img alt="" title="" src="https://cdn.holistics.io/user-access-management/03.png" width="1220" height="550" />

1. Click *Edit*. 
2. Select the new role from the dropdown box.
3. Click *Submit*. 
