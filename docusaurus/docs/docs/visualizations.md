---
title: "Visualizations"
description: "Discover the comprehensive documentation on visualizations in Holistics. Simplify the process of creating effective visualizations for better data analysis"
id: visualizations
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documenation:
- [Data Exploration](how-data-exploration-works)
:::

Visualization is the representation of your raw data in graphical form.

By default, Holistics displays your report data in a table. While this gives you a full view of your query result, sometimes interesting patterns only show themselves when you give them shapes and colors.

![](https://cdn.holistics.io/docs/readme/8ef9e45-viz.png)

Please visit the following pages to find out more about our supported visualizations.

- [Table](charts/table.md)
- [Pivot Table](charts/pivot-table.md)
- [KPI Metric](charts/metric-kpi.md)
- [Metric Sheets](charts/metric-sheets.md) 
- [Line Chart](charts/line-chart.md)
- [Area Chart](charts/area-chart.md)
- [Column Chart](charts/column-chart.md)
- [Bar Chart](charts/bar-chart.md)
- [Combination Chart](charts/combination-chart.md)
- [Pie Chart & Donut Chart](charts/pie-chart-donut-chart.md)
- [Scatter Chart](charts/scatter-chart.md)
- [Bubble Chart](charts/bubble-chart.md)
- [Retention Heatmap](charts/cohort-retention.md)
- [Geo Map (Beta)](charts/map.md)
  - [Point Map](../guides/map/create-point-map)
  - [Heatmap](charts/geo-heatmap)
  - [Filled Map](../guides/map/create-filled-map)
- [Conversion Funnel](charts/conversion-funnel.md)
- [Radar Chart](charts/radar-chart.md)
- [Word Cloud](charts/word-cloud.md)
- [Gauge Chart](charts/gauge-chart.md)
- [Pyramid Chart](charts/pyramid-chart-funnel-chart)

<!-- 
## Visualization Settings

### Visualization select panel

![](https://cdn.holistics.io/docs/readme/5977d63-vizselect.png)

This is where you choose your visualization (chart) type. Each type has unique requirements for the underlying data, as well as unique settings and styling options.

Please visit the individual docs of each visualization type for more details on their settings.

### Settings tab

![](https://cdn.holistics.io/docs/readme/e1f5a56-settings.png)

Settings tab is where you select the basic settings to build up your visualization:

- **Fields:** The fields required will vary between different char types. For example, in Bar Chart, X and Y-Axis are compulsory while Legend is optional, but in Pie Chart you need to choose Legend and Y-Axis is compulsory).
- **Conditions:** This is where you apply filter condition on the **result set.** Available operators will depend on the data type of the column. For example, `greater than` and `equal to` are available for numeric columns, while `contains` and `in` are available for text columns.
- **Sorts:** This option allows you sort your displayed data in along a field that you already dragged in.

![](https://cdn.holistics.io/docs/readme/0406bee-sort.png)

### Styles tab

![](https://cdn.holistics.io/docs/readme/1938c56-styles.png)

This is where you control the graphical styling of your charts. The options will vary between different chart types.

### Format tab

![](https://cdn.holistics.io/docs/readme/228b8e5-Selection_517.png)

This is where you choose display format for your data. This tab is the same for all chart types.
The visualization editor will default to variable character (varchar) type if it is unable to detect your column's data type. -->

## Operations with Visualizations

### Enforce a custom order for your Visualization's legends


<img src="https://cdn.holistics.io/docs/community-post/legend.png" width="550" height="550"   style={{ display: 'block', margin: "0 auto" }} />

<br/>

By default, Holistics would sort the legends in your Visualizations alphabetically. Consider [this workaround](https://community.holistics.io/t/customize-your-sort-order-of-a-text-column-in-the-table/659) from the Holistics Community to override this behavior.

## FAQs

### Error: Too many columns, not showing all data
This error happens when you add a field (which contains **more than 100 values**) to the **Column Field **(of Pivot Table) or to **Legend Field** (of other charts) in the Viz Setting.

![](https://cdn.holistics.io/docs/readme/05b7812-8baade9-too_many_columns.png)

Currently, we only support showing a maximum of 100 columns. If the field has more than 100 values, Holistics will **visualize a preview of the first 100 columns**. It is recommended that you use a column with low cardinality in the Column field or Legend field to reduce visual clutter, which will improve the readability of your chart.
