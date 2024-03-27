---
title: "Reporting with MongoDB"
---

:::warning Deprecation
From May 2022, the support for importing data from MongoDB has ended. Please check out the announcement and suggested solution [here](https://docs.holistics.io/faqs/el-deprecation).
:::

:::info Related Resources
[A Complete Guide to Build Reporting Analytics on MongoDB using Holistics](https://www.holistics.io/blog/build-reporting-analytics-mongodb-using-holistics-for-free/)
:::

This document shows how you can set up reporting when you're using MongoDB as your primary data source.

## High-level Approach

Our bias is that MongoDB are not well-designed for analytics purpose, we recommend you to set up a SQL data warehouse, and use an ELT tool to load data into the warehouse.

<img alt="" title="" src="https://cdn.holistics.io/landing/features/mongodb-etl-dw.png" width="1018" height="327" />

The general steps are as follows:

1. Setting up a SQL database as data warehouse
2. Load data from MongoDB into SQL data warehouse (EL)
3. Transform data to unnest nested fields and nested arrays
4. Perform reporting operations off the SQL database

## Step-by-step Guide


### 1. Setting up SQL data warehouse

If you don't already have a SQL data warehouse, you will need to set up one. Refer to [this page](/docs/connect/dont-have-sql-database.md) for guides on how to set up SQL databases as data warehouse.

After spinning up SQL data warehouse, please connect them to Holistics.

<img alt="" title="" src="https://www.holistics.io/blog/content/images/2020/03/1_connect_postgres.gif" width="1364" height="852" />


### 2. Load data from MongoDB into your SQL data warehouse

Holistics has a **built-in EL(T) functionality to pull data from MongoDB to SQL database**. After that, users can easily query and create dashboards/reports easily using SQL.

Use the Import Models functionality to load individual MongoDB collections into data warehouse tables. It will automatically create the tables in your SQL datawarehouse, and pull the MongoDB data into it.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/mongodb/mongodb-import.gif" width="1404" height="852" />


### 3. Transform nested fields and nested arrays

MongoDB deal with a lot of nested fields/arrays. Please refer to the section below on how to work with nested fields/arrays in MongoDB.

[Handling nested/JSON data in Holistics](/guides/handle-nested-json.md)

### 4. Build reports and visualizations

Now that you have loaded MongoDB data into SQL database, you can use Holistics Reporting to aggregate and visualize the data.

<img alt="" title="" src="https://www.holistics.io/blog/content/images/2020/03/10_explore_chart.gif" width="1364" height="852" />

And put them together into a dashboard.

<img alt="" title="" src="https://www.holistics.io/blog/content/images/2020/03/11_create_dashboard-1.gif" width="1364" height="852" />


 
<!-- The **Mongo Data Model** lets you load data from your MongoDB to your relational databases.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/3642643-mongo_integration.png" width="795" height="628" />

While MongoDB is useful in production, using it for **complex analytical purposes is a challenge** (For example, JOIN operation using $lookup is a disaster and the limitation of BSON is 16 MB). 


## Model your MongoDB data

:::warning Requirement
Please note that you need a SQL database to load your MongoDB data into. If you don't have any, please check out our guide [here](/docs/connect/connect.md#how-can-i-spin-up-a-sql-data-warehouse-quickly).
:::

### 1. Go to Data Modeling page
At this step, you must already have a modeling-support source. Select the source that you want to load your MongoDB into.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/7fbefb3-choose-dw.png" width="928" height="616" />

### 2. Create Data Model from Data Import
Click on Create, choose Data Import and select **MongoDB**.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/b2f289e-createDMFromDI.png" width="1362" height="765" />

### 3. Connect to MongoDB
By default, your first MongoDB integration in the list will be selected. If you want to choose another, simply click on the Dropdown to **select another one** or **connect to new data source** 

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/c2928dd-mongo_connect.png" width="590" height="822" />

### 4. Advanced Settings
From [Advanced Settings](/docs/import-models.md) you can modify the destination table from Destination Settings, and control how column types will be cast from Sync Configuration. Please visit the dedicated page for more details. -->

<!-- ## Working with nested fields & nested arrays


### Working with nested fields

* Using dot notation at Import level
* Creating custom field at Modeling layer

#### Custom Dimension

You can load them into your Data Warehouse as text/string first, and then create [custom dimention](/docs/model-fields.md#custom-dimensions) to extract the column. Depending on your Data Warehouse, the extraction syntax might be slightly different. 
If you are using PostgreSQL as your Data Warehouse, in order to extract only the value of `status` key, the syntax in your custom dimension is 
`{{ #THIS.your_column }}::jsonb -> 0 ->> 'status'`


### Working with nested arrays

* Creating derived model to denormalized nested array -->

<!-- ### 5. Get value for column where values are arrays of key-value pairs like below: -->

<!-- ### 6. Due to the NoSQL nature of MongoDB, here are a few things to take note.
* For nested object, you can use MongoDB dot notation to navigate to the wanted value.
* When specifying where_clause, you need to specify a JSON object similar to find() method of MongoDB.

For more detailed information on incremental loads for MongoDB, please have a look at our supporting documentation on [Incremental Imports for loading data from MongoDB](https://docs.holistics.io/v2.0/docs/imports-incremental) -->
