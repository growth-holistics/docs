---
title: "Import CSV & Google Sheets"
description: "Create data models from importing a CSV file or Google Sheets"
---

:::warning Coming Soon
This feature is under development and will be released soon!

If you're interested in an early access, let us know via this **[Beta Request form](https://form.jotform.com/230511857392457/prefill/68763709323636a3f73b9dc4abce)**.
:::

:::info
Upon release, only **Admins** and **Data Analysts** can import CSV and Google Sheets data in the Development workspace. 

In the future, we will work to support this capability for **Viewers** and **Explorers**.
:::

## Introduction

Sometimes you might need to quickly analyze data from CSV files or Google Sheets for temporary reporting needs. It can be an analysis on some customer survey data, or a CRM export.

This process typically includes waiting for data engineers, navigating complex ETL setups, and dealing with access issues. It can be frustrating and result in hours or even days of waiting for what should be a simple, temporary data analysis.

To aid this, Holistics will soon support a seamless way to load spreadsheet data directly into your connected database, and create a data model ready to use.

:::tip Usage note
CSV and Google Sheets import is designed for quickly setting up your ad-hoc analysis. It is NOT intended to replace full-fledged data integration solutions *(see [Data Models](/docs/data-model))*.
:::

## How To Use

- Simply choose a local CSV file or a Google Sheets URL for upload
- From there, configure the data if necessary and import

You will have a new data model ready for exploration within seconds.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-csv-import-early-demo-20250708-789.mp4" />

## How It Works
Under the hood, Holistics will load the data from your CSV files or Google Sheets into a new table in your connected database. Then, Holistics will also create a data model from that table.

## Supported Data Sources

<!-- :::note -->
:::warning Note
Make sure you have granted the **WRITE access** for your Holistics user (or service account) in your database for the import to work.
:::

Holistics currently supports importing data to the following databases:

- PostgreSQL
- Amazon Redshift
- MySQL
- Google BigQuery
- Microsoft SQL Server
- PrestoDB
- Amazon AWS Athena
- Snowflake
- Clickhouse

This feature is not yet available for other databases, such as Databricks or MotherDuck.

## Other Configurations

### Select Destination Schema For Import
You can specify the destination schema for import in this file path `settings > general.aml`.

<img alt="" title="write-schema-global" src="https://cdn.holistics.io/product/modeling-write-schema-global-20251020-825.png"/>

```
 ImportSettings {
   default_schema: 'public' //<--Your destination schema goes here.
 }
```

This configuration is global for all data sources.