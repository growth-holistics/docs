---
title: "Model Storage Settings"
description: "This document contains information on Holistics data models' persistence modes (or Storage Settings)"
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Persist Query Model](/docs/query-models.md#persisted-model)
- [Persist Import Model](import-models)
:::


## Introduction

:::caution Your Holistics DB credentials must have write acccess to enable Storage Settings

Because Holistics will write data to your data warehouse with this setting, ensure that your DB credentials has **write access** before enabling this mode.

:::

In both Holistics's [Import Models](/docs/import-models.md) and [Query Models](/docs/query-models.md), Holistics writes data to your data warehouse to either make it available for querying, or to improve query performance. There are four writing modes supported in Holistics:

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/v3/data-models/import-model-modes.png" width="1013" height="758" /> -->

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/data-models/transform-model-modes.png" width="655" height="365" />

- [**Full mode:**](storage-settings.md#full-mode) The destination table will be replaced completely by a new result set.
- [**Append mode:**](storage-settings.md#append-mode) A full snapshot of the source data will be appeneded to the destination table, and old record are left intact. This mode is available for Import Models only.
- [**Incremental mode:**](storage-settings.md#incremental-mode) New records will be appended to the destination table.
- [**Upsert mode:**](storage-settings.md#upsert-mode) A combination of UPDATE and INSERT. Records with changes will be updated, and new records will be inserted into the destination table.

These modes behave a bit differently between Import Models and Transforms Models, and we will go into the details below.

<!-- Every time you explore or query a SQL model, the whole query is run again. These operations can have low performance, put unnecessary strains on your resources, or become costly (in case of pay-per-use data warehouses like BigQuery) if the query is unoptimized.

To avoid this situation, you can use Holistics's **Storage Settings** to periodically run the model's query and write the result to a physical table in your database.

With Storage Settings enabled, when users explore or query from a SQL model, they will interact with the data table instead of rerunning the full SQL. This will give your end-users a boost in exploration performance, and help you optimize the analytical workload on your data warehouse. -->

<!-- Storage Settings can be coupled with dependencies to create a flow-based storage schedule to ensure data freshness and consistency. -->

<!-- ## Setting up Storage

You can toggle Storage Settings for Query Models and Import Settings for Import Models:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/ecd08cc-Screenshot_1.png" width="1479" height="770" />

The following window will popup:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/ee6490a-Screenshot_2.png" width="593" height="462" />

- **Schema Name, Table Name**: Choose the destination schema and name for the physical table. Note that you must have write access to the schema you chose.
- **Schedule**: The frequency to run the persistence process.
- **Mode:**: Select how you would like to run your transformation. More about this in the section below.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/365ee24-Screenshot_3.png" width="592" height="545" /> -->

<!-- - **Advanced Settings (Column Format, Indexing, Flow-based Schedule...)**: coming soon -->


## Full mode

You may want to use Full mode if your data is small, the records change regularly, and you do not need to retain the history of your data.

> **Note:** If you are importing a large table (like events or log tables), you should avoid Full mode and use Incremental mode instead.

**Mechanism:**

This mode works similarly in both Import and Query Models. Basically, Holistics will drop the old table in your destination if (if it already exists), and replace it with new data.

- In **Import Models**, this means the destination table will be replaced by the most recent snapshot of your source data.
- In **Query Model**, the destination table will be replaced by the new result set produced by the model's SQL.

<img alt="" title="" src="https://cdn.holistics.io/docs/data_import/full-load.png" width="945" height="735" />


## Append mode

You may want to use Append mode if your source records are updated directly, and you want to retain a log of those changes. In this mode, a **full copy** of your source table will be appended to the destination table.

> **Note:** The Append mode is only availabe for **Import Models**.

**Mechanism**:

Holistics will get all records from the source, and insert them to the existing destination table. Old records are left untouched.

- **Pros**: Can retain historical changes of your data.
- **Cons**: Your destination table will become bloated quickly if the run frequency is high.


<img alt="" title="" src="https://cdn.holistics.io/docs/data_import/append-load.png" width="945" height="735" />


## Incremental mode

This mode behaves differently between Import and Query Models: it can reduce the amount of data scanned in Import Models, but cannot do so in Query Models.

### In Import Models

This should be used if your source table is large, and **past records do not change**. In this mode, only new records from the model's query will be appended to the destination table.

> **Note:** This mode is only available for SQL data sources.

<img alt="" title="" src="https://cdn.holistics.io/docs/data_import/incremental.png" width="945" height="472" />


**Mechanism**:

To use Incremental mode, you only need to specify an **increment column**, and Holistics will use that column to determine the data range to be queried from the source. Depending on your case, this can be a `created_at` or an `updated_at` column.

How the import will work:

  - **Step 1**: get the **current max value** of the **increment column** from the destination table (let's call it `max_value_of_destination`)

    ```sql
    SELECT MAX(incremental_column) FROM dest_table
    ```

  - **Step 2**: Only retrieve records whose value of the **increment column** is greater than the current max value above:

    ```sql
    SELECT source_data
    FROM source_table
    WHERE incremental_col > max_value_of_destination
    ```

  - **Step 3**: Insert all new records retrieved in Step 2 to the destination table.


This way, the import run time is reduced significantly because Holistics only needs to scan a section of your data, not the whole source table.

### In Query Models

At the moment, Holistics Query Model **cannot dynamically limit the range of data** it will query. The Incremental Mode can only determine which records to be inserted into the destination table.

How it works:

- **Step 1**: get the max value of the **increment column** from the destination table (let's call it `max_value_of_destination`):

    ```sql
    SELECT MAX(incremental_column) FROM dest_table
    ```
- **Step 2**: Run the model's SQL as-is to produce a result set. For example, we have an `orders_aggregation` model that counts the number of orders created daily:

  ```sql
  SELECT
    created_date
    , count(*) as orders_count
  FROM orders
  group by 1
  ```
- **Step 3**: Holistics uses `max_value_of_destination` to filter the result set produced in Step 2, and insert the filtered records into the destination table.

  Basically, the process will look something like:

  ```sql
  INSERT INTO dest_schema.orders_aggregation
  WITH base as (
    SELECT
      created_date
      , count(*) as orders_count
    FROM orders
    group by 1
  )
  SELECT * FROM base
  WHERE created_date > {{max_value_of_destination}} -- Filter is outside of the CTE

  ```

This means **the whole source table is still scanned**, and the process can be potentially costly.

## Upsert mode

This mode also behaves differently between Import and Query Models.

### In Import Models

In case your source table is large and past records are updated, this should be used.

- If there are new records, those will be appended to the destination table.
- If the existing records from the source table are updated, we will update the corresponding records in the destination table.

> **Note:** This mode is only available for SQL data sources.

<img alt="" title="" src="https://cdn.holistics.io/docs/data_import/upsert.png" width="1116" height="435" />

**Mechanism**:

To use this mode, you will need to specify both the **Primary Key** and the **increment column**. Normally they are the the `id` and `updated_at` columns.

  - **Step 1**: Get the max value of hte **increment column** from the destination table (let's call it `max_value_of_destination`')

      ```sql
      SELECT MAX(incremental_col) FROM des_table
      ```

  - **Step 2**: Retrieve the source records with increment column's value greater than `max_value_of_destination`

      ```sql
      SELECT primary_key, source_data
      FROM source_table
      WHERE incremental_col_source > max_value_of_destination
      ```

  - **Step 3**: Delete records in the destination table with `primary_key` existing in the result set of Step 2.

  - **Step 4**: Insert all new records produced in Step 2 to the destination table.

Similar to Incremental mode, this can also reduce your data import run time.

### In Query Models

Upsert mode in Query Models shares the limitation with the Incremental mode: the `WHERE` filter is not applied within the initial query, but **applied to the result set produced by the query.**

Therefore, Upsert mode in Query Models is still potentially costly.

## FAQs

### I migrated the destination tables in my data warehouse. The persisted models that use these tables encounter errors when I use them in my queries.

You will need to **reset the storage settings** of persisted models if you have made changes to the schema of the destination table in your data warehouse.

For example, your **Query/Import Models**' [destination tables](/docs/query-models.md#enable-storage-settings-for-holistics-30) reside in *schema A* of your data warehouse. You then relocate these tables from *schema A* to *schema B* in your data warehouse. When this happens, Holistics **will not able to to detect the new schema** of the destination tables. Subsequently, all queries that use these persisted models will fail as they would use the old schema.

To resolve this issue, you will need to change the schema of your persisted models:
- To reset the schema of **Query Models**, you will need to [Reset Storage Settings](query-models.md#reset-storage-settings), then [create a new Storage Setting](query-models.md#enable-storage-settings-for-holistics-30) with the new schema.

- To reset the schema of **Import Models**, go to [**Advanced Settings**](import-models#advanced-settings) > **Destination Settings** and edit your schema.

### What if I still want to do incremental transform?

As stated in [Query Models docs](/docs/query-models.md), we do not intend to make this feature a full-fledged ETL solution. Normally for more advanced data transformation use cases, we recommend our customers to checkout dedicated transformation tools like [dbt](https://www.getdbt.com/) or [Dataform](https://cloud.google.com/dataform).

