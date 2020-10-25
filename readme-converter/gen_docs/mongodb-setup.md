---
title: "MongoDB Setup"
id: mongodb-setup
---
[block:callout]
{
  "type": "info",
  "title": "Related Resources",
  "body": "[A Complete Guide to Build Reporting Analytics on MongoDB using Holistics for Free\n](https://www.holistics.io/blog/build-reporting-analytics-mongodb-using-holistics-for-free/)"
}
[/block]
The **MongoData Model** lets you load data from your MongoDB to your relational databases.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/3642643-mongo_integration.png",
        "mongo_integration.png",
        795,
        628,
        "#fbfdfc"
      ]
    }
  ]
}
[/block]
While MongoDB is useful in production, using it for **complex analytical purposes is a challenge** (For example, JOIN operation using $lookup is a disaster and the limitation of BSON is 16 MB). 

To help our customers make use of both the power of MongoDB and SQL databases, Holistics have a **built-in ETL tool to pull data from MongoDB to a SQL data warehouse**. After that, users can easily query and create dashboards/reports easily using SQL.
[block:api-header]
{
  "title": "Model your MongoDB data"
}
[/block]

[block:callout]
{
  "type": "warning",
  "title": "Requirement",
  "body": "Please note that you need a [Data Warehouse](data-warehouse#section-supported-data-warehouse.md) to load your MongoDB data into. If you don't have any, please check out our guide [here](https://docs.holistics.io/docs/data-warehouses#section-check-out-these-guides-if-you-dont-have-a-data-warehouse-yet)."
}
[/block]
## 1. Go to Data Modeling page
At this step, you must already have a modeling-support source. Select the source that you want to load your MongoDB into.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/7fbefb3-choose-dw.png",
        "choose-dw.png",
        928,
        616,
        "#eceded"
      ]
    }
  ]
}
[/block]
##2. Create Data Model from Data Import
Click on Create, choose Data Import and select **MongoDB**.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/b2f289e-createDMFromDI.png",
        "createDMFromDI.png",
        1362,
        765,
        "#f0f0f1"
      ]
    }
  ]
}
[/block]
##3. Connect to MongoDB
By default, your first MongoDB integration in the list will be selected. If you want to choose another, simply click on the Dropdown to **select another one** or **connect to new data source** 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/c2928dd-mongo_connect.png",
        "mongo_connect.png",
        590,
        822,
        "#f9f9f8"
      ]
    }
  ]
}
[/block]
##4. Advanced Settings
From [Advanced Settings](third-party-models#section-advanced-settings.md) you can modify the destination table from Destination Settings, and control how column types will be cast from Sync Configuration. Please visit the dedicated page for more details.


##5. Get value for column where values are arrays of key-value pairs like below:

If you have a column whose type is an array like this:

```
[
   {
      "id": 1,
      "status": "ACTIVE",
      "currency": "EUR",
   }
]
```
You can load them into your Data Warehouse as text/string first, and then create [custom dimention](model-fields#section-custom-dimensions.md) to extract the column. Depending on your Data Warehouse, the extraction syntax might be slightly different. 
If you are using PostgreSQL as your Data Warehouse, in order to extract only the value of `status` key, the syntax in your custom dimension is 
`{{ #THIS.your_column }}::jsonb -> 0 ->> 'status'`

##6. Due to the NoSQL nature of MongoDB, here are a few things to take note.
* For nested object, you can use MongoDB dot notation to navigate to the wanted value.
* When specifying where_clause, you need to specify a JSON object similar to find() method of MongoDB.

For more detailed information on incremental loads for MongoDB, please have a look at our supporting documentation on [Incremental Imports for loading data from MongoDB](imports-incremental.md)
