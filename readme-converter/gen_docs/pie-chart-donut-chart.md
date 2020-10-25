---
title: "Pie Chart & Donut Chart"
id: pie-chart-donut-chart
---
Pie Chart presents your data as a circle divided into sectors that represent proportions of the whole.

# When to use Pie Chart?

Pie Chart fits into use cases where you want to attract end-users to a **large difference** between a few sectors, help users to have a feel of the data distribution and encourage them to do further exploration.

Pie Chart is, however, unsuitable in cases:

- When you want to have an accurate comparison of values between categories, especially when the differences are small.
- When there are too many categories.

For such use cases, [Bar Chart](bar-chart.md) and [Column Chart](column-chart.md) are recommended. For a detailed explanation, please refer to [The Dos and Don'ts](#section-the-dos-and-don-ts)
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/dc7041e-pie_start.png",
        "pie_start.png",
        1550,
        848,
        "#edecdd"
      ]
    }
  ]
}
[/block]
# Create a Pie Chart

To create a Pie Chart, simply drag in the categorical variable in the Legend Field and the measure into the Y-axis field. The size of a sector will correspond to the value of the category that it represents.

# The Dos and Don'ts

## Do not use Pie Chart for accurate comparisons

Using angles to compare values is much less accurate than using heights or lengths. For example, the different contribution of orders from different cities are hard to see with Pie Chart when the difference is small, even when we display the underlying data:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/d63e972-Selection_482.png",
        "Selection_482.png",
        1483,
        890,
        "#ebeae1"
      ]
    }
  ]
}
[/block]
Using Column Chart can give us a clearer picture:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/c3e1774-Selection_483.png",
        "Selection_483.png",
        1458,
        812,
        "#e6e4d6"
      ]
    }
  ]
}
[/block]
## Avoid dimensions with too many categories

When there are too many categories, the slices will be too small and it is hard to estimate their relative values. It is tempting to add data labels in this case, but it will only make your visualization more cluttered:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/ae56b36-Selection_485.png",
        "Selection_485.png",
        1465,
        813,
        "#f1efe9"
      ]
    }
  ]
}
[/block]
It is best to choose a low-cardinality dimension, or group small values into "Others".

# Styling options
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/cb84746-Selection_480.png",
        "Selection_480.png",
        1553,
        848,
        "#edebdd"
      ]
    }
  ]
}
[/block]
- **Legend**
    - Display Label: ****Show or hide the legend
    - Alignment: ****Decide where you want to place your legend
- **Donut Chart:** Toggle this on to display your pie chart as a "donut"
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/cd1e7c1-donut_chart.gif",
        "donut_chart.gif",
        1094,
        613,
        "#f0f1ed"
      ]
    }
  ]
}
[/block]
- **Other options:**
    - Show data label: Display the raw value that the sectors represent
    - Show Total: Display the total value of the whole pie
    - Show percentage: Display the percentage that the sectors represent instead of the raw value
    - Group small values into "Others": Useful when you have too many categories
