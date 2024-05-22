---
title: "Custom Chart Syntax"
description: "Reference page for Custom Chart Syntax"
slug: /docs/charts/custom-chart-syntax
---

## Structure of a Custom Chart Definition

In general, a **Custom Chart definition** is written using [Vega-lite, a grammar of interactive graphics](https://vega.github.io/vega-lite/) combined with Holistics's specifications written in [our syntax](/docs/expression):

- **Holistics's specifications**: This allows end-users to interact with the underlying Vega-lite chart through the usual Data Exploration screen, including:
	- [Field definition](#field-definition-overview): map between your dataset's fields and Vega chart's axes / dimensions.
	- [Option definition](#option-definition-overview): map between Holistics's styling options and Vega chart's styling options.

- **Vega-lite specifications**: This is where you define the how the visualization should look like with [Template definition](#chart-template-definition-overview).

Below is a visual guide showing what each component does:

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/break-down1.png" width="18660" height="14396" />


## Example of a Custom Chart Definition

In the following example, we will create a simple histogram chart template that accept a numeric field. Specifically, we define the following this:
- A field `x` which can be referenced later in the Vega template. This will produce a field input box with label "Value to be binned" in the Settings tab of the Exploration view.
- A `tooltip` option. This will apperas as a "Show tooltip" toggle in the Styles tab.
- We defined the a bar chart that receive data from the values of the field `x`, with the x axis mapped to the field `x`, and the y axis is a `count` aggregation.

```json
// A simple histogram
CustomChart {
	// === Holistics's specifications ===
	// Field definition
    fields {
        field x {
            type: "dimension"
            label: "Value to be binned" 
            sort {apply_order: 1 direction: "asc"}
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
            "tooltip": @{options.tooltip.value},   
        },
        "encoding": {
            "x": {"bin": true, "field": @{fields.x.name},},
            "y": {"aggregate": "count"}
		}
    };;
}
```


## Field definition
This seciton is written in **Holistics Syntax**, and it is where you define how your dataset fields map to Vega chart's axes and dimensions. Holistics will read these configurations and prepare the field input boxes in the Data Exploration view.

When you drag the fields into the boxes, the fields' values will be passed into the Vega-lite chart template.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/custom-chart-01.png" width="3220" height="1688" />


To learn more about the properties of `field`, visit [Custom Chart properties](custom-chart-properties).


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

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/string_interpolation_field_def.png" width="855" height="706" /> -->
<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/string_interpolation_field_def1.png" width="1740" height="1412" />



### Option definition overview
This is written in **Holistics Syntax**. This is where you define the styling options your chart accepts, such as tooltip visibility, goal line value or histogram bin size customization, etc. These options can be found in **Styles tab** in **Data Exploration** view. 

For example, you want to give users the option to toggle on/off tooltip. Your Tooltip Option could look something like below:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/custom_chart_option_to_viz_v1.png" width="2392" height="1780" />

To learn more about the properties of `option`, visit [Custom Chart properties](custom-chart-properties).




### Chart Template definition overview
This is written using **Vega-lite synxtax**. This dictates the visualization properties, such as the shapes (whether it would be bars, points, lines,...), as well as component configurations such as line thickness, dash or dot, X and Y axis definition, breakdown definition, format.

Normally, when you define a Vega-lite chart, it is necessary to hardcode the chart data and fields within the Vega specification. However, to make your Custom Chart template receive the data from your drag-and-drop dataset fields, you will need to use the fields that you have declared in the [Field Section](#field-definition-overview) like this. 

```
"field": @{fields.field_a.name}
```

This definition is denoted with the `@vgl` notation. There are 03 compulsory properties for this field:

1. **Data:** determines what data will be encoded with the Vega-Lite specifications. To learn more about this property, head over to [Template definition: “data” property](custom-charts#template-definition-data-property).
2. **Mark:** defines the visualization type (bar, line,…) and other customizations.
3. **Encoding:** maps your data to the visual properties of a mark.


<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/template_definition_v2.png" width="4080" height="2052" />

To learn more about these fields, head over to [Vega-lite’s documentation](https://vega.github.io/vega-lite/docs/).



## How to write Vega-lite Chart Template definition

In order to make the Vega-lite syntaxes work with Holistics Exploration UI, i.e to pass the data generated from the drag-and-drop UI to the Vega-Lite specification, you will need to use special syntaxes as detailed below.


### Option definition

We can define options, then refer to them in the other parts of the code without having to copy-paste the same code over and over again.

To **dynamically refer an option definition**, use this syntax: `@{options.option_name}`.

<!-- <img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/option_string_interpolation.png" width="1274" height="1296" /> -->
<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/string_interpolation_option_def.png" width="610" height="723" />

### Template definition

#### `data` property

It is important to **use the exact code below whenever you see the “data” property in your Template definition**.

The placeholder `@{values` is implicitly defined by Holistics to refer to the data that end users drag-and-drop into the visualization settings.

```json
// copy and paste the exact code whenever you see "data" mentioned in the Vega-Lite JSON Specifications
"data": {
	"values": @{values}
}
```

#### `params` property

:::info
💡 `params` is a part of Vega-lite official syntax. You can read more about it here: [https://vega.github.io/vega-lite/docs/parameter.html](https://vega.github.io/vega-lite/docs/parameter.html)
:::

Use `params` to **declare user interactions that your chart accepts**. It takes in an **Array** of user interaction declarations.

A valid user interaction declaration consists of: 

- `"name":` This field accepts a String. This is the name of your user interaction declaration.
- `"select":` This field accepts a String. Optionally, you can pass more options into it. This is the type of your user interaction.

A valid params declaration may look like this:

```json
template: @vgl {
	"params:" [
		// Different types of user interaction declaration
		// 1. A simple Point selection declaration. The name of the selection is "pointSelection",
		// and the type of select is "point". 
		{ "name": "pointSelection", "select": "point" },
		// 2. More advanced Point selection declaration. The name of the selection is
		// "hightlight" and the select is "point" only on when user hovers over the chart. 
		{ "name": "highlight", "select": {"type": "point", "on": "mouseover"} }
	]
}
```

On its own, `params` declaration does not do much, but it lays the foundation so that you can create interesting interactive effects with your chart. 

Head over to **[Tutorial: Create Interactive Custom Charts](/guides/create-interactive-custom-charts)** to learn more.


#### `holisticsConfig` property

Use `holisticsConfig` to enable interactive chart features like Cross Filter or Drill-through to be triggered on user’s interactions.

##### crossFilterSignals

Takes in an **Array** of valid user selections as input. This configuration enables your chart to listen for declared user selections, and trigger **Cross Filter** on those interactions.

If you are not sure on how to declare a user selection for your chart, head over to [params](#params-property). 

When a user creates a selection whose type matches the input declaration, [Cross Filtering](/docs/cross-filtering) feature is automatically triggered.

```json
template: @vgl {
		...
  "params": [
		// 1. Point selection is declared here
    {"name": "myPointSelection", "select": "point"}
  ],
		...
	"holisticsConfig": {
		// 2. Point selection now triggers cross filter on your chart
	    "crossFilterSignals": ["myPointSelection"],
	 }
}
```
##### contextMenuSignals

:::info What is Context Menu?

**Context Menu** contains several interactive features in Holistics, including Explore, Date-drill, Drill-through, etc. The menu will be shown when you right-click on the chart inside a widget/report.

If you enable **Context Menu**, [Explore](/docs/how-data-exploration-works#explore-data-from-a-dataset) and [Date drill](/docs/date-drills) will be ready to use without further configurations.

[Drill-through](/docs/drill-through) feature, however, requires users to select a data point(s) from the chart. Therefore, to enable **Drill-through** for your Custom Chart, it is necessary to declare user selections so that your chart can listen for them.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/context-menu.png" width="940" height="532" />

:::

Accepts an **Array** of valid user selections as input. This configuration enables your chart to listen for declared user selections, and trigger **Context Menu** on those interactions.

If you are not sure on how to declare a user selection for your chart, head over to [params](#params-property). 

When a user creates a selection whose type matches the input declaration, the selected data will become the input params for the Drill-through feature.

```json
template: @vgl {
		...
  "params": [
		// 1. Point-hover selection is declared here
    { "name": "myHoverSelection",
			"select": { "type": "point", "on": "mouseover" }
      },
  ],
		...
	"holisticsConfig": {
		// 2. You can trigger Context Menu on hover selection
	    "contextMenuSignals": ["myHoverSelection"],
	 }
}
```
With the code above, your Custom Chart now listens for hover interactions. On a hover then right click, user can open the Context Menu. If they select Drill-through functionality, the input data would be the data point that they are hovering on.

##### Which interaction should I use?

We highly recommend using the interactions below for each type:
- Click selection (as known as [point selection in Vega-lite](https://vega.github.io/vega-lite/docs/selection.html#type)) for `crossFilterSignals` (used in [this example code](#crossfiltersignals)).
- Hover selection (as known as [point-on-hover-selection in Vega-lite](https://vega.github.io/vega-lite/docs/selection.html#type)) for `contextMenuSignals` (used in [this example code](#contextmenusignals)).

For more information regarding the selection types, please see [Custom chart's selection types](/guides/create-interactive-custom-charts#selection-types).


#### Apply Holistics Format to the Vega-lite fields


To render your Custom Chart with the format settings specified by Data Explorers in the Exploration UI, you can dynamically pass them to the Vega-lite specification.

To do so, simply add the 2 properties below to your fields of `encoding` property in the Template definition:

- `"format": @{fields.field_name.format}`
- `"formatType": "holisticsFormat"` (a custom format type Holistics registered with Vega-Lite)

For example, to apply Holistics format to the fields' axis labels:

```json 
"encoding": {
	"x":{ 
		"field": @{fields.a.name},
		"type": "nominal",
			"axis": {
				"format": @{fields.a.format},
				"formatType": "holisticsFormat"
			}
		},
	"y":{
		"field": @{fields.b.name},
		"type": "quantitative",
			"axis": {
				"format": @{fields.b.format},
				"formatType": "holisticsFormat"
			}
		}
	}
```

You can also apply it to Legend, Header, Tooltips, etc. in the same way. Please refer to [Format | Vega-lite’s documentation](https://vega.github.io/vega-lite/docs/format.html#formatting-axis-legend-and-header-labels) for more details.

