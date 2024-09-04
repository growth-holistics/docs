---
title: "Storage Mode"
id: storage-mode
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>

<!-- Merged to [Storage Settings](/docs/storage-settings.md) -->

When loading data from another source to or materializing a SQL Model in your data warehouse, there are 4 types of storage mode including:

- [Full](storage-mode.md#full)
- [Append](storage-mode.md#append)
- [Incremental](storage-mode.md#incremental)
- [Upsert](storage-mode.md#upsert)

## Configure Storage Settings

At this moment, Storage Settings are enable for Import Model or when you want to materialize/store a SQL model in your Data Warehouse.

For more details, please refer to [Storage Settings](storage-settings.md)

## Full

Whenever the storage process is run, the whole result set of the SQL will be used to replace the previously created table. This should be used if your data is small, the records change regularly and you do not need to retain the history of your data. 

<img alt="https://cdn.holistics.io/docs/data_import/full-load.png" title="" src="https://cdn.holistics.io/docs/data_import/full-load.png" width="945" height="735" />

- **Mechanism**: We will drop the existing table in your destination and create a new table to load data from source to destination
- **Pros:**
    - Tables are fast to query
    - Easy to setup and does not require additional steps like incremental or upsert
    - For Data Import: Work with all type of source (flat file, app data, SQL database)
- **Cons:**
    - Tables can take a long time to rebuild, especially for complex transformations
    - Quite costly if your data is large (especially if your destination is BigQuery)

## Append

This should be used if you want to retain the history of your data. When the storage is run in Append Mode, all records from the source table at run time will be appended to the destination table, and old records are left untouched.

<img alt="https://cdn.holistics.io/docs/data_import/append-load.png" title="" src="https://cdn.holistics.io/docs/data_import/append-load.png" width="945" height="735" />

- **Mechanism**: select all record from source and insert them directly to existing table in destination.
- **Pros**: Good for cases when you want to analyze historical data that changes over time
- **Cons**: May lead to duplicated data if your historical records don't change

## Incremental

This should be used if your data is large, but past records do not change. New records from the model's query will be appended to the destination table. For this to work, you need to specify an increment column so Holistics can decide on the correct data to extract.

<img alt="https://cdn.holistics.io/docs/data_import/incremental.png" title="" src="https://cdn.holistics.io/docs/data_import/incremental.png" width="945" height="472" />

- **Mechanism**: We will rely on the incremental columns (which you have specified in advance) to only get the new records and store in a list (called `max_value_destination`)
    - **Step 1**: get the **max value** of **incremental column** from the **destination** table (let's call it `max_value_destination`)

        ```sql
        SELECT MAX(incremental_col) FROM des_table
        ```

    - **Step 2**: Only **retrieve records** that have the value in the **incremental column** from **source** table **greater** than that from **destination** table

        ```sql
        SELECT source_data 
        FROM source_table
        WHERE incremental_col > max_value_destination
        ```

    - **Step 3**: **Insert all new records** from the `max_value_destination` of step 2 to **destination**
- **Pros:** You can significantly reduce the build time by just transforming/importing new records
- **Cons:**
    - Incremental requires extra configuration (select incremental column)
    - For Data Import: only work with SQL databases
- **Advice (when to use):**
    - Source data tables have millions, or even billions, of rows.
    - The transformations on the source data are computationally expensive (that is, take a long time to execute), for example, complex Regex functions, or UDFs are being used to transform data.
    - Only use this if your past data doesn't change. If there are changes in past record, you should refer to [Upsert](storage-mode.md#upsert).

## Upsert

In case your data is large and past records change, this should be used. You will need to specify a Primary Key and an increment column. 

- If there are new records from Source table, those will be appended to the Destination table.
- If the existing records from the Source table are updated, we will replace the related rows in Destination with the updated ones from Source.

<img alt="https://cdn.holistics.io/docs/data_import/upsert.png" title="" src="https://cdn.holistics.io/docs/data_import/upsert.png" width="1116" height="435" />

- **Mechanism**:
    - **Step 1**: select **max value** of **incremental column** from the **destination** table (usually `updated_at` column) and let's call it `max_value_destination`)

        ```sql
        SELECT MAX(incremental_col) FROM des_table
        ```

    - **Step 2**: Only **retrieve records** that have the value in the **incremental column** from **source** table **greater** than that from **destination** table

        ```sql
        SELECT primary_key, source_data 
        FROM source_table
        WHERE incremental_col_source > max_value_destination
        ```

    - **Step 3**: Referring to the `primary_key` of records in the `max_value_destination` in step 2, **delete related rows** in **destination**
    
    - **Step 4**: **Insert all new records** from the list of step 2 to **destination**

- **Pros:** You can significantly reduce the build time by just transforming/importing new and updated records

- **Cons:**
    - Upsert requires extra configuration (select incremental column)
    - For Data Import: only work with SQL databases

- **Advice (when to use):**
    - Source data tables have millions, or even billions, of rows.
    - The transformations on the source data are computationally expensive (that is, take a long time to execute), for example, complex Regex functions, or UDFs are being used to transform data.
    - When your past data in source table changes through time and you want to update them in destination table.