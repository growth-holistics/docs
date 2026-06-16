---
title: "Visualizations"
description: "Discover the comprehensive documentation on visualizations in Holistics. Simplify the process of creating effective visualizations for better data analysis"
slug: /docs/visualizations
hide_title: true
---

<Hero
  title="Visualizations"
  subtitle="Turn raw query results into charts, tables, and maps that surface the patterns in your data." />

Visualization is the representation of your raw data in graphical form. Holistics supports a wide range of visualization types, from simple tables to fully custom charts, grouped here by the kind of data they're built for.

## Types of Visualizations

### Tables

Tabular and grid-style visualizations for detailed, row-level data and structured breakdowns.

<CardGrid cols={3}>
  <Card title="Data table" icon="/img/chart-icons/table-color.svg" href="/docs/charts/table">
    The default view: every row of your query result, sortable and formatted.
  </Card>
  <Card title="Pivot table" icon="/img/chart-icons/pivot-color.svg" href="/docs/charts/pivot-table">
    Cross-tabulate values across rows and columns to compare groups.
  </Card>
  <Card title="Cohort retention" icon="/img/chart-icons/retention-heatmap-color.svg" href="/docs/charts/cohort-retention">
    Track how groups of users behave over time after a starting event.
  </Card>
  <Card title="Conversion funnel" icon="/img/chart-icons/conversion-funnel-color.svg" href="/docs/charts/conversion-funnel">
    Visualize drop-off across the steps of a multi-stage process.
  </Card>
  <Card title="Metric sheets" icon="/img/chart-icons/metric-sheet-color.svg" href="/docs/charts/metric-sheets">
    A spreadsheet-style grid for laying out metrics side by side.
  </Card>
</CardGrid>

### Single value, KPI, and metrics

Compact visualizations for highlighting a single number or tracking it against a goal.

<CardGrid cols={3}>
  <Card title="KPI metric" icon="/img/chart-icons/metric-kpi-color.svg" href="/docs/charts/metric-kpi">
    Show one headline number, with optional comparison and trend.
  </Card>
  <Card title="Gauge chart" icon="/img/chart-icons/gauge-color.svg" href="/docs/charts/gauge-chart">
    Plot a value against a range to show progress toward a target.
  </Card>
</CardGrid>

### Line, bar, and other charts

The core chart library for trends, distributions, comparisons, and relationships.

<CardGrid cols={3}>
  <Card title="Line chart" icon="/img/chart-icons/line-color.svg" href="/docs/charts/line-chart">
    Show how values change over a continuous dimension like time.
  </Card>
  <Card title="Area chart" icon="/img/chart-icons/area-color.svg" href="/docs/charts/area-chart">
    A line chart with the area below filled in to emphasize volume.
  </Card>
  <Card title="Bar chart" icon="/img/chart-icons/bar-color.svg" href="/docs/charts/bar-chart">
    Compare values across categories with horizontal bars.
  </Card>
  <Card title="Column chart" icon="/img/chart-icons/column-color.svg" href="/docs/charts/column-chart">
    Compare values across categories with vertical columns.
  </Card>
  <Card title="Combination chart" icon="/img/chart-icons/combination-color.svg" href="/docs/charts/combination-chart">
    Layer bars and lines together to plot two related measures.
  </Card>
  <Card title="Pie & donut chart" icon="/img/chart-icons/pie-color.svg" href="/docs/charts/pie-chart-donut-chart">
    Show how parts make up a whole as proportional slices.
  </Card>
  <Card title="Scatter chart" icon="/img/chart-icons/scatter-color.svg" href="/docs/charts/scatter-chart">
    Plot two measures against each other to spot correlation.
  </Card>
  <Card title="Bubble chart" icon="/img/chart-icons/bubble-color.svg" href="/docs/charts/bubble-chart">
    A scatter chart with a third measure mapped to bubble size.
  </Card>
  <Card title="Pyramid & funnel chart" icon="/img/chart-icons/pyramid-color.svg" href="/docs/charts/pyramid-chart-funnel-chart">
    Show staged or ranked values as tapering segments.
  </Card>
  <Card title="Radar chart" icon="/img/chart-icons/radar-color.svg" href="/docs/charts/radar-chart">
    Compare several measures across categories on a circular axis.
  </Card>
  <Card title="Word cloud" icon="/img/chart-icons/wordcloud-color.svg" href="/docs/charts/word-cloud">
    Size words by frequency to highlight prominent terms.
  </Card>
</CardGrid>

### Maps

Geospatial visualizations for plotting data across locations and regions.

<CardGrid cols={3}>
  <Card title="Geo map" icon="/img/chart-icons/geo-map.svg" href="/docs/charts/map">
    Plot your data on a geographic map. The starting point for all map types.
  </Card>
  <Card title="Point map" icon="/img/chart-icons/point-map-color.svg" href="/guides/map/create-point-map">
    Drop a marker at each location to show individual data points.
  </Card>
  <Card title="Heatmap" icon="/img/chart-icons/heatmap-color.svg" href="/docs/charts/geo-heatmap">
    Shade areas by density to reveal geographic hotspots.
  </Card>
  <Card title="Filled map" icon="/img/chart-icons/filled-map-color.svg" href="/guides/map/create-filled-map">
    Color regions by value for choropleth-style comparisons.
  </Card>
</CardGrid>

### Dynamic content blocks

Build custom, data-driven content using HTML and Markdown templates.

<CardGrid cols={3}>
  <Card title="Dynamic content blocks" href="/docs/charts/dynamic-content-block">
    Render data-driven content with your own HTML or Markdown templates.
  </Card>
  <Card title="Getting started" href="/docs/charts/dynamic-content-blocks/getting-started">
    Set up your first dynamic content block step by step.
  </Card>
  <Card title="Syntax reference" href="/docs/charts/dynamic-content-blocks/syntax-reference">
    The template syntax for binding data into your content.
  </Card>
  <Card title="Template gallery" href="/docs/charts/dynamic-content-blocks/gallery">
    Ready-made templates you can copy and adapt.
  </Card>
</CardGrid>

### Custom charts

When the built-in types don't fit, build your own with the custom chart library.

<CardGrid cols={3}>
  <Card title="Custom charts" href="/docs/charts/custom-charts">
    Define bespoke visualizations using the custom chart framework.
  </Card>
  <Card title="Box plot" href="/docs/charts/custom-charts/library/box-plot">
    Summarize a distribution with quartiles, median, and outliers.
  </Card>
  <Card title="Candlestick chart" href="/docs/charts/custom-charts/library/candlestick-chart">
    Plot open, high, low, and close values over time.
  </Card>
  <Card title="Histogram" href="/docs/charts/custom-charts/library/histogram">
    Group values into bins to see how a measure is distributed.
  </Card>
  <Card title="Waterfall chart" href="/docs/charts/custom-charts/library/waterfall-chart">
    Show how sequential increases and decreases add up to a total.
  </Card>
  <Card title="See the full library" href="/docs/charts/custom-charts/library/" cta="Browse all custom charts">
    More custom chart types ready to drop into your dashboards.
  </Card>
</CardGrid>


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
