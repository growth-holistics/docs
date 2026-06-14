---
title: "Custom Charts"
description: "Create custom, reusable chart templates with Holistics' Custom Charts feature using Vega or Vega-lite and Holistics syntax."
slug: /docs/charts/custom-charts
---

:::info Note 
- Custom Chart feature is available to all customers in **Standard Plan and above**
* For customers who are eligible for this feature but cannot find it in-app, or customers in **Entry Plan** and would like to give this feature a spin, please let us know via this form:  <a href="https://form.jotform.com/201562151159045"> Holistics's Support Ticket</a>
:::

## Introduction

While Holistics's default chart types are often good enough for quick data visualization and analysis, they may not cover myriads of advanced use cases. This is where **Custom Chart** comes in to help you create **complex but reusable chart templates** that cater to your specific needs.

Custom Charts is powered by [**Vega**](https://vega.github.io/vega/) or [**Vega-lite**](https://vega.github.io/vega-lite/) specifications, with Holistics's specifications on top to allow end-users to configure and interact with the charts in the same way as Holistics's built-in charts.

<img alt="" title="" src="https://media.holistics.io/5cf72953-custom-chart.png" />

## Step 1: Define a custom chart

In **Development > Library > Custom Charts**, create a new `.chart.aml` file and define your chart using the `CustomChartDef` block. This definition is a reusable template and does not contain data by itself.

```aml
CustomChartDef my_bar_chart {
  label: 'My Bar Chart'
  description: '...' // optional

  fields { ... }
  options { ... }

  template: @vgl { ... };;  // use @vg instead for Vega syntax
}
```

To learn how to write a custom chart definition:

- [Understand Custom Chart](understand-custom-chart)
- [Custom Chart Properties](custom-chart-properties)
- [Video Tutorial: Create a Custom Chart](/guides/create-custom-chart-video)
- [Custom Chart Library](custom-charts/library)

## Step 2: Build a visualization from the definition

Once defined, the chart definition is available in the chart picker alongside built-in charts. Select it in the Data Exploration view, drag in your dataset fields, and adjust styling options to build a visualization.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/custom-chart-high-level.png" width="3711" height="1490" />

## Supported Holistics features

Custom charts support the following Holistics features:

- Interactive features (Explore, Date-drill, Cross-filter, Drill-through, etc.)
- Data Alert and Data schedules for reports
- Export reports to PNG/PDF/Excel/CSV

## Legacy custom chart definition

These custom charts were created through the old **Admin Settings** before as-code custom chart support was introduced.

Go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">
settings </span> Settings > Custom Chart and click on **Add a Custom Chart**.

Here you will enter your Custom Chart's definition, chart name and an optional chart icon. Hit <span style= {{ verticalAlign: "middle" }} class="material-icons"> save </span> **Save** to save your newly-created Custom Chart.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/add-custom-chart.png" width="1517" height="723" />

:::info Note
Only **Admins** are authorized to add custom chart definitions in Admin Settings.
:::
