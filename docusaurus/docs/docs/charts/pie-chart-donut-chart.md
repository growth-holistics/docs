---
title: "Pie Chart & Donut Chart"
description: "This documentation contains information on what a pie chart/ donut chart is, when to use pie chart/ donut chart visualization, how to create a pie chart/ donut chart in Holistics"
---
The Pie Chart presents your data as a circle divided into sectors that represent the proportions of the whole.

## When to use a Pie Chart?

Pie Chart fits into use cases where you want to attract end-users to a **large difference** between a few sectors, help users to have a feel of the data distribution, and encourage them to do further exploration.

The Pie Chart is, however, unsuitable in the cases:

- When you want to have an accurate comparison of values between categories, especially when the differences are small.
- When there are too many categories.

For such use cases, [Bar Chart](bar-chart.md) and [Column Chart](column-chart.md) are recommended. For a detailed explanation, please refer to [The Dos and Don'ts](#the-dos-and-don-ts)

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/dc7041e-pie_start.png" width="1550" height="848" />

## Creating Pie Chart

To create a Pie Chart, simply drag in the categorical variable in the Legend Field and the measure into the Y-axis field. The size of a sector will correspond to the value of the category that it represents.

## The Dos and Don'ts

### Do not use a Pie Chart for accurate comparisons

Using angles to compare values is much less accurate than using heights or lengths. For example, the different contributions of orders from different cities are hard to see with a Pie Chart when the difference is small, even when we display the underlying data:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/d63e972-Selection_482.png" width="1483" height="890" />

Using a Column Chart can give us a clearer picture:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/c3e1774-Selection_483.png" width="1458" height="812" />

### Avoid dimensions with too many categories

When there are too many categories, the slices will be too small and it is hard to estimate their relative values. It is tempting to add data labels in this case, but it will only make your visualization more cluttered:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/ae56b36-Selection_485.png" width="1465" height="813" />

It is best to choose a low-cardinality dimension, or group small values into "Others".

## Styling options

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/cb84746-Selection_480.png" width="1553" height="848" />

- **Legend**
    - Display Label: Show or hide the legend
    - Alignment: Decide where you want to place your legend
- **Donut Chart:** Toggle this on to display your pie chart as a "donut"

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/cd1e7c1-donut_chart.gif" width="1094" height="613" />

- **Other options:**
    - Show data label: Display the raw value that the sectors represent
    - Show Total: Display the total value of the whole pie
    - Show percentage: Display the percentage that the sectors represent instead of the raw value
    - Group small values into "Others": Useful when you have too many categories
