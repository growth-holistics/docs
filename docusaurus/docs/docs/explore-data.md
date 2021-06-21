---
title: "Exploring Data and Building Charts"
id: explore-data
---

## Introduction

In Holistics, exploring data from a [dataset](/docs/datasets.md) is the starting point toward building a dashboard. Using datasets prepared by your analysts, you can slice and dice your data with a drag-and-drop interface, as well as combining different data models to answer complex questions.

![](https://cdn.holistics.io/docs/readme/319316e-ExploreEverywhere_Explorer.gif)

<!-- Explore Data give users the flexibility to dig deeper into the data, ask questions and make adjustments to reports without Analysts' support. -->


<!-- For example, you are a country manager of an e-commerce company. Your analyst has made a pivot table showing the total revenue breakdown by countries through time, but you also want to see revenues by cities.

![](https://cdn.holistics.io/docs/readme/fa74200-coutries.png)

That is a minor change, but depending on a company's workflow, it can take 1 - 2 days for the request to be completed by the analyst.

Now, you can just simply explore and make that change.

![](https://cdn.holistics.io/docs/readme/35f14c5-explore_pivot.gif)

You can even perform aggregations and calculations on your numeric fields, without needing to involve your technical team. Just drag and drop your field into the editor, and click on the field to bring up a dropdown list of the available calculations.

![](https://cdn.holistics.io/docs/readme/50ddb70-explore-aggregations.PNG) -->

## How does data exploration work?

On the surface level, you interact with your data using a familiar drag-and-drop interface. Behind the scene, Holistics uses your interactions and the metadata in the modeling layer to generate queries, and then runs it against your database. When the result set is returned from the database, Holistics combines it with the visualization settings to render the result to your browser. 

![](https://cdn.holistics.io/docs/v3/datasets/how-exploration-works.png)

<!-- ![](https://cdn.holistics.io/docs/v3/datasets/exploration-mechanism.png) -->


## How to start exploring

Data exploration is one of our core focuses in Holistics, so we designed it to seamlessly blend in your analysis workflow. 

### Explore from a dataset

If you want to explore your data from scratch, navigate to the **Datasets** section under Reporting page, and click on the dataset you need. The exploration UI will appear with no field or conditions pre-selected:

![](https://cdn.holistics.io/docs/v3/datasets/explore-from-dataset.png)

### Explore a Dashboard Widget

When you look at a dashboard and found a piece of data worth investigating, you can also explore data directly from a widget. 

Simply right-click then click **Explore**, or click on **More (...) -> Explore**., and the exploration UI will appear with the fields, conditions and visualization settings pre-applied:

![](https://cdn.holistics.io/docs/v3/datasets/explore-from-widget.gif)

<!-- - **From More options menu:** Click on More option > Select Explore. Then, you will see an Exploration view opening.
- **From Charts:** Click on any point of your targeted chart > Select Explore.
- **From expanded widgets:** When you are expanding a report, you are totally able to explore your current report by clicking on the Explore results button.
- **When opening an external report:** When you are opening an external report, on the top of your current report, click Explore results. -->

In general, the exploration UI is great for the less technical-inclined members. If you are well-versed in SQL, probably you would love to write your own queries in our [SQL Editor](/docs/query-editor.md).

## Exploration actions

In this section, we will introduce you to the basic concepts and functions of the Dataset Exploration view.

### Dimensions, Measures, and Business Calculations

In general, you will be interacting with two types of field:
- **Dimensions** are non-aggregated data fields displayed in black. Dimensions can be of any data type.
- **Measures** are displayed in blue with a sigma icon, and they are used to aggregate your data (for example, counting, summing, averaging...). Measures always return a numerical result.

When opening a dataset, a list of dimensions and measures from its component data models will be displayed on the left. 

![](https://cdn.holistics.io/docs/v3/datasets/dimensions-measures.png)

On top of that, you can also use [Business Calculation](/docs/business-calculation.md) to derive new dimensions and measures from the available ones. To learn more about this feature, please refer to the documentation page.

![](https://cdn.holistics.io/docs/v3/datasets/business-calculation.png)

### Adding fields

To query a field, simply drag it into the **Visualization Settings** panel, and click **Get Result**:

Behind the scene, Holistics will use the metadata from the models and fields to construct a query to be run against your database.

![](https://cdn.holistics.io/docs/v3/datasets/add-fields.gif)

You can also add a new field by clicking on the **+ Add field** area and select the field from the dropdown list. From here you can also add new Business Calculations.

### Aggregating data

When exploring a dataset, there are three ways to aggregate your data:

- **Using an aggregate function in the UI:** Simply click on a dimension you already dragged in, and select a function from the list. This is mostly used at the initial exploration stage, when you want to understand the shape of your data.
- **Using a Measure from the model:** This is used when your aggregation logic is more complicated than simple counts or sums. The measure's formula is stored at Data Model layer, so it can be shared across multiple reports. For more details, please refer to the [Custom Fields](/docs/custom-dimensions-measures.md) documentation page.
- **Write a Business Calculations:** With this, you can write custom aggregation logic on top of the current exploration result using [Holistics Expression](holistics-expression.md). However, the logic written here will not be available to other reports.

### Visualizing data & Styling

Sometimes the numbers do not say it all, but a picture may worth a thousand words. Holistics provides you some of the commonly used chart types to visualize your data.

![](https://cdn.holistics.io/docs/v3/datasets/visualizations.png)

In each chart type, there will be further options to customize how you want to present your data. To learn more about charts in Holistics, please refer to the [Visualizations](/docs/visualizations.md) documentation page.

### Filtering data

To filter your data while exploring, drag a field into the **Conditions** area, select the comparison operator and specify the value to be applied. 

![](https://cdn.holistics.io/docs/v3/filters/apply-condition.png)

Different field types will have different sets of operators, for example, conditions using a Date field will have operators that are specific for date comparison:

![](https://cdn.holistics.io/docs/v3/filters/date-operators.png)

To learn more about basic filtering operations in Holistics, please visit the [Filters](/docs/filters/index.md) documentation page.

For more advanced features, you can also check out:
- [Top/Bottom N filter](/docs/top-bottom-n-filter.md)
- [How to filter on an aggregation](/guides/filter-by-measure.md)
<!-- To do: write Filter on aggregation docs -->

### Formatting

The **Format** tab in the Visualization panel is where you further customize how you want to display data. For example, you can choose to display decimal numbers with one or two decimal points, or even display a date field as a string.

![](https://cdn.holistics.io/docs/v3/data-format/data-format.png)

For more details, please refer to the [Formatting Data](/docs/data-format.md) page.

### Limiting data

Sometimes, to speed up the process of exploring data, you only want to see a subset of your complete results from your query. You can do this in Holistics by using our **Row Limit** feature: 

![](https://cdn.holistics.io/docs/row_limit.png)

Without a set row limit, Holistics supports up to 1,000,000 rows for Data Exploration / Report Creation and 100,000 rows for Data Modeling Preview. When you set a row limit, Holistics will only display up to the number of rows you have set, and let you know about your incomplete results. 

:::caution
- The Row Limit is directly applied on your query. 
- Our sort order is important in these situations: Holistics will first applies the limit, and then applies the sort.
::: 

### Saving exploration as a report

When you are done with exploration, you can save the result as a report on a dashboard. Simply click on **Save** on the top right corner, enter the report title and search for a destination dashboard.

<video src="https://cdn.holistics.io/docs/v3/datasets/save-report.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/v3/datasets/save-report.mp4">download it</a>
  and watch it with your favorite video player!
</video>

Note that any filtering condition you were applying while saving the report will be **retained as a widget filter**:

![](https://cdn.holistics.io/docs/v3/datasets/widget-filter.png)

For more details on how to report your data, please refer to the [Creating Dashboards](/docs/dashboards.md) documentation page.

### Sharing your exploration

While exploring a dataset, you may want to share interesting tidbits that you found with others in your organization. There are two ways to do so:

#### Sharing your exploration state

For every change you make when exploring a dataset, Holistics will generate a unique URL, and you can give the link to your colleagues to continue with your exploration, provided that they have permission to the underlying datasets and models:

![](https://cdn.holistics.io/docs/v3/datasets/share-explore.png)


#### Sharing a static snapshot

On the other hand, if you only want to share the result of your exploration, you can export a snapshot of your current visualization and the underlying data:

![](https://cdn.holistics.io/docs/v3/datasets/share-snapshot.png)

For example, exploring both chart and data to an Excel file:

![](https://cdn.holistics.io/docs/v3/datasets/export-chart.png)