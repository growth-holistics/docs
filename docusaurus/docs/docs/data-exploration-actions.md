---
title: "Dataset Exploration actions"
id: data-exploration-actions
---

You can explore your Dataset in many ways with Holistics. In this documentation, we will introduce some basic actions you can take with our Dataset Exploration tool. 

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