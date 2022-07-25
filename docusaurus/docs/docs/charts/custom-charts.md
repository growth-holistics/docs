---
title: "Custom Charts (Beta)"
---

:::info

- Step-by-step tutorial to create a custom chart: [How to create a custom chart from Vega-Lite library](../../guides/create-custom-chart-from-vega-lite-lib.md)

- Visit [Holistics Custom Chart Library](https://holistics.notion.site/Public-doc-Holistics-Custom-Chart-Library-5e6da84580034c74bd28cf314a84e1e0)  for example codes

- Custom Chart is currently in beta. Contact us at product@holistics.io to join the beta today!
:::

## Introduction

Sometimes, Holistics' default visualization types may not be enough for your business needs. You may want to use charts that we does not support yet, or create a more *customized* chart type with modifications specific to your organization. The **Custom Chart** feature is, therefore, introduced to **help you create custom, reusable chart templates** that accommodate your needs.

## High-level Concept
### How Custom Chart feature works 
:::info 
Only **Admins** are authorized to create custom chart definitions.
:::

**Custom Chart** feature is designed to accommodate custom visualization needs. **Custom Chart** visualization templates that can be used by other people in your organization. 

The creation of a **Custom Chart** typically follows these steps:

1. An **Admin** creates the chart definition.
2. Other users within the organization create reports from the new Custom Chart type exactly like they would with the existing chart types.


![](https://cdn.holistics.io/docs/custom-chart/custom-chart-high-level.png)

### How Custom Chart syntax works
At the heart of a **Custom Chart** is the chart definition written using [Vega-lite, a grammar of interactive graphics](https://vega.github.io/vega-lite/) combined with [Holistics syntax](/docs/expression).

The **Vega-lite syntax** specifies how the visualization should look. The **Holistics syntax** is to declare Holistics-specific configurations that make the chart work in **Data Exploration**.

![](https://cdn.holistics.io/docs/custom-chart/high-level.svg)

## How to add a Custom Chart

Go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">
settings </span> Settings > Custom Chart and click on **Add a Custom Chart**.

Then add your Custom Chart's name, (optional) icon and definition. Hit <span style= {{ verticalAlign: "middle" }} class="material-icons"> save </span> **Save** to save your newly-created Custom Chart.


![](https://cdn.holistics.io/docs/custom-chart/add-custom-chart.png)



## Components of a chart definition



<!-- <details>
	<summary>(click to see) <b>A typical chart definition</b> looks like this 👇  </summary> -->


<!-- ![](https://cdn.holistics.io/docs/v3/custom-charts/chart_definition_demo.png) -->


<!-- <img src="https://cdn.holistics.io/docs/v3/custom-charts/chart_definition_demo.png" width="500" height="550"   style={{ display: 'block', margin: "0 auto" }} />

</details> -->

<!-- :::info
**Only Admins are authorized** to create custom chart definitions.
::: -->

The chart definition is comprised of three (03) main parts:

- **[Field definition](custom-charts#1-field-definition)**<br/>

- **[Option definition](custom-charts#2-option-definition)**<br/>

- **[Template definition](custom-charts#3-template-definition)**



:::tip **Use string interpolation in your chart definition**
It is important that **string interpolation** be used to create the above components to make them dynamic. For more information, head over to **[Dynamic chart definition with string interpolation](custom-charts.md#where-is-string-interpolation-used-in-the-chart-definition)**.
:::

### 1. Field definition
This is written in **Holistics Syntax**. This section is where you define configurations for the fields in your chart. Holistics will read these configurations and prepare the input boxes to drag-and-drop dataset fields in the Exploration View.

When you drag the fields into the boxes, the fields' values will be passed into the Vega-lite chart template.

![](https://cdn.holistics.io/docs/custom-chart/custom-chart-01.png)


To learn more about the properties of `field`, visit [Custom Chart properties](custom-chart-properties).

### 2. Option definition
This is written in **Holistics Syntax**. This is where you define the styling options your chart accepts, such as tooltip visibility, goal line value or histogram bin size customization, etc. These options can be found in **Styles tab** in **Data Exploration** view. 

For example, you want to give users the option to toggle on/off tooltip. Your Tooltip Option could look something like below:

![](https://cdn.holistics.io/docs/v3/custom-charts/custom_chart_option_to_viz_v1.png)

To learn more about the properties of `option`, visit [Custom Chart properties](custom-chart-properties).

### 3. Chart Template definition
This is written using **Vega-lite synxtax**. This dictates the visualization properties, such as the shapes (whether it would be bars, points, lines,...), as well as component configurations such as line thickness, dash or dot, X and Y axis definition, breakdown definition.

Normally, when you define a Vega-lite chart, it is necessary to hardcord the chart data and fields within the Vega specification. However, to make your Custom Chart template receive the data from your drag-and-drop dataset fields, you will need to use the fields that you have declared in the [Field Section](#1-field-definition) like this. 

```
"field": @{fields.field_a.name}
```

This definition is denoted with the `@vgl` notation. There are 03 compulsory properties for this field:

1. **Data:** determines what data will be encoded with the Vega-Lite specifications. To learn more about this property, head over to [Template definition: “data” property](custom-charts#3-template-definition-data-property).
2. **Mark:** defines the visualization type (bar, line,…) and other customizations
3. **Encoding:** maps your data to the visual properties of a mark.


![](https://cdn.holistics.io/docs/v3/custom-charts/template_definition_v2.png)

To learn more about these fields, head over to [Vega-lite’s documentation](https://vega.github.io/vega-lite/docs/).


<!-- ## Dynamic chart definition with string interpolation

Typically, one would hard code values inside Vega-lite specifications to render a chart. However, because **you are defining a chart template for other people to use in many use cases**, it is important that your chart definition be *dynamic*, meaning that it will allow others to input their data via the drag-and-drop interface.

Holistics uses **string interpolation** as a way to dynamically pass the data generated by user to the Vega-Lite specification.

### What is string interpolation?

Simply put, it is the process of substituting values of variables into placeholders in a string.

For example, if you have a template for saying hello to a person like "Hello {Name of person}, nice to meet you!", you would want to replace the placeholder with an actual name.

In custom chart definition, the string interpolation to refer to the name of a `field` looks like this:

```json
//return the data type of the current field
"field": @{fields.field_name.name}
``` -->


## How to write Vega-lite Chart Template definition

In order to make the Vega-lite syntaxes work with Holistics Exploration UI, i.e to pass the data generated from the drag-and-drop UI to the Vega-Lite specification, you will need to use special syntaxes as detailed below.

### 1. Field definition

A field can have many properties. **To dynamically refer to a field’s property**, we would use the string interpolation syntax `@{fields.field_name.field_property}`.

Learn more about field’s property here: [Custom Chart properties](custom-chart-properties).

For example, we have defined two fields called `field a` and `field b`:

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

We use string interpolation as below to refer to them. Now, whenever the user drags a field into section `field a` or `field b`, that field’s value will be used in x-axis or y-axis respectively.

![](https://cdn.holistics.io/docs/v3/custom-charts/string_interpolation_field_def.png)

### 2. Option definition

We can define options, then refer to them in the other parts of the code without having to copy-paste the same code over and over again.

To **dynamically refer an option definition**, use this syntax: `@{options.option_name.value}`.

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/option_string_interpolation.png)

### 3. Template definition: `data` property

It is important to **use the exact code below whenever you see the “data” property in your Template definition**.

The string `values` is implicitly defined by Holistics to refer to the data that end users drag-and-drop into the visualization settings.

```json
// copy and paste the exact code whenever you see "data" mentioned in the Vega-Lite JSON Specifications
"data": {
	"values": @{values}
}
```

## Acknowledgments

### Limitation Acknowledgments

Not supported in this beta:

- Multi-view charts (example: Trellis chart)
- Adding more fields or more axes to the Custom charts
- Export reports with Custom chart to PNG/PDF/Excel/CSV
- Data Alert and data schedules for reports with Custom chart

:::caution
Dashboard email and Slack schedules will continue to send but there will empty spaces where Custom charts fail to render. We recommend sending tests to determine if your schedules will be adversely affected.
:::

## Tips and Tricks

#### 1. Quickly know how many fields you should define

To know how many fields are required for the chart, you can look at the sample data or at the “encoding” section to see how many fields are defined.

In the example below, we can see that there are two fields required: “a” and “b”.

![](https://cdn.holistics.io/docs/v3/custom-charts/tip_how_many_fields.png)

#### 2. Avoid repetition of string interpolation statements

If you need to refer to a field many times in the code, you can use “transform” property to assign a string interpolation to a constant.

For example, we have two fields `x_axis` and `measure` and we don’t want to repeat writing `@{fields.x_axis.name}` and `@{fields.measure.name}` later in the code. We will assign them to “label” and “amount” respectively as below:

```json
"transform": [
	{
		"as": "label",
		"calculate": "datum['@{fields.x_axis.name | raw}']"
	},
	{
		"as": "amount",
		"calculate": "datum['@{fields.measure.name | raw}']"
		}
]
```

#### 3. Customize the overall look of the chart

Vega-lite provides plenty of pre-defined themes for your visualization.

- When you view an example from the Vega-Lite library, click on "View this example in the online editor” to open the Vega editor.

  ![](https://cdn.holistics.io/docs/v3/custom-charts/tip_customize_1.png)

- Navigate to the CONFIG tab, choose your preferred theme, then copy all the code displayed on the screen

  ![](https://cdn.holistics.io/docs/v3/custom-charts/tip_customize_2.png)

- In your Chart definition, create a property called `"config"` at the root level of “template”. Copy and paste the code snippet of the theme into this `"config"` property. Click Submit and enjoy the result!

  ![](https://cdn.holistics.io/docs/v3/custom-charts/tip_customize_3.png)



## Related materials

- [Custom Chart properties:](custom-chart-properties) This is a reference documentation on available Custom Chart properties.
