---
title: "Explore Data"
description: "Explore data with ease in Holistics."
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dataset](datasets)
:::


## Explore with datasets

Exploring data from a dataset is the starting point toward building a dashboard. Using datasets, users can slice and dice your data with a familiar drag-and-drop interface.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/319316e-ExploreEverywhere_Explorer.gif" width="1364" height="768" />

Behind the scenes, Holistics generates queries from user's interactions, and then runs them against the database. When the result set is returned from the database, Holistics combines it with the visualization settings to render the result to your browser.

<img alt="" title="" src="https://cdn.holistics.io/docs/explore_data/how_exploration_works_edit.jpg" width="878" height="411" />

In the following sections, we will walk through some basic concepts to get started with data exploration.


### How it works

You select data from the Dataset fields Panel and use the Visualization settings Panel to configure your final visualization.


### Dataset fields Panel

When opening a dataset, user is presented with a list of fields:

- **Dimensions** are non-aggregated data fields displayed in black. Dimensions can be of any data type.
- **Measures** are aggregated data fields (counting, summing, averaging, etc.). Measures are displayed in blue along with a sigma icon.

<img src="https://cdn.holistics.io/docs/fields-calculation/field-types.png" width="600" height="600"></img>




### Visualization settings Panel

#### Chart Types and Styles

Choose from a wide range of chart types to best represent your data, including tables, line charts, bar charts, pie charts, and more specialized visualizations.

See the [Visualizations](/docs/visualizations) section for detailed documentation on each chart type.

#### Data Fields

Configure which dataset fields are used in the visualization. The required fields change depending on the selected visualization type. For example, a column chart may need **X** and **Y** axes plus an optional **Breakdown**, while a pie chart uses **Values** and **Labels**, and a pivot table requires **Rows**, **Columns**, and **Values**. The panel will guide you on which slots need to be filled for the current visualization.


#### Format Data

Control how your data values are displayed.
Learn more about [Data Formatting](/docs/data-format).

#### Filtering Data
To filter your data while exploring, drag a field into the **Conditions** area, select a comparison operator, and specify the value to apply.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/apply-condition.png" width="1318" height="927" />

Different field types will have different sets of operators, for example, conditions using a Date field will have operators that are specific for date comparison:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operators.png" width="275" height="440" />

For more on basic filtering operations in Holistics, visit the [Filters](/docs/filters/index.md) documentation page

You can also check out the following for more advanced filter features:
- [Top/Bottom N filter](/docs/top-bottom-n-filter)
<!-- - [How to filter on an aggregation](/guides/filter-by-measure) //This page is deleted-->
- [Filter with Condition Group](/docs/filter-with-condition-group)



#### Limiting data

Sometimes, to speed up the process of exploring data, you only want to see a subset of your complete results from your query. You can do this in Holistics by using our **Row Limit** feature:

<img alt="" title="" src="https://cdn.holistics.io/docs/row_limit.png" width="2081" height="1255" />

Without a set row limit, Holistics supports up to 1,000,000 rows for Data Exploration / Report Creation and 100,000 rows for Data Modeling Preview. When you apply a row limit, Holistics displays the specified number of rows, notifying you of incomplete results.

:::caution
- The Row Limit is directly applied on your query.
- Our sort order is important in these situations: Holistics will first applies the limit, and then applies the sort. For more detail, please refer to the [Sorting data](/docs/charts/data-sort) page.
:::


### Result Panel

This panel displays the final visualization, which is generated from the query sent to the database using the configurations from the Visualization Settings Panel.


### Show Items with No Data

When exploring two models with relationships, it is possible that a value in one model may not exist in another model. 

For example, not all customers will have at least one order, so some `users` will not have associated records in the `orders` table. By default, Holistics **will not display these records**:

<img alt="Show Items With No Data" title="" src="https://cdn.holistics.io/docs/dataset/show-items-with-no-data.png" width="702" height="587" />


To include items with no data, you can toggle on the option `Show rows with no data` under `STYLE` > `Others` in our Visualization Settings. Please refer to the video below:

<VideoPlayer src="https://cdn.holistics.io/docs/dataset/show-row-with-no-data.mp4" />


:::tip
You might also want to check out how to [show rows with no data when applying filter](/docs/filters/show-row-no-data-applying-filter).
:::


## Explore with SQL

For adhoc SQL-based data exploration, you can use SQL editor, see [Using SQL for Data Exploration](/docs/query-editor).
