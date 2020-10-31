---
title: "Connect Database"
slug: '/docs/connect/'
---

The first thing to do is to connect Holistics to your SQL database (usually data warehouse). In Holistics we call this Data Source.

## Connection Methods

There are 2 methods to connect SQL database to Holistics:

* **[Direct Connection](connect-direct.md)**: this is the easiest method as it simply requires you to whitelist Holistics IPs.
* **[Reverse SSH Tunnel](connect-tunnel.md)**: If your database is behind a firewall/closed network you don't want to modify any firewall rules, you can consider setting up a reverse SSH tunnel.

**Creating DB User**: Whether you choose direct or tunnel connection method, it's standard security practice that you should create a separate, usually read-only database user to connect to Holistics. [Learn more](create-db-user.md)


## Supported Databases

Holistics currently support the following SQL databases:

- PostgreSQL
- MySQL
- Microsoft SQL Server
- Google BigQuery
- Amazon Redshift
- Snowflake
- Presto
- Clickhouse
- Amazon Athena

## FAQs

### I use NoSQL (MongoDB, etc). What should I do?

Our bias is that MongoDB (and most NoSQL databases in general) are not well-designed for analytics purpose. We [recommend](https://www.holistics.io/books/setup-analytics/a-simple-setup-for-people-just-starting-out/) you to set up a SQL data warehouse, and use an ELT tool to load data into the warehouse.

If you use MongoDB, you can use Holistics to load data from MongoDB into your data warehouse.

### Do I need to build a data warehouse, can I just connect to my production SQL database?

You have 3 options:
1. (Least recommended) Connect directly to your SQL production database. This is quick, but it will have impact on your app performance as your BI load increases.
2. Connect to a replica database if you have any.
3. (Recommended) Spin up a data-warehouse and load your SQL data into it.

### How can I spin up a SQL data warehouse quickly?

Check this guide to learn [how to spin up a free BigQuery data warehouse](/guides/setup-bigquery.md).

### Can I connect to a local SQL database (for testing purpose)?

You can use something like [ngrok](https://ngrok.com/)

