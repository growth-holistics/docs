---
title: "Import Data"
id: import-data
---
# How to import data
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/e967fde-Group_1656_1.png",
        "Group 1656 (1).png",
        691,
        463,
        "#cfe1dc"
      ],
      "caption": ""
    }
  ]
}
[/block]
In Holistics, you can import data from other sources (new SQL sources have not been connected, CSVs, Google Sheets...) with [Import Models](import-models.md). The general workflow is:

1. Go to **Data Modeling** page, click **Create -> Add Data Model from Other Sources**, or click the **(+)** next to the folder that you want to put your Import Model in. 
2. Select a data source type. If there is no available data source of that type, you will be prompted to connect a relevant source (visit [Data Sources](data-source.md) for more details)
3. Select the data you want to import.
4. Change Destination Settings and Sync Configuration to your liking.
5. Click **Create** to finish the process. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/c2bd12b-release_-_3rd_Party_DM_new.gif",
        "release - 3rd Party DM new.gif",
        1364,
        768,
        "#fcfcfa"
      ]
    }
  ]
}
[/block]
# Supported Data Sources

Please refer to [Data Warehouses](data-warehouses.md) and [Integrations](integrations.md)  for the full list.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/9aa2519-3rd-model-creation.png",
        "3rd-model-creation.png",
        887,
        831,
        "#fafbfb"
      ]
    }
  ]
}
[/block]
# How It Works

When creating an Import Model, this is what happens behind the scene:

1. Holistics connects to your third-party source via its API and downloads the requested data.
2. A new empty table is created in a schema of your choice. 
3. Downloaded data is then inserted into the empty table
4. The downloaded data is cleared.
5. A Data Model is created on top of the persisted table. 

# Advanced Settings

Advance Settings section gives you more granular control of your data import:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/8318519-advanced_settings.png",
        "advanced_settings.png",
        1291,
        734,
        "#dedede"
      ]
    }
  ]
}
[/block]
## Destination Settings
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/64ea528-Destination.png",
        "Destination.png",
        849,
        371,
        "#fafbfb"
      ]
    }
  ]
}
[/block]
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
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/af7b252-sync-config.png",
        "sync-config.png",
        845,
        576,
        "#f9f9f9"
      ]
    }
  ]
}
[/block]

### Destination Column Name

Source Column names could be arbitrary if the data source is not a standardized one (for example CSV files, or Google Sheets). By default, Holistics will normalize the source column names (use all lowercase alpha-numeric characters and underscores). However, users should still pay attention to the different naming conventions supported by databases and make changes accordingly. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/1e38da2-Selection_806.png",
        "Selection_806.png",
        956,
        198,
        "#f9f9fa"
      ]
    }
  ]
}
[/block]
### Destination Data Type

To best assist users when importing data, Holistics will:
- Map your data to one of the Generic Data Types first (Whole Number, Decimal, TrueFalse, Date, DataTime, Text) 
- Then select the suitable data type in your destination database.

For example, you want to import data from SQL Server and your destination Data Warehouse is Google BigQuery. The source table in SQL Server has columns in `BIGINT`, `INT`, `SMALLINT`, `TINYINT`. What will happen in Holistics:

1. The integer columns in SQL Server are mapped to our Whole Number data type
2. Next, the Whole Number data type is mapped to `INT64` type in BigQuery

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/3afe710-Data_Type_Mapping.png",
        "Data Type Mapping.png",
        1980,
        1240,
        "#edf4f0"
      ]
    }
  ]
}
[/block]
Please refer to [the Data Type Mappings section](import-data#section-data-type-mappings.md) for more details.

In most cases, Holistics can interpret the data being loaded in and map your fields to data types supported by the destination database. However, in more complicated cases you can manually map data types by using the **Custom type** selection:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/8651647-Selection_807.png",
        "Selection_807.png",
        952,
        422,
        "#fbfbfb"
      ]
    }
  ]
}
[/block]

### Other config
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/9da5dba-nulldelete.png",
        "null&delete.png",
        829,
        206,
        "#f9f5f5"
      ]
    }
  ]
}
[/block]
**Nullable** 
If this is checked, the column is allowed to have NULL. If unchecked, the loading operation will fail if there is a row in the column with no value. This particularly is useful when you want to validate your data logic.

By default, all the columns in Sync Configuration will be Nullable

**Delete Column**
If you want to exclude any columns from being loaded to the Destination, you can remove them here.
Currently, this option is not available for no-SQL Data Sources (Spreadsheet, CSV, MongoDB,...)


## Data Type Mappings

### Source Data Types and corresponding Generic Data Types
[block:parameters]
{
  "data": {
    "h-0": "Source",
    "h-1": "Whole Number",
    "h-2": "Decimal",
    "h-3": "TrueFalse",
    "h-4": "Date",
    "h-5": "DateTime",
    "h-6": "Text",
    "0-0": "**Postgres** ",
    "1-0": "**BigQuery** ",
    "2-0": "**MySQL** ",
    "3-0": "**SQLServer** ",
    "4-0": "**Google, CSV** ",
    "5-0": "**Oracledb** ",
    "6-0": "**Pipedrive** ",
    "7-0": "**Zendesk** ",
    "8-0": "**Google Analytics** ",
    "9-0": "**Mongodb** ",
    "0-1": "smallint.*, int.*, serial.*, smallserial.*",
    "1-1": "integer",
    "2-1": "tinyint.*, smallint.*, mediumint.*, int.*",
    "3-1": "tinyint, int, integer, smallint",
    "4-1": "n/a",
    "5-1": "number.*",
    "6-1": "int.*",
    "7-1": "int.*",
    "8-1": "integer.*",
    "9-1": "numeric",
    "0-2": "double.*, real.*, decimal.*, numeric.*",
    "1-2": "numeric.*, float.*",
    "2-2": "decimal.*, float.*, double.*",
    "3-2": "decimal.*, dec.*, double precision, float.*, real, numeric.*",
    "5-2": "float.*",
    "8-2": "float.*, percent.*",
    "0-3": "boolean",
    "1-3": "bool",
    "3-3": "bit",
    "0-4": "date",
    "1-4": "date",
    "2-4": "date",
    "3-4": "date",
    "5-4": "date",
    "9-4": "date",
    "0-5": "timestamp.*",
    "1-5": "datetime, timestamp",
    "2-5": "timestamp, datetime",
    "3-5": "datetime, datetime2, datetimeoffset, smalldatetime",
    "5-5": "timestamp.*",
    "6-5": "timestamp.*",
    "7-5": "timestamp.*",
    "0-6": "varchar.*, char.*, enum.*, text.*, binary.*, bigint.*, bigserial.*",
    "1-6": "string, bytes, int64",
    "2-6": "varchar.*, char.*, text.*, longtext.*, enum.*, binary.*, blob.*, varbinary.*, bigint.*",
    "3-6": "text, nchar.*, varchar.*, nvarchar.*, ntext, xml, uniqueidentifier, char.*, character.*, bigint",
    "4-6": "always text",
    "5-6": "varchar.*, nvarchar.*, varchar2.*, char.*, nchar.*, nvarchar2.*, long.*, blob.*, raw.*, long raw.*",
    "6-6": "json.*",
    "7-6": "array.*, object.*, bigint.*",
    "8-6": "time.*, string.*, currency.*",
    "9-6": "varchar, jsonb",
    "4-2": "n/a",
    "6-2": "n/a",
    "7-2": "n/a",
    "9-2": "n/a",
    "2-3": "n/a",
    "4-3": "n/a",
    "5-3": "n/a",
    "6-3": "n/a",
    "7-3": "n/a",
    "8-3": "n/a",
    "9-3": "n/a",
    "4-4": "n/a",
    "6-4": "n/a",
    "7-4": "n/a",
    "8-4": "n/a",
    "8-5": "n/a",
    "9-5": "n/a",
    "4-5": "n/a"
  },
  "cols": 7,
  "rows": 10
}
[/block]
### Generic Data Types and corresponding data types in Destination
[block:parameters]
{
  "data": {
    "h-0": "Destination",
    "h-1": "Whole Number",
    "h-2": "Decimal",
    "h-3": "TrueFalse",
    "h-4": "Date",
    "h-5": "DateTime",
    "h-6": "Text",
    "0-0": "**Postgres** ",
    "1-0": "**BigQuery** ",
    "2-0": "**MySQL** ",
    "3-0": "**Oracledb** ",
    "4-0": "**SQLServer** ",
    "0-1": "integer",
    "1-1": "int64",
    "2-1": "integer",
    "3-1": "number",
    "4-1": "int",
    "0-2": "double precision",
    "1-2": "float64",
    "2-2": "double precision",
    "3-2": "number",
    "4-2": "real",
    "0-3": "boolean",
    "1-3": "bool",
    "2-3": "tinyint(1)",
    "3-3": "number(1, 0)",
    "4-3": "bit",
    "0-4": "date",
    "1-4": "date",
    "2-4": "date",
    "3-4": "date",
    "4-4": "date",
    "0-5": "timestamp without timezone",
    "1-5": "timestamp",
    "2-5": "datetime",
    "3-5": "date",
    "4-5": "datetime2",
    "0-6": "text",
    "1-6": "string",
    "2-6": "text",
    "3-6": "nvarchar2(1000)",
    "4-6": "ntext"
  },
  "cols": 7,
  "rows": 5
}
[/block]

[block:callout]
{
  "type": "warning",
  "title": "Notes:",
  "body": "- The suggested data type is based on a sample of your data, so in some cases, it could fail if there are unexpected values in your data (for example, in a Google Sheet the first few rows can have numeric values but in a later row a string value can be mixed in.)\n- If the data type cannot be interpreted, it will be mapped to Text type."
}
[/block]
