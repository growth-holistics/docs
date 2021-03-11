---
title: "Permission System"
id: permission-system
---
In Holistics, you can enforce permission control at several levels.

- [Data Source Permissions](#data-sources-permissions): control analysts' access to the organization's data sources.
- [Dashboard Permissions](#report-dashboard-permissions): control users and groups' access to specific dashboards.
- [Row-level Permission](row-level-permission.md): control data access at individual record's level.

Please also refer to [Manage Users](manage-users.md) page for more information about user roles and groups

## Data Sources Permissions

![](https://cdn.holistics.io/docs/readme/cba9e20-69c0b32-perm-share-with.png)

Administrators can share data sources to specific analysts from the Manage Data Sources page. 
Note that even if a data source is shared with an analyst, they cannot view or modify database credentials information of that data source.

Behind the scene, the database user that they use to is the one specified in the data source itself. Therefore, the analyst can only run queries against the schemas and tables allowed for that database user.

## Dashboard Permissions


With Holistics's **User Access** function, you can share reports/dashboards/folders to **specific users or groups.**

Here we're going to share the **Ecommerce Dashboard** to a particular user or a user group. Just click on **Share > Share by Users/Groups:**

![](https://res.cloudinary.com/holistics/image/upload/v1586849175/1_rptfa6.gif)

In contrast, if you want to publish my dashboard to all users, just simply toggle on Publish mode: 

![](https://res.cloudinary.com/holistics/image/upload/v1586849344/2_ec04fi.png)
