---
title: "Bar Chart"
id: bar-chart
description: "This documentation contains information on what a bar chart is, when to use bar chart visualization, how to create a bar chart in Holistics as well as what to do/ not to do when creating a bar chart"
---
Bar Chart presents your data in rectangular horizontal bars with lengths proportional to their values. In other words, it is similar to [Column Chart](column-chart.md) and the only difference is their orientation.

## When to use Bar Chart

A Bar Chart is used to compare measures across **discrete categories.** While a Column Chart is great when there are a few categories, a Bar Chart can be used in cases of high cardinality to create a more eye-pleasing visualization.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/9edb239-sorted_bars_2.png" width="955" height="832" />

## Create a Bar Chart

Creating a Bar Chart is similar to creating a Column Chart. However, it is important to sort the bars by their Y-axis values:


<img alt="" title="" src="https://cdn.holistics.io/docs/readme/dfa8a6c-create_bars.png" width="954" height="833" />

## The Dos and Don'ts

### Do not include too many categories

There is still a limit on how many can be displayed at the same time. When there are too many categories, Holistics' visualization engine only displays **some category labels** to ensure they are readable:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/a10e746-too_many_bars.png" width="866" height="827" />

This may cause confusion to your report users, so it is best to use a dimension with lower cardinality or group your categories using a Custom Dimension.
