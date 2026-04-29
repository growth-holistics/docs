---
title: "Permission system"
sidebar_label: "Permission System"
description: "Holistics's Permission System allows you to easily manage permission control at Data Source and Dashboard Level. Learn how to use this feature to improve your data management"
---


In Holistics, you can enforce permission control at several levels.

## Data Source-Level Permission

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/cba9e20-69c0b32-perm-share-with.png" width="956" height="280" />

**Administrators** can share data sources to specific analysts from the Manage Data Sources page.

**Data Analysts** cannot view or modify database credentials information of any data source.

Behind the scenes, the database user that they use to is the one specified in the data source itself. Therefore, the analyst can only run queries against the schemas and tables allowed for that database user.

## Dashboard-Level Permission


With **User Access**, you can share reports/dashboards/folders with **specific users or groups.**

Here we're going to share the **Ecommerce Dashboard** with a particular user or a user group. Just click on **Share > Share by Users/Groups:**

<img alt="" title="" src="https://res.cloudinary.com/holistics/image/upload/v1586849175/1_rptfa6.gif" width="1920" height="1038" />

In contrast, if you want to publish my dashboard to all users, you can add **All users** tag as follows: 

<!--<img alt="" title="" src="https://res.cloudinary.com/holistics/image/upload/v1586849344/2_ec04fi.png" width="1774" height="1122" />-->
<img alt="Publish my dashboard to all users" title="" src="https://cdn.holistics.io/docs/permission/dashboard_permission.png" width="1786" height="1131" />



## Row-level Permission

Row-level Permission allows you to grant filtered access for your users (aka record-level permission), please refer to [Row-level Permission](access-control/row-level-permission) to learn more.




