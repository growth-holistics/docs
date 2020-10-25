---
title: "Line Chart"
id: line-chart
---
Line Chart displays your data as a series of points ordered along an X-axis and connected by straight lines. This is one of the basic chart types used in almost every business scenario.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f0073ed-Selection_448.png",
        "Selection_448.png",
        1539,
        860,
        "#fdfcfd"
      ]
    }
  ]
}
[/block]
# When to use Line Chart?

Line Chart is useful when you want to examine a trend of a **continuous variable** over a dimension, for example, the change of your revenue over months. (If that dimension is time, then we have a "time series".)

Line Chart can be used to examine a single series, multiple series of the same scale, or multiple series of different scales.

# Create a Line Chart

To use Line Chart, the result set of your query or data exploration must have a series of data points and a dimension by which you want to aggregate your data.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/11d93bc-36efae1-tabledata.png",
        "36efae1-tabledata.png",
        1366,
        768,
        "#f8f9f9"
      ]
    }
  ]
}
[/block]
Select **Line Chart** visualization, and drag in necessary fields in Settings tab:

- **X-Axis:** the dimension that your data points will be plotted along. Normally this is where you put your time field.
- **Y-Axis:** this is where you put the field containing data points that you want to aggregate.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/5869d0a-cc49fe9-linechart.gif",
        "cc49fe9-linechart.gif",
        1280,
        720,
        "#f7f7f6"
      ]
    }
  ]
}
[/block]
## Multiple series using Legend

**Legend** contains the dimension to **split** your series so you can compare the same metrics across different groups. For example, the number of orders by gender:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/ea01d63-Selection_444.png",
        "Selection_444.png",
        1512,
        791,
        "#fafafa"
      ]
    }
  ]
}
[/block]
## Multiple series on the same Y-axis

In the Y-axis field you can drag in multiple series **of the same scale** to be displayed along one another.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/09faf15-Selection_519.png",
        "Selection_519.png",
        1516,
        801,
        "#f9fafa"
      ]
    }
  ]
}
[/block]
The min and max value of the Y-axis is determined by the min and max of all measures dragged in. If your measures are not on the same scale, the display result will not make sense. For example, Orders Count's value can go up to thousands while Cancelled Order Ratio can only go up to 1 (100%).
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f6bfa0b-Selection_445.png",
        "Selection_445.png",
        1511,
        806,
        "#fafafa"
      ]
    }
  ]
}
[/block]
## Multiple series on different Y-axes

To solve the cases where you want to put different series of different scales together, you will need to add another Y-axis to your chart:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/3a4a041-Selection_446.png",
        "Selection_446.png",
        1510,
        831,
        "#fafafa"
      ]
    }
  ]
}
[/block]
# The Dos and Don'ts

## Use low-cardinality dimension in Legend

The ease to add multiple series to your chart also means you can easily clutter your visualization with noise:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/c43686a-Selection_449.png",
        "Selection_449.png",
        1551,
        846,
        "#faf9f8"
      ]
    }
  ]
}
[/block]
Therefore, it is recommended that you split your series by a dimension with **low cardinality,** or add only the series that are most relevant. 

If you need to use a high-cardinality dimension, you can manually group the original values into larger groups (using Custom Dimensions or SQL)...
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/782814a-Selection_450.png",
        "Selection_450.png",
        1547,
        850,
        "#fcfcfb"
      ]
    }
  ]
}
[/block]
Or group small values into "**Others**" using our styling option.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/663ff4d-Selection_462.png",
        "Selection_462.png",
        1349,
        841,
        "#f7f7f7"
      ]
    }
  ]
}
[/block]
## There should be two Y-Axes at most

If you want to use multiple Y-axes, there should be only two Y-axes at most, and the axes should be aligned on two sides of the chart to reduce clutter:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f1a24e7-Selection_447.png",
        "Selection_447.png",
        1545,
        811,
        "#fcfcfc"
      ]
    }
  ]
}
[/block]
# Styling options
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/ffedcf7-Selection_451.png",
        "Selection_451.png",
        249,
        750,
        "#f7f7f8"
      ]
    }
  ]
}
[/block]
- **X-axis - Title:** set the title of your X-axis
- **Legend:**
    - Display label: choose to show or hide the legend
    - Alignment: choose the position you want to display your legend
- **Y-axis:**
    - **Title:** set the title of your Y-axis
    - **Align:** choose the position you want to display your Y-axis (left or right of the chart). This is particularly useful when you have multiple Y-axes.
    - **Scale:** choose **Linear** to position your data points normally, or choose **Logarithmic** to position your data points at **log(x)**. This is a useful display option when your data have a large difference between min and max value.
    - **Min, Max:** by default, this will choose the min and max value of your data, but here you can specify the minimum and maximum limit of your Y-axis
    - **Show data label:** show the raw number of data points in your series
    - **Stack series:** when a series is split into different groups, this option will stack your groups on one another. You can either display the stack using raw value, or use percentage.
    - **Display "Total" value in tooltip**
    - **Group small values into "Others":** this is useful when you have too many groups. It will only show the most prominent ones, and gather groups with small values into the "Others" category. You can specify the number of original groups to be displayed.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/85feb43-Selection_453.png",
        "Selection_453.png",
        1542,
        840,
        "#f7f7f7"
      ],
      "caption": "Line Chart in Logarithmic scale"
    }
  ]
}
[/block]
