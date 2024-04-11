---
title: "Explore With Dataset"
description: "Explore datasets with ease in Holistics. This documentation outlines user-friendly features for data exploration"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dataset](datasets)
:::


## Introduction

In Holistics, exploring data from a dataset is the starting point toward building a dashboard. Using datasets prepared by data analysts, business users can slice and dice your data with a drag-and-drop interface, as well as combining different data models to answer complex questions.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/319316e-ExploreEverywhere_Explorer.gif" width="1364" height="768" />

Behind the scene, Holistics generates queries from user's interactions, and then runs thenm against the database. When the result set is returned from the database, Holistics combines it with the visualization settings to render the result to your browser.

<img alt="" title="" src="https://cdn.holistics.io/docs/explore_data/how_exploration_works_edit.jpg" width="878" height="411" />

In the following sections, we will walk through some basic concepts to get started with data exploration.


## Field Types: Dimensions, Measures
The basic structure for every report consists of dimension and measure fields. Holistics offers two types of fields for data exploration and chart creation:

- **Dimensions** are non-aggregated data fields displayed in black. Dimensions can be of any data type.
- **Measures** are aggregated data fields (counting, summing, averaging, etc.). Measures always return a numerical result and are displayed in blue along with a sigma icon.

<img src="https://cdn.holistics.io/docs/fields-calculation/field-types.png" width="600" height="600"></img>

Additionally, you can also Add Business Calculation to create custom fields from the available dimensions and measures.

For more information,, please refer to the [Business Calculation](/docs/business-calculation) page.

<img src="https://cdn.holistics.io/docs/fields-calculation/business-cal.png" width="600" height="600"></img>

## Customizing Tooltips

By default, when you hover over a point on a chart, it shows you the value and category of that point. However, you can also add extra fields to the tooltip to provide users with more context and details as they view the visualization.

### How to set up

To customize the chart tooltip, simply drag a field into the **Tooltip** area or create a new field there. Once a field is added to the tooltip, hovering over a data point on the visualization will show the values for those fields.

All fields added to the **Tooltip** area will be treated as "measures". You can further customize a tooltip by changing the aggregation function as needed.

<figure class='video-container'>
  <video src="https://holistics-cdn.s3.amazonaws.com/docs/customizable_tooltip.mp4" autoplay="autoplay" muted loop controls width="1920" height="1080"></video>
</figure>

### Supported Visualizations

Tooltip section is only available for following charts:

- Line, Column, Bar, and Area Chart
- Filled Map, Point Map
- Pie, Funnel, and Pyramid Chart *(coming soon)*

## Filtering & Limiting Data
### Filtering Data
To filter your data while exploring, drag a field into the **Conditions** area, select a comparison operator, and specify the value to apply.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/apply-condition.png" width="1318" height="927" />

Different field types will have different sets of operators, for example, conditions using a Date field will have operators that are specific for date comparison:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operators.png" width="275" height="440" />

For more on basic filtering operations in Holistics, visit the [Filters](/docs/filters/index.md) documentation page

You can also check out the following for more advanced filter features:
- [Top/Bottom N filter](/docs/top-bottom-n-filter.md)
- [How to filter on an aggregation](/guides/filter-by-measure.md)
- [Filter with Condition Group](/docs/filter-with-condition-group)


### Limiting data

Sometimes, to speed up the process of exploring data, you only want to see a subset of your complete results from your query. You can do this in Holistics by using our **Row Limit** feature:

<img alt="" title="" src="https://cdn.holistics.io/docs/row_limit.png" width="2081" height="1255" />

Without a set row limit, Holistics supports up to 1,000,000 rows for Data Exploration / Report Creation and 100,000 rows for Data Modeling Preview. When you apply a row limit, Holistics displays the specified number of rows, notifying you of incomplete results.

:::caution
- The Row Limit is directly applied on your query.
- Our sort order is important in these situations: Holistics will first applies the limit, and then applies the sort. For more detail, please refer [Sorting data](data-sort) page.
:::


## Show Items with No Data

By default, Holistics will not present items with no data when exploring the dataset.

For example, you have 2 models users and orders, the relationship between them is 1 to many. If you want to understand how many orders each user has, you will add in 2 fields: users.name and count(orders.id). However, we will exclude users that have not made any purchases.

The Show rows with no data feature let you include data rows and columns that don't contain measure data (blank measure values).
<img alt="Show Items With No Data" title="" src="https://cdn.holistics.io/docs/dataset/show-items-with-no-data.png" width="702" height="587" />

### How to set up?

In order to include items with no data, you can toggle on the option `Show rows with no data`
 under `STYLE` > `Others` in our Visualization Settings. Please refer to the video below:

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/dataset/show-row-with-no-data.mp4" autoplay="autoplay" muted loop controls width="1920" height="1080"></video>
</figure>

<!--<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/datasets/demo-include-empty-row.mp4" autoplay="autoplay" muted loop controls width="1280" height="720"></video>
</figure> -->


:::tip TIP
You might also want to check out how to show rows with no data when applying filter. Please refer to this [documentation](/docs/filters/show-row-no-data-applying-filter.md).
:::