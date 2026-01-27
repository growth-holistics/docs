---
title: "Visualizations"
description: "Discover the comprehensive documentation on visualizations in Holistics. Simplify the process of creating effective visualizations for better data analysis"
slug: /docs/visualizations
---

Visualization is the representation of your raw data in graphical form. Please visit the following pages to find out more about our supported visualizations in Holistics.

## Types of Visualizations

### Tables
- [Data Table](/docs/charts/table)
- [Pivot Table](/docs/charts/pivot-table)
- [Cohort Retention](/docs/charts/cohort-retention)
- [Conversion Funnel](/docs/charts/conversion-funnel)
- [Metric Sheets](/docs/charts/metric-sheets)

### Single Value, KPI, and Metrics
- [KPI Metric](/docs/charts/metric-kpi)
- [Gauge Chart](/docs/charts/gauge-chart)

### Line, Bar, and other charts
- [Line Chart](/docs/charts/line-chart)
- [Area Chart](/docs/charts/area-chart)
- [Bar Chart](/docs/charts/bar-chart)
- [Column Chart](/docs/charts/column-chart)
- [Combination Chart](/docs/charts/combination-chart)
- [Pie Chart & Donut Chart](/docs/charts/pie-chart-donut-chart)
- [Scatter Chart](/docs/charts/scatter-chart)
- [Bubble Chart](/docs/charts/bubble-chart)
- [Pyramid Chart & Funnel Chart](/docs/charts/pyramid-chart-funnel-chart)
- [Radar Chart](/docs/charts/radar-chart)
- [Word Cloud](/docs/charts/word-cloud)

### Maps
- [Geo Map](/docs/charts/map)
  - [Point Map](/guides/map/create-point-map)
  - [Heatmap](/docs/charts/geo-heatmap)
  - [Filled Map](/guides/map/create-filled-map)

### Dynamic Content Blocks
- [Dynamic Content Blocks](/docs/charts/dynamic-content-block): Build custom, data-driven content using HTML/Markdown templates
  - [Getting Started](/docs/charts/dynamic-content-blocks/getting-started)
  - [Syntax Reference](/docs/charts/dynamic-content-blocks/syntax-reference)
  - [Template Gallery](/docs/charts/dynamic-content-blocks/gallery)

### Custom Charts
- [Custom Charts](/docs/charts/custom-charts)
  - [Box Plot](/docs/charts/custom-charts/library/box-plot)
  - [Candlestick Chart](/docs/charts/custom-charts/library/candlestick-chart)
  - [Histogram](/docs/charts/custom-charts/library/histogram)
  - [Waterfall Chart](/docs/charts/custom-charts/library/waterfall-chart)
  - [See more...](/docs/charts/custom-charts/library/intro)


<!--
## Visualization Settings

### Visualization select panel

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/5977d63-vizselect.png" width="272" height="208" />

This is where you choose your visualization (chart) type. Each type has unique requirements for the underlying data, as well as unique settings and styling options.

Please visit the individual docs of each visualization type for more details on their settings.

### Settings tab

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/e1f5a56-settings.png" width="272" height="484" />

Settings tab is where you select the basic settings to build up your visualization:

- **Fields:** The fields required will vary between different char types. For example, in Bar Chart, X and Y-Axis are compulsory while Legend is optional, but in Pie Chart you need to choose Legend and Y-Axis is compulsory).
- **Conditions:** This is where you apply filter condition on the **result set.** Available operators will depend on the data type of the column. For example, `greater than` and `equal to` are available for numeric columns, while `contains` and `in` are available for text columns.
- **Sorts:** This option allows you sort your displayed data in along a field that you already dragged in.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/0406bee-sort.png" width="664" height="695" />

### Styles tab

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/1938c56-styles.png" width="262" height="626" />

This is where you control the graphical styling of your charts. The options will vary between different chart types.

### Format tab

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/228b8e5-Selection_517.png" width="760" height="689" />

This is where you choose the display format for your data. This tab is the same for all chart types.
The visualization editor will default to the variable character (varchar) type if it is unable to detect your column's data type. -->

## Operations with Visualizations

By default, Holistics displays your report data in a table. While this gives you a full view of your query result, sometimes interesting patterns only show themselves when you give them shapes and colors.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/8ef9e45-viz.png" width="1510" height="752" />


### Enforce a custom order for your Visualization's legends


<img src="https://cdn.holistics.io/docs/community-post/legend.png" width="550" height="550"   style={{ display: 'block', margin: "0 auto" }} />

<br/>

By default, Holistics would sort the legends in your Visualizations alphabetically. Consider [this workaround](https://community.holistics.io/t/customize-your-sort-order-of-a-text-column-in-the-table/659) from the Holistics Community to override this behavior.

## FAQs

### Error: Too many columns, not showing all data
This error happens when you add a field (which contains **more than 100 values**) to the **Column Field **(of Pivot Table) or **Legend Field** (of other charts) in the Viz Setting.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/05b7812-8baade9-too_many_columns.png" width="1366" height="752" />

Currently, we only support showing a maximum of 100 columns. If the field has more than 100 values, Holistics will **visualize a preview of the first 100 columns**. It is recommended that you use a column with low cardinality in the Column field or Legend field to reduce visual clutter, which will improve the readability of your chart.
