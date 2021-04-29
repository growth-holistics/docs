---
title: "Storage Settings"
id: storage-settings
---
## What is Storage Settings?

Every time you explore or query a SQL model, the whole query is run again. These operations can have low performance, put unnecessary strains on your resources, or become costly (in case of pay-per-use data warehouses like BigQuery) if the query is unoptimized. 

To avoid this situation, Storage Settings helps you periodically run the model's query and write the result to a physical table in your database.

With Storage Settings enabled, when users explore or query from a SQL model, they will interact with the data table instead. This will give you more power to optimize query performance and cost.

Storage Settings can be coupled with dependencies to create a flow-based storage schedule to ensure data freshness and consistency.

## Setting up Storage

You can toggle Storage Settings for Transform Models and Import Settings for Import Models:

![](https://cdn.holistics.io/docs/readme/ecd08cc-Screenshot_1.png)

The following window will popup:

![](https://cdn.holistics.io/docs/readme/ee6490a-Screenshot_2.png)

- **Schema Name, Table Name**: Choose the destination schema and name for the physical table. Note that you must have write access to the schema you chose.
- **Schedule**: Schedule to run the storage process.
- **Mode:**: For more information, please refer to [Storage Mode](storage-mode.md)

![](https://cdn.holistics.io/docs/readme/365ee24-Screenshot_3.png)

- **Advanced Settings (Column Format, Indexing, Flow-based Schedule...)**: coming soon
