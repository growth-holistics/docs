---
title: "Connect Database"
description: "Connect your SQL database or data warehouse to Holistics via a direct connection or SSH tunnel, with support for Redshift, BigQuery, Snowflake, and more."
slug: '/docs/connect/'
---

The first thing to do is to connect Holistics to your SQL database (usually data warehouse).

If you don't use a SQL database, please refer to [this page](/docs/connect/dont-have-sql-database.md) for more information.

## Creating Dedicated Database User (Recommended)

It's a standard security practice that [you should create a separate, usually read-only database user for 3rd-party services](create-db-user.md)
After you have set up this dedicated user, you can connect it to Holistics.

## Connection Methods

There are 2 methods to connect SQL database to Holistics:

* **[Direct Connection](connect-direct.md)**: this is the easiest method as it simply requires you to whitelist Holistics IPs.
* **[Reverse SSH Tunnel](connect-tunnel/index.md)**: If your database is behind a firewall/closed network/VPN you don't want to modify any firewall rules, you can consider setting up a reverse SSH tunnel.


## Supported Databases

Holistics currently support the following SQL databases:

- Amazon Athena
- Amazon Redshift
- Clickhouse
- Databricks
- Google BigQuery
- Microsoft SQL Server
- MotherDuck
- MySQL
- PostgreSQL
- Presto
- Snowflake

For a list of features we supported for each database, please refer to the dedicated [Supported Databases doc](/docs/connect/databases-supported).

:::info Regarding non-SQL data sources
We support Google Sheets and CSV/Excel. However, you need to have a SQL database, and use Holistics to load data from these sources into your SQL database.
:::

## FAQs

### I'm concerned about data security.

You can check out our [Data Security](/docs/security-compliance/data-security) policy for more information. But in short:
* We don't store your raw data, we just store metadata/connection to your database.
* We encrypt the database credentials you provided
* The connection between Holistics and your database are secure


### Can I connect to a local SQL database (for testing purpose)?

Since Holistics is a cloud-based application, you will either need a public accessible IP or use a [SSH reverse tunnel](/docs/connect/connect-tunnel/) to connect your localhost to Holistics app.

Or you can consider using something like [ngrok](https://ngrok.com/) for testing purpose.

### I don't have a SQL database, what should I do?

Please refer to our dedicated [I Don't Have a SQL Database](/docs/connect/dont-have-sql-database) doc.
