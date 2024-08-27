---
title: "Data Exploration Options"
description: "Explore data with ease in Holistics."
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dataset](datasets)
:::


## Introduction

In Holistics, the two main ways to do ad hoc data exploration are via Datasets and by SQL.

## Explore with Dataset

Exploring data from a dataset is the starting point toward building a dashboard. Using datasets, users can slice and dice your data with a familiar drag-and-drop interface.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/319316e-ExploreEverywhere_Explorer.gif" width="1364" height="768" />

Behind the scenes, Holistics generates queries from user's interactions, and then runs them against the database. When the result set is returned from the database, Holistics combines it with the visualization settings to render the result to your browser.

<img alt="" title="" src="https://cdn.holistics.io/docs/explore_data/how_exploration_works_edit.jpg" width="878" height="411" />

In the following sections, we will walk through some basic concepts to get started with data exploration.


### Dimensions & Measures

When opening a dataset, user is presented with a list of fields:

- **Dimensions** are non-aggregated data fields displayed in black. Dimensions can be of any data type.
- **Measures** are aggregated data fields (counting, summing, averaging, etc.). Measures always return a numerical result and are displayed in blue along with a sigma icon.

<img src="https://cdn.holistics.io/docs/fields-calculation/field-types.png" width="600" height="600"></img>

### Filtering Data
To filter your data while exploring, drag a field into the **Conditions** area, select a comparison operator, and specify the value to apply.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/apply-condition.png" width="1318" height="927" />

Different field types will have different sets of operators, for example, conditions using a Date field will have operators that are specific for date comparison:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operators.png" width="275" height="440" />

For more on basic filtering operations in Holistics, visit the [Filters](/docs/filters/index.md) documentation page

You can also check out the following for more advanced filter features:
- [Top/Bottom N filter](/docs/top-bottom-n-filter)
- [How to filter on an aggregation](/guides/filter-by-measure)
- [Filter with Condition Group](/docs/filter-with-condition-group)


### Limiting data

Sometimes, to speed up the process of exploring data, you only want to see a subset of your complete results from your query. You can do this in Holistics by using our **Row Limit** feature:

<img alt="" title="" src="https://cdn.holistics.io/docs/row_limit.png" width="2081" height="1255" />

Without a set row limit, Holistics supports up to 1,000,000 rows for Data Exploration / Report Creation and 100,000 rows for Data Modeling Preview. When you apply a row limit, Holistics displays the specified number of rows, notifying you of incomplete results.

:::caution
- The Row Limit is directly applied on your query.
- Our sort order is important in these situations: Holistics will first applies the limit, and then applies the sort. For more detail, please refer to the [Sorting data](/docs/charts/data-sort) page.
:::


### Show Items with No Data

When exploring two models with relationships, it is possible that a value in one model may not exist in another model. 

For example, not all customers will have at least one order, so some `users` will not have associated records in the `orders` table. By default, Holistics **will not display these records**:

<img alt="Show Items With No Data" title="" src="https://cdn.holistics.io/docs/dataset/show-items-with-no-data.png" width="702" height="587" />


To include items with no data, you can toggle on the option `Show rows with no data` under `STYLE` > `Others` in our Visualization Settings. Please refer to the video below:

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/dataset/show-row-with-no-data.mp4" autoplay="autoplay" muted loop controls width="1920" height="1080"></video>
</figure>

<!--<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/datasets/demo-include-empty-row.mp4" autoplay="autoplay" muted loop controls width="1280" height="720"></video>
</figure> -->


:::tip 
You might also want to check out how to [show rows with no data when applying filter](/docs/filters/show-row-no-data-applying-filter).
:::


## Explore with SQL 

Beside the [Dataset](/docs/datasets), Holistics also has the **SQL Editor** as another way to explore your data. This tool is suitable for running simple SQL queries to do ad-hoc analysis, to understand the shape of your data, or to prototype a data model setup. 

Similar to the Dataset UI, it also has the visualization panel in case you want to visualize your query results:

<figure class='video-container'>

<video src="https://cdn.holistics.io/docs/v3/sql-editor.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Your browser doesn't support embedded video. 
  <a href="https://cdn.holistics.io/docs/v3/sql-editor.mp4">Download Video File</a>.
</video>

</figure>

The editor can be accessed from the top Navigation Bar:

<img alt="" title="" src="https://cdn.holistics.io/docs/updated-sql-editor1.png" width="2594" height="814" />


### Running non-select SQL queries

By default, Holistics only allows SELECT statements to run against your database. However, you can still run non-SELECT statements (like INSERT, UPDATE, DROP, CREATE, GRANT...) in the SQL Editor by toggling on **Non-select query** option:

<img alt="" title="" src="https://cdn.holistics.io/docs/updated-sql-editor.png" width="1856" height="606" />

If this is not toggled on, the non-SELECT query will be invalidated by Holistics.

This functionality is available to all account types that has access to Query Editor (i.e Admin & Analyst).

:::caution
Non-select statements may affect your database directly and cause irreversible changes. Please take great care when using this functionality.
:::
