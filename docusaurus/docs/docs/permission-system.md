---
title: "Permission system"
sidebar_label: "Permission System"
description: "Holistics's Permission System allows you to easily manage permission control at Data Source and Dashboard Level. Learn how to use this feature to improve your data management"
---


In Holistics, you can enforce permission control at several levels.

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
Where you keep your own folders, dashboards, and reports for experimenting. Items here are visible only to you and to [admins](/docs/admin/manage-users-personal-content), until [you share them](/docs/permission-system#dashboard-level-permission). Other users you share with can view but not modify.

## Data source-level permission
<img alt="" title="" src="https://cdn.holistics.io/docs/readme/cba9e20-69c0b32-perm-share-with.png" width="956" height="280" />

**Administrators** can share data sources to specific analysts from the Manage Data Sources page.

**Data Analysts** cannot view or modify database credentials information of any data source.

Behind the scenes, the database user that they use to is the one specified in the data source itself. Therefore, the analyst can only run queries against the schemas and tables allowed for that database user.

## Dashboard-level permission
With **User Access**, you can share reports/dashboards/folders with **specific users or groups.**

Here we're going to share the **Ecommerce Dashboard** with a particular user or a user group. Just click on **Share > Share by Users/Groups:**

<img alt="" title="" src="https://res.cloudinary.com/holistics/image/upload/v1586849175/1_rptfa6.gif" width="1920" height="1038" />

In contrast, if you want to publish my dashboard to all users, you can add **All users** tag as follows: 

<!--<img alt="" title="" src="https://res.cloudinary.com/holistics/image/upload/v1586849344/2_ec04fi.png" width="1774" height="1122" />-->
<img alt="Publish my dashboard to all users" title="" src="https://cdn.holistics.io/docs/permission/dashboard_permission.png" width="1786" height="1131" />



## Row-level permission
Row-level Permission allows you to grant filtered access for your users (aka record-level permission), please refer to [Row-level Permission](access-control/row-level-permission) to learn more.




