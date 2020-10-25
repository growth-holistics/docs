---
title: "Visualizations"
id: visualizations
---
Visualization is the representation of your raw data in graphical form.

By default, Holistics displays your report data in a table. While this gives you a full view of your query result, sometimes interesting patterns only show themselves when you give them shapes and colors.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/8ef9e45-viz.png",
        "viz.png",
        1510,
        752,
        "#bedad2"
      ]
    }
  ]
}
[/block]
Please visit the following pages to find out more about our supported visualizations.

- [Table](table.md) 
- [Pivot Table](pivot-table.md) 
- [Metric/KPI](metric-kpi.md) 
- [Line Chart](line-chart.md) 
- [Area Chart](area-chart.md) 
- [Column Chart](column-chart.md) 
- [Bar Chart](bar-chart.md)
- [Combination Chart](combination-chart.md)
- [Pie Chart & Donut Chart](pie-chart-donut-chart.md) 
- [Scatter Chart](scatter-chart.md) 
- [Bubble Chart](bubble-chart.md) 
- [Retention Heatmap](cohort-retention.md) 
- [Geo Map (Beta)](map.md) 
- [Conversion Funnel](conversion-funnel.md) 
- [Radar Chart](radar-chart.md) 
- [Word Cloud](word-cloud.md) 
- [Gauge Chart](gauge-chart.md) 


# Visualization Settings

## Visualization select panel
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/5977d63-vizselect.png",
        "vizselect.png",
        272,
        208,
        "#f6f6f7"
      ]
    }
  ]
}
[/block]
This is where you choose your visualization (chart) type. Each type has unique requirements for the underlying data, as well as unique settings and styling options.

Please visit the individual docs of each visualization type for more details on their settings.

## Settings tab
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/e1f5a56-settings.png",
        "settings.png",
        272,
        484,
        "#f7f7f8"
      ]
    }
  ]
}
[/block]
Settings tab is where you select the basic settings to build up your visualization:

- **Fields:** The fields required will vary between different char types. For example, in Bar Chart, X and Y-Axis are compulsory while Legend is optional, but in Pie Chart you need to choose Legend and Y-Axis is compulsory).
- **Conditions:** This is where you apply filter condition on the **result set.** Available operators will depend on the data type of the column. For example, `greater than` and `equal to` are available for numeric columns, while `contains` and `in` are available for text columns.
- **Sorts:** This option allows you sort your displayed data in along a field that you already dragged in.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/0406bee-sort.png",
        "sort.png",
        664,
        695,
        "#f6f7f7"
      ]
    }
  ]
}
[/block]
## Styles tab
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/1938c56-styles.png",
        "styles.png",
        262,
        626,
        "#f8f9f9"
      ]
    }
  ]
}
[/block]
This is where you control the graphical styling of your charts. The options will vary between different chart types.

## Format tab
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/228b8e5-Selection_517.png",
        "Selection_517.png",
        760,
        689,
        "#f7f7f7"
      ]
    }
  ]
}
[/block]
This is where you choose display format for your data. This tab is the same for all chart types.
The visualization editor will default to variable character (varchar) type if it is unable to detect your column's data type.

# Troubleshooting
## Error: Too many columns, not showing all data
This error happens when you add a field (which contains **more than 100 values**) to the **Column Field **(of Pivot Table) or to **Legend Field** (of other charts) in the Viz Setting. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/05b7812-8baade9-too_many_columns.png",
        "8baade9-too_many_columns.png",
        1366,
        752,
        "#efebe7"
      ]
    }
  ]
}
[/block]
Currently, we only support showing a maximum of 100 columns. If the field has more than 100 values, Holistics will **visualize a preview of the first 100 columns**. It is recommended that you use a column with low cardinality in the Column field or Legend field to reduce visual clutter, which will improve the readability of your chart.
