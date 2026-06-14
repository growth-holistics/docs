---
title: 'PostgreSQL: How to add materialized view as a data table?'
description: "Holistics skips PostgreSQL materialized views by default, but you can add one as a data table by creating a query model that selects from it directly."
---

## Question

I have some materialized views I would like to add as data tables. I can add regular views but materialized views don't seem to show up in the data model. Is there a way to add these?

## Answer

Currently, for PostgreSQL, Holistics does list tables and views, but not materialized views.

Behind the scenes, we query the table list from PostgreSQL schema tables which only includes Table & View.

```sql
select * from information_schema.tables
```

Meanwhile, as a workaround, you can create a [query model](/docs/query-models.md), and use a simple SQL to query from your materialized view following these steps

1. Click **Create new Data Model** and select **Data Transform**

<img alt="" title="" src="https://cdn.holistics.io/docs/faqs/step1.png" width="601" height="332" />

2. Then in **Create Query Model** modal, write the query to select data from your materialized view and **Run**

```sql
SELECT * FROM your_materialized_view_name
```

<img alt="" title="" src="https://cdn.holistics.io/docs/faqs/step2.png" width="1137" height="749" />

Finally, save your Data Model. From now on, you can use that Data Model the same way as Data Model from the Table.