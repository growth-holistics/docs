---
title: "Connect Database"
id: connect-database
---
# Getting started

The first step to use Holistics is to connect the platform to your reporting database/data warehouse. 

To add a new data source, please access the Data Sources management page from the drop-down menu on the top right of the screen:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/bbad603-connect_new_datasource.gif",
        "connect_new_datasource.gif",
        1364,
        768,
        "#f0f0f0"
      ]
    }
  ]
}
[/block]
Click "New Data Source", choose your Database Type and start filling in details of your database connection. For example, this is the screen for PostgreSQL:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/6a8648c-Group_2285.png",
        "Group 2285.png",
        604,
        723,
        "#f6f7f8"
      ]
    }
  ]
}
[/block]
# Supported Databases

Holistics supports most common SQL databases, including:

- MySQL
- PostgreSQL and its flavors
- Oracle
- BigQuery
- Amazon Redshift
- ...

We also support a number of popular third-party data sources for data importing and visualization. Please visit [Supported Databases](supported-databases.md) for the full list.

# Frequently Asked Questions 

## **What if I don't have a dedicated reporting database/data warehouse?**

If that is the case, you can consider:

1. Connect directly to your production database or replica. However, we recommend against doing so because of potential performance issues.
2. Set up a [Google BigQuery data warehouse in under 3 minutes](bigquery-setup.md), and connect it to Holistics. BigQuery stores the first 10 GB and processes 1 TB of queried data per month for free.

## **My database is behind a private network. What should I do?**

If your database is not accessible from a public network (it is either behind a firewall or in a private network), consider the following options:

- [IP White-listing](whitelist-holistics-ip-addresses.md)  and [Allow External Connections](allow-external-connections.md); or
- [Setup Reverse SSH Tunnels](tunnel-setup.md) 

## **What if I want to connect to a local database?**

You may need to expose your database to allow Holistics' server connect via the Internet connection, or using Reverse SSH Tunnel. To do so, please follow the steps in [Setup Reverse SSH Tunnels](tunnel-setup.md).

## **How do I only allow Holistics read-only permission to my database?**

When connecting Holistics to your database, you can reuse a read-only user in your database. However, we recommend creating a new database user to use exclusively for Holistics. Please refer to [Create Holistics DB User](create-holistics-db-user.md) page for detailed instruction on creating users and granting permissions.
