---
title: "Creating a quick exploration"
---

## Start exploring by dragging fields

You can start exploring and building charts/ reports by adding fields from the Data pane to the **Visualization Settings** panel, and click **Get Result**. As you build a chart, you can add as many fields as necessary, and then move those fields around as you explore your data.

Behind the scene, Holistics will use the metadata from the models and fields to construct a query to be run against your database.

![](https://cdn.holistics.io/docs/v3/datasets/add-fields.gif)

You can also add a new field by clicking on the **+ Add field** area and select the field from the dropdown list. From here you can also add new Business Calculations.

## Limiting data
Sometimes, to speed up the process of exploring data, you only want to see a subset of your complete results from your query. You can do this in Holistics by using our **Row Limit** feature: 

![](https://cdn.holistics.io/docs/row_limit.png)

Without a set row limit, Holistics supports up to 1,000,000 rows for Data Exploration / Report Creation and 100,000 rows for Data Modeling Preview. When you set a row limit, Holistics will only display up to the number of rows you have set, and let you know about your incomplete results. 

:::caution
- The Row Limit is directly applied on your query. 
- Our sort order is important in these situations: Holistics will first applies the limit, and then applies the sort.
::: 