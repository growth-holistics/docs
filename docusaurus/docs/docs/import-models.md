---
title: "Import Model"
description: "Data model created when you import when loading data from other sources using Holistics"
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


:::caution
Since Holistics 4.0 [does not support Extract & Load use cases](/docs/product-versions/3.0-vs-4.0.md#notes), Import Model will not be available in Holistics 4.0.
:::

## Definition

In Holistics, Import Model is a data model created when you want to **import data from other data source into SQL database** (EL in ELT).

Under the hood, an Import Model is a data model coupled with an Extract-Load mechanism to help you load data from other data sources (CSV, Google Sheets, etc).

<img alt="Definition of Import model" title="" src="https://cdn.holistics.io/docs/data_import/import-model/definition.png" width="1424" height="1051" />

> **Note:** Holistics's Import Model is designed for you to quickly get started with your reporting needs, and do not intend to replace full-fledged data integration solutions.

## How It Works

When creating an Import Model, this is what happens behind the scenes:

1. Holistics connects to your third-party source via its API and extracts the requested data.
2. The downloaded data is then inserted into a destination table in your data warehouse.
3. When loading data into data warehouse, you can create a new table or append to or overwrite an existing table.
4. That table is then exposed as a data model in the Holistics modeling layer.

<img alt="Import model mechanism" title="" src="https://cdn.holistics.io/docs/data_import/import-model/mechanism.png" width="1534" height="905" />

## Supported Data Sources

Import Model currently supports the following data sources:

- Application: Google Sheets, CSV files
- SQL database: SQL Server, PostgreSQL, MySQL, Google BigQuery, Amazon Redshift.

<img alt="Supported Data Sources" title="" src="https://cdn.holistics.io/docs/data_import/import-model/supported.png" width="760" height="718" />

## Creating Import Model
First, make sure your SQL data warehouse has [write permission](/docs/connect/create-db-user#read-only-or-write-permission), so that Holistics can write the data into the DW.

Then, follow these steps:
1. Go to **Data Modeling** page, click **Create -> Add Import Model**, or click the **(+)** next to the folder that you want to put your Import Model in.
2. Select a data source type. If there is no available data source of that type, you will be prompted to connect a relevant source (visit [Data Sources](connect/#supported-databases) for more details)
3. Select the data you want to import.
4. Change Destination Settings and Sync Configuration to your liking.
5. Click **Create** to finish the process.

:::note Note:
 We do not support loading multiple flat files into one data model, each file will create a new import model
:::

<video src="https://cdn.holistics.io/docs/data_import/import-model/import.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/data_import/import-model/import.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## Advanced Settings

Advance Settings section gives you more granular control of your data import:

<img alt="" title="" src="https://cdn.holistics.io/docs/import-model/import-model.png" width="1467" height="844" />

### Destination Settings

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/64ea528-Destination.png" width="849" height="371" />

#### Table Destination
Here you can specify the schema and the table name to write your data to.

- The Schema Name will default to the Default Schema that you selected when you first connected your data source.
- The Table Name by default will be prefixed with `persisted_` . If a table with the same name already existed in the schema, the new name will be suffixed with a random number to differentiate it. However, you can choose to overwrite the existed table.

For example, your Source `Table name` is **Users** and the `Default Schema` in your Destination is **public**, then your corresponding table in the destination will be **public.persisted_users**.

#### Refresh Schedule

By setting the Refresh Schedule, the persisted table can be automatically updated with new data. The default option is `Daily at 7:00`.

### Import Modes

Currently Holistics support Full, Append and Incremental/Upsert modes. For more details on how these modes work, please refer to our docs on [Storage Settings](/docs/storage-settings.md).

### Sync Configuration

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/af7b252-sync-config.png" width="845" height="576" />


#### Destination Column Name

Source Column names could be arbitrary if the data source is not a standardized one (for example CSV files, or Google Sheets). By default, Holistics will normalize the source column names (use all lowercase alpha-numeric characters and underscores). However, users should still pay attention to the different naming conventions supported by databases and make changes accordingly.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/1e38da2-Selection_806.png" width="956" height="198" />

#### Destination Data Type

To best assist users when importing data, Holistics will:
- Map your data to one of the Generic Data Types first (Whole Number, Decimal, TrueFalse, Date, DataTime, Text)
- Then select the suitable data type in your destination database.

For example, you want to import data from SQL Server and your destination Data Warehouse is Google BigQuery. The source table in SQL Server has columns in `BIGINT`, `INT`, `SMALLINT`, `TINYINT`. What will happen in Holistics:

1. The integer columns in SQL Server are mapped to our Whole Number data type
2. Next, the Whole Number data type is mapped to `INT64` type in BigQuery


<img alt="" title="" src="https://cdn.holistics.io/docs/readme/3afe710-Data_Type_Mapping.png" width="1980" height="1240" />

Please refer to [the Data Type Mappings section](#data-type-mapping) for more details.

In most cases, Holistics can interpret the data being loaded in and map your fields to data types supported by the destination database. However, in more complicated cases you can manually map data types by using the **Custom type** selection:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/8651647-Selection_807.png" width="952" height="422" />

### Other config

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/9da5dba-nulldelete.png" width="829" height="206" />

**Nullable**
If this is checked, the column is allowed to have NULL. If unchecked, the loading operation will fail if there is a row in the column with no value. This particularly is useful when you want to validate your data logic.

By default, all the columns in Sync Configuration will be Nullable

**Delete Column**
If you want to exclude any columns from being loaded to the Destination, you can remove them here.
Currently, this option is not available for no-SQL Data Sources (Spreadsheet, CSV,...)

## Data Type Mapping

### Source Data Types and corresponding Generic Data Types
<table>
  <thead>
    <th>Source</th>
<th>Whole Number</th>
<th>Decimal</th>
<th>TrueFalse</th>
<th>Date</th>
<th>DateTime</th>
<th>Text</th>
  </thead>
  <tbody>
    <tr><td><p><strong>Postgres</strong></p>
</td>
<td><p>smallint.<em>, int.</em>, serial.<em>, smallserial.</em></p>
</td>
<td><p>double.<em>, real.</em>, decimal.<em>, numeric.</em></p>
</td>
<td><p>boolean</p>
</td>
<td><p>date</p>
</td>
<td><p>timestamp.*</p>
</td>
<td><p>varchar.<em>, char.</em>, enum.<em>, text.</em>, binary.<em>, bigint.</em>, bigserial.*</p>
</td></tr>
<tr><td><p><strong>BigQuery</strong></p>
</td>
<td><p>integer</p>
</td>
<td><p>numeric.<em>, float.</em></p>
</td>
<td><p>bool</p>
</td>
<td><p>date</p>
</td>
<td><p>datetime, timestamp</p>
</td>
<td><p>string, bytes, int64</p>
</td></tr>
<tr><td><p><strong>MySQL</strong></p>
</td>
<td><p>tinyint.<em>, smallint.</em>, mediumint.<em>, int.</em></p>
</td>
<td><p>decimal.<em>, float.</em>, double.*</p>
</td>
<td><p>n/a</p>
</td>
<td><p>date</p>
</td>
<td><p>timestamp, datetime</p>
</td>
<td><p>varchar.<em>, char.</em>, text.<em>, longtext.</em>, enum.<em>, binary.</em>, blob.<em>, varbinary.</em>, bigint.*</p>
</td></tr>
<tr><td><p><strong>SQLServer</strong></p>
</td>
<td><p>tinyint, int, integer, smallint</p>
</td>
<td><p>decimal.<em>, dec.</em>, double precision, float.<em>, real, numeric.</em></p>
</td>
<td><p>bit</p>
</td>
<td><p>date</p>
</td>
<td><p>datetime, datetime2, datetimeoffset, smalldatetime</p>
</td>
<td><p>text, nchar.<em>, varchar.</em>, nvarchar.<em>, ntext, xml, uniqueidentifier, char.</em>, character.*, bigint</p>
</td></tr>
<tr><td><p><strong>Google, CSV</strong></p>
</td>
<td><p>n/a</p>
</td>
<td><p>n/a</p>
</td>
<td><p>n/a</p>
</td>
<td><p>n/a</p>
</td>
<td><p>n/a</p>
</td>
<td><p>always text</p>
</td></tr>
<tr><td><p><strong>Oracledb</strong></p>
</td>
<td><p>number.*</p>
</td>
<td><p>float.*</p>
</td>
<td><p>n/a</p>
</td>
<td><p>date</p>
</td>
<td><p>timestamp.*</p>
</td>
<td><p>varchar.<em>, nvarchar.</em>, varchar2.<em>, char.</em>, nchar.<em>, nvarchar2.</em>, long.<em>, blob.</em>, raw.<em>, long raw.</em></p>
</td></tr>
  </tbody>
</table>

### Generic Data Types and corresponding data types in Destination
<table>
  <thead>
    <th>Destination</th>
<th>Whole Number</th>
<th>Decimal</th>
<th>TrueFalse</th>
<th>Date</th>
<th>DateTime</th>
<th>Text</th>
  </thead>
  <tbody>
    <tr><td><p><strong>Postgres</strong></p>
</td>
<td><p>integer</p>
</td>
<td><p>double precision</p>
</td>
<td><p>boolean</p>
</td>
<td><p>date</p>
</td>
<td><p>timestamp without timezone</p>
</td>
<td><p>text</p>
</td></tr>
<tr><td><p><strong>BigQuery</strong></p>
</td>
<td><p>int64</p>
</td>
<td><p>float64</p>
</td>
<td><p>bool</p>
</td>
<td><p>date</p>
</td>
<td><p>timestamp</p>
</td>
<td><p>string</p>
</td></tr>
<tr><td><p><strong>MySQL</strong></p>
</td>
<td><p>integer</p>
</td>
<td><p>double precision</p>
</td>
<td><p>tinyint(1)</p>
</td>
<td><p>date</p>
</td>
<td><p>datetime</p>
</td>
<td><p>text</p>
</td></tr>
<tr><td><p><strong>Oracledb</strong></p>
</td>
<td><p>number</p>
</td>
<td><p>number</p>
</td>
<td><p>number(1, 0)</p>
</td>
<td><p>date</p>
</td>
<td><p>date</p>
</td>
<td><p>nvarchar2(1000)</p>
</td></tr>
<tr><td><p><strong>SQLServer</strong></p>
</td>
<td><p>int</p>
</td>
<td><p>real</p>
</td>
<td><p>bit</p>
</td>
<td><p>date</p>
</td>
<td><p>datetime2</p>
</td>
<td><p>ntext</p>
</td></tr>
  </tbody>
</table>


:::warning Notes:
- The suggested data type is based on a sample of your data, so in some cases, it could fail if there are unexpected values in your data (for example, in a Google Sheet the first few rows can have numeric values but in a later row a string value can be mixed in.)
- If the data type cannot be interpreted, it will be mapped to Text type.
:::

## Editing Import Model
After creating the import model, you can still adjust its settings (destination and sync configuration).

You tend to edit the import model whenever:
- You have set a field's Data Type incorrectly and the import job fails
- You want to change your Destination Settings (Refresh Schedule, Import Mode...)
- ...

In those cases, click on **Edit** in **Import Settings** and the Import Model Editor view will appear.

<img alt="Editing Import model" title="" src="https://cdn.holistics.io/docs/data_import/import-model/import_model.gif" width="1908" height="916" />

## Refresh Source Structure of Import Model
When your sources' structure has some changes (columns are added, deleted or renamed...):

- In the case of  **Google Spreadsheet imports**, we do not automatically update the Source structure for you - you will need to click on the Re-validate button to get the updated structure. Note that this will also revert all of the column names and data types to default.

- In the cases of **Database Table imports** (from PostgreSQL, MySQL, SQL Server, BigQuery), we will automatically update the Source structure for you. If there are new columns in your Source, they will appear in the Sync Configuration's field list but are not enabled. To include them in the sync, you will need to toggle them on.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/data-models/import-models-restore-field.png" width="1031" height="915" />

