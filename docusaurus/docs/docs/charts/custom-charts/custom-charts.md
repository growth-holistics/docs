---
title: "Custom Charts"
description: "Create custom, reusable chart templates with Holistics' Custom Charts feature using Vega-Lite and Holistics syntax."
slug: /docs/charts/custom-charts
---

:::info Note 
- Custom Chart feature is available to all customers in **Standard Plan and above**
* For customers who are eligible for this feature but cannot find it in-app, or customers in **Entry Plan** and would like to give this feature a spin, please let us know via this form:  <a href="https://form.jotform.com/230850524458053"> Holistics's New Features - Enquiry Form</a>
:::

## Introduction

While Holistics's default chart types are often good enough for quick data visualization and analysis, they may not cover myriads of advanced use cases. This is where **Custom Chart** comes in to help you create **complex but reusable chart templates** that cater to your specific needs.

**Custom Charts** is powered by the [**Vega-lite specifications**](https://vega.github.io/vega-lite/), with Holistics's specifications on top to allow end-users configure and interact with Vega-lite charts in the same way with Holistics's base charts.

This is a visual breakdown of a Custom Chart definition:

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/break-down1.png" width="18660" height="14396" />


## How to add a Custom Chart

:::info Note
Only **Admins** are authorized to add custom chart definitions.
:::

Go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">
settings </span> Settings > Custom Chart and click on **Add a Custom Chart**.

Here you will enter your Custom Chart's definition, chart name and an optional chart icon. Hit <span style= {{ verticalAlign: "middle" }} class="material-icons"> save </span> **Save** to save your newly-created Custom Chart.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/add-custom-chart.png" width="1517" height="723" />

Once added, the custom charts appears along side with Holistics's default chart and is available to everyone in your organization.

   
<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/custom-chart-high-level.png" width="3711" height="1490" />


## How to create a Custom Chart

For more details about how to create Custom Chart, please refer to the following documents:

- [Build Custom Chart](build-custom-chart)
- [Custom Chart Properties](custom-chart-properties)
- [Quick Tutorial: How to create Custom Charts](/guides/create-custom-chart-from-vega-lite-lib)
-  <span ><img style={{  width: "20px", height: "20px" }} class="manImg" src="https://cdn.holistics.io/docs/icon/github-mark.png" width="20" height="20"></img></span> <a href="https://github.com/holistics/custom-chart-library/tree/main"> Holistics Custom Chart Library</a>

## Supported Holistics Features

At the moment, the following features are **supported**:

- Holistics’s Interactive features (Explore, Date-drill, Cross-filter, Drill-through, etc.)
- Data Alert and Data schedules for reports
- Export reports to PNG/PDF/Excel/CSV

The following features are **not supported yet**:

- Multi-view charts (example: Trellis chart)
- Adding more fields or more axes to the Custom charts
