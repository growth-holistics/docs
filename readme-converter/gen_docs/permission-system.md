---
title: "Permission System"
id: permission-system
---
In Holistics, you can enforce permission control at several levels.

- [Data Source Permissions](permission-system#section-data-sources-permissions.md): control analysts' access to the organization's data sources.
- [Dashboard Permissions](docs:permission-system#section-report-dashboard-permissions): control users and groups' access to specific dashboards. To ensure only admins and owners can edit their reports, you can use [Locking Objects](permission-system#section-locking-objects.md) feature.

Please also refer to [Manage Users](manage-users.md) page for more information about user roles and groups

# Data Sources Permissions
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/cba9e20-69c0b32-perm-share-with.png",
        "69c0b32-perm-share-with.png",
        956,
        280,
        "#f4f8f6"
      ]
    }
  ]
}
[/block]
Administrators can share data sources to specific analysts from the Manage Data Sources page. 
Note that even if a data source is shared with an analyst, they cannot view or modify database credentials information of that data source. Behind the scene, the database user that they use to is the one specified in the data source itself. Therefore, the analyst can only run queries against the schemas and tables allowed for that database user.

# Dashboard Permissions
You can share reports, dashboards and folders to **specific users or groups**. Sharing a folder will automatically share all items inside.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/330b626-Screen_Shot_2020-02-20_at_2.45.14_PM.png",
        "Screen Shot 2020-02-20 at 2.45.14 PM.png",
        723,
        334,
        "#fafbfb"
      ]
    }
  ]
}
[/block]
## Locking Dashboard
Analysts can only lock their own dashboard, while admins can lock every lockable dashboard.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/bf97b77-Screen_Shot_2020-04-28_at_9.54.08_AM.png",
        "Screen Shot 2020-04-28 at 9.54.08 AM.png",
        657,
        494,
        "#f6f9f9"
      ]
    }
  ]
}
[/block]
When a dashboard is locked, it can only be edited by its owner or admins.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/81140de-Screen_Shot_2020-04-28_at_9.54.42_AM.png",
        "Screen Shot 2020-04-28 at 9.54.42 AM.png",
        620,
        96,
        "#939597"
      ]
    }
  ]
}
[/block]
