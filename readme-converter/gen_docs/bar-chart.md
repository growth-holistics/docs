---
title: "Bar Chart"
id: bar-chart
---
Bar Chart presents your data in rectangular horizontal bars with lengths proportional to their values. In other words, it is similar to [Column Chart](column-chart.md) and the only difference is their orientation.

# When to use Bar Chart

Bar Chart is used to compare measures across **discrete categories.** While Column Chart is great when there are a few categories, Bar Chart can be used in cases of high cardinality to create a more eye-pleasing visualization.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/9edb239-sorted_bars_2.png",
        "sorted_bars_2.png",
        955,
        832,
        "#dbeae6"
      ]
    }
  ]
}
[/block]
# Create a Bar Chart

Creating a Bar Chart is similar to creating a Column Chart. However, it is important to sort the bars by their Y-axis values:

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/dfa8a6c-create_bars.png",
        "create_bars.png",
        954,
        833,
        "#e1ede9"
      ]
    }
  ]
}
[/block]
# The Dos and Don'ts

## Do not include too many categories

There is still a limit on how many can be displayed at the same time. When there are too many categories, Holistics' visualization engine only displays **some category labels** to ensure your they are readable:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/a10e746-too_many_bars.png",
        "too_many_bars.png",
        866,
        827,
        "#eaf2ef"
      ]
    }
  ]
}
[/block]
This may cause confusion to your report users, so it is best to use a dimension with lower cardinality, or group your categories using a Custom Dimension.
