---
title: "Pyramid chart & Funnel chart"
description: "Pyramid and funnel charts show proportional segments for hierarchical or sequential data, making it easy to spot category breakdowns or drop-offs across stages."
---

## Pyramid chart

A pyramid chart (also called a triangle chart) appears in the shape of a triangle divided into horizontal sections. Each section has a different size, and the height of each section indicates the level of hierarchy among each topic.

Use a pyramid chart to visualize your data hierarchically; each segment is displayed as a proportion of the total, from smallest to largest. *In the example below, we see Total users by Age group. The top segment represents the group with the fewest quantities.*

<img alt="" title="" src="https://cdn.holistics.io/docs/basic-chart/pyramid-funnel/pyramid_chart.png" width="792" height="517" />

## Funnel chart

A funnel chart is essentially an inverted form of the pyramid chart type so points display in the reverse order.

Funnel charts are often used to represent stages of a process and their performance, and have often been used to represent drop-offs or proportional quantities at each stage of a process. 

<img alt="" title="" src="https://cdn.holistics.io/docs/basic-chart/pyramid-funnel/funnel_chart.png" width="785" height="520" />

## Basic Set up

Data required:

- Legend (categorical data, e.g. **Activity type**)
- Y-Axis (numerical data, e.g. **Sum of activity counts**)

To create a Pyramid Chart, simply drag the categorical variable into the Legend Field and the measure into the Y-axis field.

<img alt="" title="" src="https://cdn.holistics.io/docs/basic-chart/pyramid-funnel/create_pyramid_chart.png" width="318" height="688" />

To build a Funnel chart, follow the same steps for building a Pyramid chart, making sure to select the Funnel chart from the Visualization menu.

<img alt="" title="" src="https://cdn.holistics.io/docs/basic-chart/pyramid-funnel/create_funnel_chart.png" width="327" height="482" />

## Styling Options

<img alt="" title="" src="https://cdn.holistics.io/docs/basic-chart/pyramid-funnel/styling.png" width="1597" height="873" />

- **Legend**
    - Display Label: Show or hide the legend
    - Alignment: Decide where you want to place your legend
- **Other options:**
    - Show data label: Display the raw value that the sectors represent
    - Show Total: Display the total value of the whole pie
    - Show percentage: Display the percentage that the sectors represent instead of the raw value
    - Group small values into "Others": Useful when you have too many categories
