---
title: "Permission System"
id: permission-system
---
In Holistics, you can enforce permission control at several levels.

- [Data Source Permissions](permission-system.md#section-data-sources-permissions): control analysts' access to the organization's data sources.
- [Dashboard Permissions](docs:permission-system#section-report-dashboard-permissions): control users and groups' access to specific dashboards. To ensure only admins and owners can edit their reports, you can use [Locking Objects](permission-system.md#section-locking-objects) feature.

Please also refer to [Manage Users](manage-users.md) page for more information about user roles and groups

# Data Sources Permissions

![](https://cdn.holistics.io/docs/readme/cba9e20-69c0b32-perm-share-with.png)

Administrators can share data sources to specific analysts from the Manage Data Sources page. 
Note that even if a data source is shared with an analyst, they cannot view or modify database credentials information of that data source. Behind the scene, the database user that they use to is the one specified in the data source itself. Therefore, the analyst can only run queries against the schemas and tables allowed for that database user.

# Dashboard Permissions
You can share reports, dashboards and folders to **specific users or groups**. Sharing a folder will automatically share all items inside.

![](https://cdn.holistics.io/docs/readme/330b626-Screen_Shot_2020-02-20_at_2.45.14_PM.png)

## Locking Dashboard
Analysts can only lock their own dashboard, while admins can lock every lockable dashboard.

![](https://cdn.holistics.io/docs/readme/bf97b77-Screen_Shot_2020-04-28_at_9.54.08_AM.png)

When a dashboard is locked, it can only be edited by its owner or admins.

![](https://cdn.holistics.io/docs/readme/81140de-Screen_Shot_2020-04-28_at_9.54.42_AM.png)

