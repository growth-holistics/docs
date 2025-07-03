---
title: "Data Model From CSV & Google Sheets Import"
description: "Data model created when you import data from a CSV file or Google Sheets"
---

:::warning Coming Soon
This feature is under development and will be released soon!
:::

:::info
Upon release, only **Admins** and **Data Analysts** can import CSV and Google Sheets data in the Development workspace. 

We will work to support such a capability for **Viewers** and **Explorers** later.
:::

## Introduction

Imagine needing quick insights from say a customer survey. 

The usual delays with traditional BI often include waiting for data engineers, navigating complex ETL setups, and dealing with access issues — resulting in hours or even days of downtime just for some temporary data.

Holistics will soon support a seamless way to load CSV files or Google Sheets directly into your existing data warehouse. From there, Holistics will create data models against these warehouse tables.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-csv-import-early-demo-20250703-788.mp4" />


> **Note:** CSV and Google Sheets import is designed for you to quickly get started with your reporting needs, and do not intend to replace full-fledged data integration solutions.

## How It Works

- Simply drag and drop your CSV file, and you’ll have a new data model ready for exploration within seconds.
- Under the hood, your CSV files or Google Sheets are loaded directly into your existing data warehouse through Holistics.
- Admins can designate which database schema for your files to be imported from Holistics, too.

## Supported Data Sources

Holistics currently supports the following data warehouses as CSV and Google Sheets import destination:

- PostgreSQL
- Amazon Redshift
- MySQL
- Google BigQuery
- Microsoft SQL Server
- PrestoDB
- Amazone AWS Athena
- Snowflake
- Clickhouse

This feature is not yet available for other data warehouses, such as Databricks or MotherDuck.