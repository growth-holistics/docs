---
title: "Custom Charts"
description: "Create custom, reusable chart templates with Holistics' Custom Charts feature using Vega-Lite and Holistics syntax."
slug: /docs/charts/custom-charts
---

:::tip Useful resources

- Step-by-step tutorial to create a custom chart: [How to create a custom chart from Vega-Lite library](/guides/create-custom-chart-from-vega-lite-lib)

-  <span ><img style={{  width: "20px", height: "20px" }} class="manImg" src="https://cdn.holistics.io/docs/icon/github-mark.png" width="20" height="20"></img></span> Visit <a href="https://github.com/holistics/custom-chart-library/tree/main"> Holistics Custom Chart Library</a> for example codes.

:::

:::caution Note 
- Custom Chart feature is available to all customers in **Standard Plan and above**
* For customers who are eligible for this feature but cannot find it in-app, or customers in **Entry Plan** and would like to give this feature a spin, please let us know via this form:  <a href="https://form.jotform.com/230850524458053"> Holistics's New Features - Enquiry Form</a>
:::

## Introduction

While Holistics's default chart types are often good enough for quick data visualization and analysis, they may not cover myriads of advanced use cases. This is where **Custom Chart** comes in to help you create **complex but reusable chart templates** that cater to your specific needs.


## Video Tutorial
Below is a video tutorial of Custom Charts. The video covers:
- What Custom Chart is, and when you will need it
- A quick look into how Custom Chart works
- A hands-on example of building a Custom Chart from scratch.

<figure class='video-container'>
	<iframe width="100%" src="https://www.youtube-nocookie.com/embed/GKsga_fLNq8" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</figure>

## High-level mechanism

**Custom Charts** are user-defined **chart templates** powered by [**Vega-lite specifications**](https://vega.github.io/vega-lite/). 

<!-- TODO: fact check -->
:::info Vega & Vega-lite
Custom charts can also be created using [**Vega**](https://vega.github.io/vega/) syntax. While we have not had a dedicated Vega tutorial yet, Vega and Vega-Lite share the same mechanism for custom chart creation.
:::


A Custom Chart template has the following components: 
- **Holistics's specifications**: This specify an interface for end-users to dynamically interact with the underlying Vega-lite chart (for example, allow users to add fields to chart, or toggle styling options...)
- **Vega-lite specifications**: This is where you define the visualization aspect of the chart template

This is a visual breakdown of a Custom Chart definition:

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/break-down1.png" width="18660" height="14396" />

<!-- ```json
CustomChart {
	// === Holistics's specifications ===
	// This allows users to drag in one field
    fields {
        field x {
            type: "dimension"
            label: "Label of the first field" 
            sort {apply_order: 1 direction: "asc"}
        }
    }

	// This allows user to toggle tooltip on or off
    options {option tooltip {type: 'toggle' label: 'Show tooltip' default_value: true}}

	// Vega-lite specifications
    template: @vgl {
        "data": {"values": @{values}},
        "mark": {
            "type": "bar",
            "tooltip": @{options.tooltip.value},   
        },
        "encoding": {
            "x": {"bin": true, "field": @{fields.x.name},},
            "y": {"aggregate": "count"}
		}
    };;
}
``` -->



## How to add a Custom Chart

:::info 
Only **Admins** are authorized to add custom chart definitions.
:::

Go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">
settings </span> Settings > Custom Chart and click on **Add a Custom Chart**.

Then add your Custom Chart's name, (optional) icon and definition. Hit <span style= {{ verticalAlign: "middle" }} class="material-icons"> save </span> **Save** to save your newly-created Custom Chart.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/add-custom-chart.png" width="1517" height="723" />

Once added, the custom charts appears along side with Holistics's default chart and is available to everyone in your organization.

<!-- <div class="text--center"> 
	<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/custom-chart-select.png" width="450"/>
</div>
<br /> -->
   
<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/custom-chart-high-level.png" width="3711" height="1490" />



## Supported Holistics Features

At the moment, the following features are **supported**:

- Holistics’s Interactive features (Explore, Date-drill, Cross-filter, Drill-through, etc.)
- Data Alert and Data schedules for reports
- Export reports to PNG/PDF/Excel/CSV

The following features are **not supported yet**:

- Multi-view charts (example: Trellis chart)
- Adding more fields or more axes to the Custom charts

## How to create a Custom Chart

To have more details about how to create Custom Chart, please refer to the following documents:

- [Tutorial: How to create Custom Charts](/guides/create-custom-chart-from-vega-lite-lib)
- [Custom Chart Properties](custom-chart-properties)
- [Custom Chart Syntax](custom-chart-syntax)