---
title: "Build Custom Chart"
description: "Reference page for Custom Chart Syntax"
slug: /docs/charts/custom-chart-syntax
---

## Introduction

In this document, we will walk you through the different components of a Custom Chart definition, and how to develop your own chart.


## Video Tutorial
Below is a video tutorial of Custom Charts. The video covers:
- What Custom Chart is, and when you will need it
- A quick look into how Custom Chart works
- A hands-on example of building a Custom Chart from scratch.

<figure class='video-container'>
	<iframe width="100%" src="https://www.youtube-nocookie.com/embed/GKsga_fLNq8" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</figure>



## High-level structure

In general, a Custom Chart definition is written using [Vega-lite specifications](https://vega.github.io/vega-lite/) combined with Holistics's specifications on top. To be more specific:

- **Holistics's specifications**: a small set of syntax that help you define how your end-users interact with the underlying Vega-lite chart through the usual Data Exploration view. This includes:
	- [Field definition](#field-definition-overview): map between your dataset's fields and Vega chart's axes / dimensions.
	- [Option definition](#option-definition-overview): map between Holistics's styling options and Vega chart's styling options.

- **Vega-lite specifications**: This is where you define the how the visualization should look like. For more details, please refer to [Template definition](#chart-template-definition-overview).

:::info Vega & Vega-lite
Custom charts can also be created using [**Vega**](https://vega.github.io/vega/) syntax. While we have not had a dedicated Vega tutorial yet, Vega and Vega-Lite share the same mechanism for custom chart creation.
:::


After defining fields and options, you will combine them with the Vega-lite definition through **string interpolation**. The properties of fields and options are accessed by **dot notation**. For example:

```json
CustomChart {
	// === Holistics's specifications ===
	// Field definition
    fields {
        field x {
            type: "dimension"
            label: "Category" 
        }
    }

	// Option definition
    options {
		option tooltip {
			type: "toggle" 
			label: "Show tooltip"
			default_value: true
		}
	}

	// === Vega-lite specifications ===
    template: @vgl {
        "data": {"values": @{values}},
        "mark": {
            "type": "bar",
            "tooltip": @{options.tooltip.value},   // receive tooltip value (true/false) from 'options' object
        },
        "encoding": {
            "x": {"bin": true, "field": @{fields.x.name},},  // receive field name from 'fields.x' object
            "y": {"aggregate": "count"}
		}
    };;
}
```

Below is a visual guide showing how each component in the definition will appear in the Data Exploration view:

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/break-down1.png" width="18660" height="14396" />

In the following sections, we will go deeper into each component.


### Field definition
This component is written in **Holistics Syntax**, and it is where you define how your dataset fields map to Vega chart's axes and dimensions. Holistics will read these configurations and prepare the field input boxes in the Data Exploration view.

In the example below, we have defined two fields called `field a` and `field b`:

```json
fields {
	field a {
		type: "dimension"
		label: "field a"
	},

	field b {
		type: "measure"
		label: "field b"
	}
}
```


<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/custom-chart-01.png" width="3220" height="1688" />

To pass the value of a field property into the Vega-lite chart, we use this string interpolation syntax: `@{fields.field_name.field_property}`. 

In the example below:
- The chart's `x` dimension will be mapped to field `a`, with its format mapped to field `a`'s format. 
- The `y` dimension will be mapped to field `b`

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/string_interpolation_field_def1.png" width="1740" height="1412" />

To learn more about the properties of `field`, please refer to [Custom Chart properties](custom-chart-properties).


### Option definition
This is written in **Holistics Syntax**. This is where you define the styling options your chart accepts, such as tooltip visibility, goal line value or histogram bin size customization, etc. These options can be found in **Styles tab** in **Data Exploration** view. 

For example, you want to give users the option to toggle on/off tooltip. Your Tooltip Option could look something like below:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/custom_chart_option_to_viz_v1.png" width="2392" height="1780" />


Similar with field reference, to pass the value of an option to Vega-lite chart, we use this syntax: `@{options.option_name}`.

<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/string_interpolation_option_def.png" width="610" height="723" />

To learn more about the properties of `option`, visit [Custom Chart properties](custom-chart-properties).


### Chart Template definition

This is written using **Vega-lite synxtax**. This dictates the visualization properties, such as the shapes to be used (bars, points, lines,...), which field is mapped to the X/Y axis, or styling details like line thickness, colors etc...

On the highest level, a Vega-lite chart is defined with these properties:

1. **data:** specifies the data source of the chart
2. **mark:** specifies the shapes that you want to use and their styles
3. **encoding:** specifies the mapping between user-input fields and chart's dimensions
4. **params:** speciifes the user interactions that your chart accepts

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/template_definition_v2.png" width="4080" height="2052" />


Normally when defining a Vega-lite chart, the user need to hard-code every detail of the chart. However, in Holistics, the Vega-lite component receives values from the declared [fields](#field-definition) and [options](#option-definition) objects, so that charts can be created dynamically.


## Useful Resources

- We recommend checking out [Vega-lite’s documentation](https://vega.github.io/vega-lite/docs/) for a full understanding of its syntax. 
- Please refer to [Custom Chart Properties](custom-chart-properties) for a full list of proparties in a Custom Chart definition
