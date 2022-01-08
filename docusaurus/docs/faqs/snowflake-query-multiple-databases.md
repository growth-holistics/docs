---
title: 'How to query tables from multiple databases in Snowflake?'
---

## Question

I'm using Snowflake with Holistics. Snowflake supports [joining tables from 2 different databases](https://community.snowflake.com/s/question/0D50Z00007AptG4SAJ/is-there-anyway-to-achieve-cross-db-join-in-snowflake) in the same cloud instance. But in Holistics, each data source has to link to just one Snowflake database.

How can I run join queries on tables that sit in different Snowflake databases?

![Untitled](https://cdn.holistics.io/docs/v3/snowflake/multiple-dbs/problem.png)

## Context

Currently when connecting to Snowflake, Holistics requires you to specify one database name. While this works well for a default database, it currently doesn't support selecting multiple databases.

![Untitled](https://cdn.holistics.io/docs/v3/snowflake/multiple-dbs/connect-db.png)

Because of this, when creating data models (table models) in Holistics, you can only choose tables in database A but not database B. All the tables in database B are not visible to the end users.

![Untitled](https://cdn.holistics.io/docs/v3/snowflake/multiple-dbs/add-models.png)

Because of this, you don't know how to pull data from database B for Holistics modeling.

import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";

## Solution

<Tabs>
  <TabItem value="3.0" label="Holistics 3.0" default>

#### Create Query Model that pulls in data from database B

Instead of creating a 'table model' to link to a database table, you can create a [Query Model](/docs/transform-models.md)

```jsx
Model some_table_in_db_b {
  type: 'query'
  data_source_name: 'mysnowflake'

  dimension field1 {
    type: 'number'
  }
  dimension field2 {
    type: 'number'
  }
  ...

  query: @sql
		select * from DB_B.some_table;
  ;;
}
```

In the above model, it queries data from database B `DB_B.some_table` instead of the current database A.

Once created, just treat the model as per a normal table model and create relationships to link them with other models in database A.

  </TabItem>
  <TabItem value="4.0" label="Holistics 4.0">

#### The Proper Solution (In future version)

Once Holistics includes support for multiple databases and with that, the best practices to handle the cross join within databases will be:

- When creating a table model, select databases you want to bring tables from and select the tables you want to bring in as models
- This way you can bring tables from two different databases into a single modeling layer
- These models then can be combined (relationships) or joined together

This way your data team can create well-defined datasets that can be exposed to non-technical users for them to explore

  </TabItem>
</Tabs>
