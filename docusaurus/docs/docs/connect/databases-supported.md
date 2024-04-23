---
title: "Supported Databases (Data Sources)"
description: "View the list of SQL databases that Holistics currently support: PostgreSQL, MySQL, SQL Server, BigQuery, Redshift, Snowflake, Presto, Clickhouse, AWS Athena."
sidebar_label: "Supported Databases"
---

import StickyTable from "react-sticky-table-thead"


## SQL-supported databases

Holistics currently support the following SQL databases/ data sources:

- Amazon Athena
- Amazon Redshift
- Clickhouse
- Databricks
- Google BigQuery
- Microsoft SQL Server
- Azure DB via Microsoft SQL Server
- MySQL
- PostgreSQL (version 9.3 or above recommended)
- Presto
- Snowflake

:::info
Please note that while you can connect to PostgreSQL versions older than 9.3, we cannot guarantee full backward compatibility in those cases.
:::
Since each database has their own unique features, not all functionalities in Holistics are supported across all databases. Below is the matrix table of what we support for each database.

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/v3/connect/supported-database.png" width="1200" height="605" /> -->

<table>
  <StickyTable style={{ width:'120%' }}>
    <thead style={{ background: "#009F6F", color: "white" }}>
      <tr>
        <th colspan="2">Feature</th>
        <th>PostgreSQL</th>
        <th>MSSQL</th>
        <th>MySQL</th>
        <th>Presto</th>
        <th>BigQuery</th>
        <th>Redshift</th>
        <th>Snowflake</th>
        <th>AWS Athena</th>
        <th>Clickhouse</th>
        <th>Databricks</th>
      </tr>	</thead>
      <tbody>
        <tr>
          <td colspan="2"><b>Table Model: Create</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td colspan="2"><b>SQL Model: Create</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td colspan="2"><b>Import Model: Full import mode</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>No</td>
        </tr>
        <tr>
          <td colspan="2"><b>Import Model: Append import mode</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>No</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>No</td>
        </tr>
        <tr>
          <td colspan="2"><b>Import Model: Incremental import mode</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>No</td>
        </tr>
        <tr>
          <td colspan="2"><b>Import Model: Upsert import mode</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>No</td>
        </tr>
        <tr>
          <td colspan="2"><b>Persistence: Full mode</b></td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>No</td>
        </tr>
        <tr>
          <td colspan="2"><b>Persistence: Append mode</b></td>
          <td>No</td>
          <td>No</td>
          <td>No</td>
          <td>No</td>
          <td>No</td>
          <td>No</td>
          <td>No</td>
          <td>No</td>
          <td>No</td>
          <td>No</td>
        </tr>
        <tr>
          <td colspan="2"><b>Persistence: Incremental mode</b></td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>No</td>
        </tr>
        <tr>
          <td colspan="2"><b>Persistence: Upsert mode</b></td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>No</td>
        </tr>
        <tr>
          <td colspan="2"><b>Persistence: Delete persistence</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>No</td>
        </tr>
        <tr>
          <td colspan="2"><b>Modeling: Define Relationship</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td colspan="2"><b>Modeling: Create Custom Dimension</b></td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td colspan="2"><b>Modeling: Create Measure</b></td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td colspan="2"><b>Dataset: Single-model Dataset</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td colspan="2"><b>Dataset: Dynamic models Dataset</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td colspan="2"><b>Create Dataset-based report</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>On the Roadmap</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td colspan="2"><b>Create SQL-based report</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td colspan="2"><b>Use 3.0 filters (all data types)</b></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>
    </tbody>
  </StickyTable>
</table>

## Support for spreadsheets sources

Besides the SQL connectors, Holistics also support a few non-SQL data sources: **CSV/Excel files**, **Google Spreadsheets**.

To work with these sources, please use our [Import Model](/docs/import-models.md) to load them into your SQL database.

## Support for other data sources

For **NoSQL data sources** (MongoDB, CouchDB, etc) and **application data sources** (Salesforce, Hubspot, Facebook Ads), we [recommend](https://www.holistics.io/books/setup-analytics/a-simple-setup-for-people-just-starting-out/) you use a dedicated ETL/EL
tool, load the data into your data warehouse, and use Holistics to visualize them.

