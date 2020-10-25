---
title: "Import Data"
id: import-data
---
# How to import data
![](https://cdn.holistics.io/docs/readme/e967fde-Group_1656_1.png)
In Holistics, you can import data from other sources (new SQL sources have not been connected, CSVs, Google Sheets...) with [Import Models](import-models.md). The general workflow is:

1. Go to **Data Modeling** page, click **Create -> Add Data Model from Other Sources**, or click the **(+)** next to the folder that you want to put your Import Model in. 
2. Select a data source type. If there is no available data source of that type, you will be prompted to connect a relevant source (visit [Data Sources](data-source.md) for more details)
3. Select the data you want to import.
4. Change Destination Settings and Sync Configuration to your liking.
5. Click **Create** to finish the process. 
![](https://cdn.holistics.io/docs/readme/c2bd12b-release_-_3rd_Party_DM_new.gif)
# Supported Data Sources

Please refer to [Data Warehouses](data-warehouses.md) and [Integrations](integrations.md)  for the full list.
![](https://cdn.holistics.io/docs/readme/9aa2519-3rd-model-creation.png)
# How It Works

When creating an Import Model, this is what happens behind the scene:

1. Holistics connects to your third-party source via its API and downloads the requested data.
2. A new empty table is created in a schema of your choice. 
3. Downloaded data is then inserted into the empty table
4. The downloaded data is cleared.
5. A Data Model is created on top of the persisted table. 

# Advanced Settings

Advance Settings section gives you more granular control of your data import:
![](https://cdn.holistics.io/docs/readme/8318519-advanced_settings.png)
## Destination Settings
![](https://cdn.holistics.io/docs/readme/64ea528-Destination.png)
### Table Destination 
Here you can specify the schema and the table name to write your data to.

- The Schema Name will default to the Default Schema that you selected when you first connected your data source. 
- The Table Name by default will be prefixed with `persisted_` . If a table with the same name already existed in the schema, the new name will be suffixed with a random number to differentiate it. However, you can choose to overwrite the existed table.

For example, your Source `Table name` is **Users** and the `Default Schema` in your Destination is **public**, then your corresponding table in the destination will be **public.persisted_users**.

### Refresh Schedule
 
By setting the Refresh Schedule, the persisted table can be automatically updated with new data. The default option is `Daily at 7:00`.

### Mode

Holistics provides you with four loading modes to accommodate your different needs:

- **Full mode**: Your old data will be dropped entirely and replaced with new data
- **Append mode**: Append new data to the table while **retaining old data.**
- **Incremental**: Rely on `Incremental Column` to load only new data from Source to Destination and keep existing Data from Destination  
- **Upsert**: Combination of Update and Insert. 
   + `Incremental Column`: this column will be checked to select and load new records from Source to Destination
   + `Primary Key`: new records with same primary key value will overwrite existing ones

The Full mode is selected by default. For more information on when you should use which mode, please visit [Storage settings](storage-settings.md).

## Sync Configuration
![](https://cdn.holistics.io/docs/readme/af7b252-sync-config.png)

### Destination Column Name

Source Column names could be arbitrary if the data source is not a standardized one (for example CSV files, or Google Sheets). By default, Holistics will normalize the source column names (use all lowercase alpha-numeric characters and underscores). However, users should still pay attention to the different naming conventions supported by databases and make changes accordingly. 
![](https://cdn.holistics.io/docs/readme/1e38da2-Selection_806.png)
### Destination Data Type

To best assist users when importing data, Holistics will:
- Map your data to one of the Generic Data Types first (Whole Number, Decimal, TrueFalse, Date, DataTime, Text) 
- Then select the suitable data type in your destination database.

For example, you want to import data from SQL Server and your destination Data Warehouse is Google BigQuery. The source table in SQL Server has columns in `BIGINT`, `INT`, `SMALLINT`, `TINYINT`. What will happen in Holistics:

1. The integer columns in SQL Server are mapped to our Whole Number data type
2. Next, the Whole Number data type is mapped to `INT64` type in BigQuery

![](https://cdn.holistics.io/docs/readme/3afe710-Data_Type_Mapping.png)
Please refer to [the Data Type Mappings section](import-data#section-data-type-mappings.md) for more details.

In most cases, Holistics can interpret the data being loaded in and map your fields to data types supported by the destination database. However, in more complicated cases you can manually map data types by using the **Custom type** selection:
![](https://cdn.holistics.io/docs/readme/8651647-Selection_807.png)

### Other config
![](https://cdn.holistics.io/docs/readme/9da5dba-nulldelete.png)
**Nullable** 
If this is checked, the column is allowed to have NULL. If unchecked, the loading operation will fail if there is a row in the column with no value. This particularly is useful when you want to validate your data logic.

By default, all the columns in Sync Configuration will be Nullable

**Delete Column**
If you want to exclude any columns from being loaded to the Destination, you can remove them here.
Currently, this option is not available for no-SQL Data Sources (Spreadsheet, CSV, MongoDB,...)


## Data Type Mappings

### Source Data Types and corresponding Generic Data Types
<table>
  <tr>
    <td>Test</td>
  </tr>
</table>

### Generic Data Types and corresponding data types in Destination
<table>
  <tr>
    <td>Test</td>
  </tr>
</table>


:::warning Notes:
- The suggested data type is based on a sample of your data, so in some cases, it could fail if there are unexpected values in your data (for example, in a Google Sheet the first few rows can have numeric values but in a later row a string value can be mixed in.)
- If the data type cannot be interpreted, it will be mapped to Text type.
:::

