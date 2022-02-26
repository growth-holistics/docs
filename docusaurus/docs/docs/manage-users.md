---
title: "Managing Users"
---

This section talks about how you can manage users and groups within Holistics.
The main page to manage users are located at "Settings → [Manage Users](https://secure.holistics.io/manage/users)"

## User Roles

In Holistics we have four user roles:

- **Admin**: Has all privileges of other roles, plus the ability to manage users, data sources, billing,... and [impersonate other users](view-and-edit-as-other-users.md).
- **Analyst**: Can create & edit reports, dashboards, data models and datasets on the data sources shared with them. Analysts cannot manage users, or connect new data sources.
- **Explorer:** Can explore datasets & reports, and can save their exploration to their private workspace, but not the public workspace.
- **Viewer** (Business User)**:** Can only view reports and dashboards that are shared with them.

To understand more about the permissions each role can have, please read more here [Permission System](permission-system.md#roles-and-resource-permissions-matrix)

## Allow/disallow exporting data (Enterprise feature)

By default, your explorers and viewers can export data as CSV or Excel when viewing the dashboard or exploring a dataset. It raises concerns about data leakage for several companies.

Holistics allows you to control this action for specific users when adding new users or editing the current users

![user management](https://i.imgur.com/zuxSFpy.png)

Please note that:
- In order to have this Action Permission Control, you need to upgrade to enterprise. Please contact us via [support@holistics.io](mailto:support@holistics.io) for more details. 
- Only Admin can edit this option
- Only Viewers and Explorers are controllable. Admins and Analysts can still export data by default and this action cannot be adjusted.
