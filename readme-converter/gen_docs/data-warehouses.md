---
title: "Data Warehouses"
id: data-warehouses
---
To get started with Holistics, a data warehouse must be connected first to serve as a place to consolidate, store, transform and model your data.
[block:api-header]
{
  "title": "What is a Data Warehouse?"
}
[/block]
Data Warehouse is a central database to store data from different sources for analytical purpose. Modern data warehouses can hold a large amount of data, and are optimized for complex analytical queries.

In Holistics, a Data Warehouse is a [connection](data-connections.md) to your actual data warehouse. As Holistics itself is not a data warehouse and [**does not store your data**](data-security.md) , connection to a data warehouse is the first requirement to do any data importing, transformation, modeling and reporting.

Data from other [integrations](integrations.md) like MongoDB, Google Analytics, CSV files... must be loaded into your data warehouse first to be used.
[block:api-header]
{
  "title": "Supported Data Warehouses"
}
[/block]
List of currently supported data warehouses:

- Amazon Redshift - [Amazon Redshift set-up guide](amazon-rds-setup.md) 
- AWS Athena - [AWS Athena set-up guide](amazon-aws-athena-setup.md)
- BigQuery - [BigQuery set-up guide](bigquery-setup.md) 
- MySQL
- PostgreSQL
- PrestoDB
- SQL Server
- Clickhouse 
- Snowflake 


###Check out these guides if you don't have a Data Warehouse yet
[block:html]
{
  "html": "<div class=\"magic-block-textarea\">\n     <ul>\n  <li>\n    <a href=\"https://www.youtube.com/watch?v=vvFVcaBJdiQ\" target=\"_blank\">Set-up Google Big Query for Data Warehousing</a>\n  </li>\n  <li>\n    <a href=\"https://www.youtube.com/watch?v=jAtZh8RB1lU&feature=youtu.be\" target=\"_blank\">Setup A Free PostgreSQL Database In 10 Seconds using ElephantSQL</a>\n  </li>\n</ul>\n</div>\n<style></style>"
}
[/block]

[block:api-header]
{
  "title": "Connect to your Data Warehouse"
}
[/block]
## When you are getting started with Holistics
You will see this screen when you first using Holistics that prompt you to connect to a Data Warehouse.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/33c9ddb-dw.png",
        "dw.png",
        1366,
        768,
        "#e5e8ea"
      ]
    }
  ]
}
[/block]
## In Data Modeling
You can also connect to another Data Warehouse in Data Modeling page at the Sources Selection dropdown.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/c855813-dw-dm.png",
        "dw-dm.png",
        989,
        645,
        "#ededee"
      ]
    }
  ]
}
[/block]
