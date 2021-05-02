---
title: "Permission System"
---
In Holistics, you can enforce permission control at several levels.

## Data Source-Level Permission

![](https://cdn.holistics.io/docs/readme/cba9e20-69c0b32-perm-share-with.png)

**Administrators** can share data sources to specific analysts from the Manage Data Sources page.

**Data Analysts** cannot view or modify database credentials information of any data source.

Behind the scene, the database user that they use to is the one specified in the data source itself. Therefore, the analyst can only run queries against the schemas and tables allowed for that database user.

## Dashboard-Level Permission


With **User Access**, you can share reports/dashboards/folders with **specific users or groups.**

Here we're going to share the **Ecommerce Dashboard** with a particular user or a user group. Just click on **Share > Share by Users/Groups:**

![](https://res.cloudinary.com/holistics/image/upload/v1586849175/1_rptfa6.gif)

In contrast, if you want to publish my dashboard to all users, just simply toggle on Publish mode: 

![](https://res.cloudinary.com/holistics/image/upload/v1586849344/2_ec04fi.png)


## Roles and Resource Permissions Matrix

All the permissions of each role are listed in the table below to help decide which role you should assign to each user.

**CRUD**: Create, Read, Update and Delete

<iframe src="https://docs.google.com/spreadsheets/d/e/2PACX-1vRQXQ1AxOl6mEMzp0T27qbmidfS8RcR9yP8T2Qx_20SsYqvXZ_IR-7WOKk3iqO6aQfWcffNVjICsMq0/pubhtml?gid=1552607133&amp;single=true&amp;widget=true&amp;headers=false"  width="100%" height="900"></iframe>

## Row-level Permission

Row-level Permission allows you to grant filtered access for your users (aka record-level permission), please refer to [Row-level Permission](access-control/row-level-permission.md) to learn more.
