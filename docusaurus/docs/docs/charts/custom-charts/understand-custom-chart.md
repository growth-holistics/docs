---
title: "Understand Custom Chart"
description: "Overview of a Custom Chart definition's structure, and how it works."
slug: /docs/charts/understand-custom-chart
---

## Introduction

In this document, we will walk you through the different components of a Custom Chart definition, and the underlying mechanism.

## High-level structure

In general, a Custom Chart definition is written using [Vega-lite specifications](https://vega.github.io/vega-lite/) combined with Holistics's specifications on top. To be more specific:

- **Holistics's specifications**: a small set of syntax that help you define how your end-users interact with the underlying Vega-lite chart through the usual Data Exploration view. This includes:
  - [Field definition](#field-definition): map between your dataset's fields and Vega chart's axes / dimensions.
  - [Option definition](#option-definition): map between Holistics's styling options and Vega chart's styling options.

- **Vega-lite specifications**: This is where you define the how the visualization should look like. For more details, please refer to [Template definition](#chart-template-definition).

  :::info Vega & Vega-lite
  Custom charts can also be created using [**Vega**](https://vega.github.io/vega/) syntax. While we do not have a dedicated Vega tutorial, you can use Vega and Vega-lite syntax interchangeably.
  :::

For example, a very simple Bar Chart definition:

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

In the example below, we have defined two fields. They will appear as two field input box in the Visualization's Setting tab:

```json
fields {
  field a {
    type: "dimension"
    label: "This is the label of the first field"
  },

  field b {
    type: "measure"
    label: "This is the label of the second field"
  }
}
```

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/custom-chart-01.png" width="3220" height="1688" />

For more information about `fields` object's properties, please refer to the [Field Properties](custom-chart-properties#field-definition-properties) doc.

### Option definition
This is written in **Holistics Syntax**. This is where you define the styling options your chart accepts, such as tooltip visibility, goal line value or histogram bin size customization, etc. These options can be found in **Styles tab** in **Data Exploration** view. 

For example, you want to give users the option to toggle on/off tooltip. Your Tooltip Option could look something like below:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/custom_chart_option_to_viz_v1.png" width="2392" height="1780" />

For more information about `option` object's properties, please refer to the [Option Properties](custom-chart-properties#option-definition-properties) doc.


### Chart Template definition

This is written using **Vega-lite synxtax**. This dictates the visualization properties, such as the shapes to be used (bars, points, lines,...), which field is mapped to the X/Y axis, or styling details like line thickness, colors etc...

A Vega-lite chart is defined with three required properties:

1. `data`: specifies the data source of the chart
2. `mark`: specifies the shapes that you want to use and their styles
3. `encoding`: specifies the mapping between user-input fields and chart's dimensions

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/template_definition_v2.png" width="4080" height="2052" />


Other than these required properties, you can specify how end-users can interact with your chart using Vega-lite's [`params`](custom-chart-properties#params-property), and Holistics's [`holisticsConfig`](custom-chart-properties#holisticsconfig-property) property.

:::tip 
- For a full list of Vega-lite's properties, we highly recommend going through the [official Vega-lite’s documentation](https://vega.github.io/vega-lite/docs/). 
- If you are already familiar with Vega-lite and need a refresher, please refer to our [Vega-lite Properties](custom-chart-properties#vega-lite-properties) doc.
:::


## How Custom Chart works

Normally when defining a Vega-lite chart, the user need to hard-code every detail of the chart before rendering it. For example, the data source of a chart must be a pre-defined JSON object, or a link to an external data file.

![](https://cdn.holistics.io/docs/custom-chart/vega-lite-example.png)


[Open the Chart in the Vega Editor](https://vega.github.io/editor/#/url/vega-lite/N4IgJAzgxgFgpgWwIYgFwhgF0wBwqgegIDc4BzJAOjIEtMYBXAI0poHsDp5kTykBaADZ04JAKyUAVhDYA7EABoQAEzjQATjRyZ289AEEABBBoIcguIaZJ1h2DcyGA7nRiHETOMtXLDypJhUiioBKKigxEiCDGpoANqgYSD6wUxoAEwAHAC+ColoIABCqWhiYrn56ADCJagALADMFSBJACK1AJwAjM1JAKK1mT15LQUAYrViTSNJAOK1XR29BQASgwDsy+gAkpPp2QC6uSDI6gDWBdbqwXCyUGzKNLJkaKAAHq8gAGY0cILKBRQSkwAE8cHACrI2AgnlFgkg3jQIJ9BEhPIJ9M8LGgAAzZY4gz4-P4A9BpYFgiHoACODCQsh0gR0pBA+OyQA)

However, in Holistics, the Vega-lite component receives values from the declared `fields` and `options` objects, so that charts can be created dynamically when users drag in a dataset field, or toggle a styling option in the Data Exploration view.

<!-- Runtime data is the data generated while the code is running. It is not possible to pre-define any value for this type of data. You can use runtime data in the Template definition of Custom Chart. -->

This feature is enabled by **string interpolation**. For example, we have a Custom Chart definition as below:

```json
CustomChart {
  fields {
    field a {
      type: "dimension"
      label: "Dimension Field"  // label of the field input's box in Data Exploration view
      sort {apply_order: 1 direction: "asc"}
    }
    field b {
      type: "measure"    // dataset fields put here here will be aggregated
      label: "Measure Field"
      sort {apply_order: 2 direction: "desc"}
    }
  }

  options {
    option tooltip {
      type: 'toggle'
      label: 'Show tooltip'
      default_value: true
    }
  }

  template: @vgl {
    "data": {
      "values": @{values}
    },

    "mark": {
      "type": "bar",
      "tooltip": @{options.tooltip.value},   
    },

    "encoding": {
      "x": {
        "field": @{fields.a.name},
        "type": "temporal",
      },
      "y": {
        "field": @{fields.b.name},
        "type": "quantitative"
        }
      }
  };;
}
```

Suppose the user drags `Created_at` field into `Dimension Field` and `Revenue` field into `Measure Field`, and click **Get Result**. During runtime, the following things will happen:

- Holistics's engine queries the database according to the field combinations, and return the data. This data is inserted into the `values` property.
- Metadata of the fields such as name, data type, format... are passed into the designated places
- Value `true`/`false` returned by toggling the **Show tooltip** option in the Styles tab will also be passed in.

After that, a complete Vega-lite chart definition will be compiled:

```jsx
// Compiled Vega-lite chart definition
{
  "data": {
    "values": [
      {"a": "01/01/2022", "b": 28},
      {"a": "01/02/2022", "b": 55},
      {"a": "01/03/2022", "b": 43},
    ]
  },

  fields: {
    a: {
      name: "Created_at"      // value of @{fields.a.name} is passed in here
      type: "temporal" 
    }

    b: {
      name: "Sum of Revenue"     // because the field is aggregated
      type: "quantitative"
    }
  },

  options: {
    tooltip: {
      value: true    // @{options.tooltip.value} returned `true` and is passed in here
    },
  }
}
```

### Reference syntax & String interpolation

To reference a property of a declared object and pass its value into the Vega-lite chart template, we use **dot notation** and **string interpolation** syntax: 

```
@{object.object_name.object_property}
```

For example, to interpolate the name of a dataset field being dragged into field `a` (Dimension Field) into the chart template: `@{fields.a.name}`

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/string_interpolation_field_def1.png" width="1740" height="1412" />

Similar with field reference, to pass the value of an option to Vega-lite chart: `@{options.option_name}`

<img alt="" title="" src="https://holistics-cdn.s3.amazonaws.com/docs/v3/custom-charts/string_interpolation_option_def.png" width="610" height="723" />

