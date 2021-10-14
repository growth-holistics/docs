---
title: "Key Concepts"
---

## Concepts

**[Data Modeling](/docs/modeling/intro.md)** - The core of Holistics, an abstract/semantic layer where mapping between business logic and underlying data table sits. Data Teams will spend most of their time in this layer.

**[Data Model](/docs/data-model.md)** - An abstract concept that sits on top of a database table, where different business logic are added in the modeling layer. Part of the modeling layer. There are 3 types of data models: Table, Transform and Import.

**[Relationship](/docs/relationships.md)** - The linking between data models. Similar to joins/foreign-key relationship in database.

**[Dataset](/docs/datasets.md)** - A selected collection of data models and their relationships. Dataset is needed to explore data, and creating charts/dashboards.

**[Data Source](/docs/connect/connect.md)** - a data source is a connection to your SQL database. This is the first thing you need to set up in Holistics.

**[Chart](/docs/visualizations.md)** - A visualization that's displayed to the end user. Chart is created by exploring a dataset.

**[Dashboard](/docs/dashboards.md)** - A collection of charts put together. Dashboard can be shared to business users.

**[Dashboard Filter](/docs/filters/index.md)** - A component to add to dashboard to let viewers control/restrict the data being displayed based on certain conditions.


## User Types

There are 4 user roles in Holistics:

- **Admin**: Has all privileges of other roles, plus the ability to manage users, data sources, billing,... and impersonate other users.
- **Analyst**: Can create & edit reports, dashboards, data models and datasets on the data sources shared with them. Analysts cannot manage users, or connect new data sources.
- **Explorer**: Can explore datasets & reports, and can save their exploration to their private workspace, but not the public workspace.
- **Viewer (Business User)**: Can only view reports and dashboards that are shared with them.

For more information on the difference between these roles, [please click here](/docs/permission-system#roles-and-resource-permissions-matrix).

