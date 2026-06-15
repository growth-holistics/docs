---
title: "AML Custom Chart"
sidebar_label: "AML Custom Chart"
description: "Reference syntax for CustomChartDef (chart template) and CustomChart (viz usage) AML objects."
slug: /reference/aml/custom-chart
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Custom Charts](/docs/charts/custom-charts)
- [Understand Custom Chart](/docs/charts/understand-custom-chart)
:::


Custom charts in Holistics involve two AML objects:

- **`CustomChartDef`** - defines a reusable chart template, stored in a `.chart.aml` file.
- **`CustomChart`** - uses a chart definition inside a `VizBlock` to render data.

---

## CustomChartDef

`CustomChartDef` declares a reusable custom chart template powered by [Vega](https://vega.github.io/vega/) or [Vega-Lite](https://vega.github.io/vega-lite/). Define it in a `.chart.aml` file under **Development > Library > Custom Charts**.

```aml
CustomChartDef chart_name {
  label: String
  description: String       // optional
  icon: String              // optional

  fields {
    field <name> {
      label: String         // optional
      type: 'dimension' | 'measure'
      data_type: 'string' | 'number' | 'boolean' | 'date'  // optional
      sort {                // optional
        apply_order: Number
        direction: 'asc' | 'desc'
      }
    }
  }

  options {                 // optional
    option <name> {
      label: String         // optional
      type: 'input' | 'number-input' | 'toggle' | 'radio' | 'select' | 'color-picker'
      options: List[String | Number]  // required for 'radio' and 'select'
      default_value: String | Number | Boolean
    }
  }

  template: @vgl { ... };;  // use @vg for Vega
}
```

### Top-level properties

| Property | Type | Required | Description |
| --- | --- | --- | --- |
| `chart_name` | identifier | Yes | Unique AML identifier. Must be snake_case (e.g. `my_bar_chart`). |
| `label` | String | Yes | Display name shown in the chart picker. |
| `description` | String | No | Short description shown in the chart picker. |
| `icon` | String | No | Icon shown in the chart picker. |
| `fields` | block | Yes | Defines the data field slots users can drag into. See [`fields`](#fields). |
| `options` | block | No | Defines user-configurable styling controls shown in Visualization Settings. See [`options`](#options). |
| `template` | `@vgl` or `@vg` | Yes | The Vega-Lite or Vega chart specification. See [`template`](#template). |

### fields

Each `field <name>` block defines one slot that users can drag a dataset field into.

| Property | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | String | Yes | `'dimension'` or `'measure'`. Fields marked `'measure'` are automatically aggregated. Note: if you reuse Vega-Lite library examples that define aggregation in code, use `'dimension'` for all fields to avoid double-aggregation. |
| `label` | String | No | Display name shown in Visualization Settings. |
| `data_type` | String | No | Restricts accepted field types: `'string'`, `'number'`, `'boolean'`, or `'date'`. |
| `sort.direction` | String | No | Sort direction: `'asc'` or `'desc'`. |
| `sort.apply_order` | Number | No | Sort priority relative to other fields. Lower numbers are sorted first. |

### options

Each `option <name>` block defines one user-configurable control shown in Visualization Settings.

| Property | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | String | Yes | Control type. See [option types](#option-types) below. |
| `label` | String | No | Display label shown in Visualization Settings. |
| `options` | List[String \| Number] | Conditional | List of choices. Required when `type` is `'radio'` or `'select'`. |
| `default_value` | String, Number, or Boolean | No | Default value for the option. |

#### Option types

##### `'input'`

Renders a free-text input.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/types.png" width="429" height="130" />

```aml
option my_option {
  type: 'input'
  default_value: 'Some default value'
}
```

##### `'number-input'`

Similar to `'input'`, but only accepts numeric values.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/types1.png" width="430" height="129" />

```aml
option my_option {
  type: 'number-input'
  default_value: 1
}
```

##### `'toggle'`

Renders a boolean toggle (true/false).

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/types2.png" width="432" height="118" />

```aml
option my_option {
  type: 'toggle'
  default_value: false
}
```

##### `'radio'`

Renders a radio button list. Requires `options`.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/types3.png" width="425" height="183" />

```aml
option my_option {
  type: 'radio'
  options: ['option 1', 'option 2', 'option 3']
  default_value: 'option 1'
}
```

##### `'select'`

Similar to `'radio'`, but renders a dropdown. Requires `options`.

<img alt="" title="" src="https://cdn.holistics.io/docs/custom-chart/types4.png" width="460" height="347" />

```aml
option my_option {
  type: 'select'
  options: ['option 1', 'option 2', 'option 3']
  default_value: 'option 1'
}
```

##### `'color-picker'`

Renders a color picker. Resolves to a hex color string.

<img alt="Color-picker type" title="" src="https://cdn.holistics.io/docs/custom-chart/color-picker.png" width="286" height="500" />

```aml
option bar_color {
  type: 'color-picker'
  label: 'Bar color'
  default_value: 'cyan'
}
```

Reference the selected color in the template:

```json
"mark": {
  "type": "bar",
  "color": @{options.bar_color.value}
}
```

### template

The `template` property holds the Vega-Lite (`@vgl`) or Vega (`@vg`) chart specification.

#### Runtime variables

Use `@{...}` placeholders inside the template to access data and user input at runtime.

| Placeholder | Description |
| --- | --- |
| `@{values}` | The dataset rows returned by the query. Always use as `"data": { "values": @{values} }`. |
| `@{fields.<name>.name}` | The display name of the field the user dragged into slot `<name>`. |
| `@{fields.<name>.type}` | The data type of the field (e.g. `"date"`, `"number"`). |
| `@{fields.<name>.format}` | The format string of the field, for use with `holisticsFormat`. |
| `@{options.<name>.value}` | The current value of option `<name>` as set by the user. |

For example, if a user drags `Created_at` into `field a` and `Revenue` into `field b`, the runtime data looks like:

```js
{
  data: {
    values: [
      { a: "01/01/2022", b: 28 },
      { a: "01/02/2022", b: 55 },
    ]
  },
  fields: {
    a: { name: "Created_at", type: "date", format: "mm/dd/yyyy" },
    b: { name: "Sum of Revenue", type: "number", format: "Number (rounded)" }
  },
  options: {
    tooltip: { value: true }
  }
}
```

#### Vega-Lite properties

For a full reference, see the [official Vega-Lite documentation](https://vega.github.io/vega-lite/docs/).

##### `data`

In Holistics, the data source must always be specified as:

```json
"data": {
  "values": @{values}
}
```

The placeholder `@{values}` is used by Holistics to pass in the data from the dataset fields the user drags in.

##### `mark`

Specifies the shape (bar, line, point, etc.) and its style (color, width, tooltip, etc.).

```json
"mark": {
  "type": "bar",
  "width": 20,
  "tooltip": @{options.tooltip.value},
  "color": @{options.bar_color.value}
}
```

##### `encoding`

Maps declared fields to chart dimensions (x, y, color, etc.).

```json
"encoding": {
  "x": {
    "field": @{fields.a.name},
    "type": "temporal"
  },
  "y": {
    "field": @{fields.b.name},
    "type": "quantitative"
  }
}
```

##### `params`

Declares user interactions the chart accepts (selections, hover, etc.). Used as the foundation for [Cross Filter and Context Menu](#holisticsconfig) via `holisticsConfig`.

```json
"params": [
  { "name": "pointSelection", "select": "point" },
  { "name": "highlight", "select": { "type": "point", "on": "mouseover" } }
]
```

See the [Vega-Lite params documentation](https://vega.github.io/vega-lite/docs/parameter.html) for details.

#### Holistics-specific template properties

##### `holisticsConfig`
It wires Vega-Lite selections (declared in `params`) to Holistics interactive features. See [Tutorial: Create Interactive Custom Charts](/guides/create-interactive-custom-charts) for a full walkthrough.

| Property | Type | Description |
| --- | --- | --- |
| `crossFilterSignals` | Array of strings | Selection names that trigger [Cross Filter](/docs/cross-filtering). |
| `contextMenuSignals` | Array of strings | Selection names that open the Context Menu (Explore, Date-drill, Drill-through). |

```json
"holisticsConfig": {
  "crossFilterSignals": ["myPointSelection"],
  "contextMenuSignals": ["myHoverSelection"]
}
```

##### `holisticsFormat`
It applies the user's field format settings to axis labels, legends, tooltips, and headers. Add both properties to the relevant encoding channel:

```json
"axis": {
  "format": @{fields.a.format},
  "formatType": "holisticsFormat"
}
```

---

## CustomChart

`CustomChart` is used as the `viz` type inside a `VizBlock` to render a custom chart with data.

```aml
block <name>: VizBlock {
  viz: CustomChart {
    custom_chart: <CustomChartDef name>  // reference a named definition
    dataset: <dataset_name>
    field <name>: field_ref
    // ...
  }
}
```

You can also define the chart template inline instead of referencing a named `CustomChartDef`:

```aml
viz: CustomChart {
  custom_chart: CustomChartDef {
    label: '...'
    fields { ... }
    template: @vgl { ... };;
  }
  dataset: <dataset_name>
}
```

### Properties

| Property | Type | Required | Description |
| --- | --- | --- | --- |
| `custom_chart` | `CustomChartDef` name or inline block | Conditional | The chart definition to use. Required if `custom_chart_id` is not set. |
| `custom_chart_id` | Number | Conditional | ID of a [legacy custom chart](#legacy-custom-charts). Required if `custom_chart` is not set. |
| `dataset` | String or Dataset | Yes | The dataset to query. |
| `field` | VizFieldFull, FieldRef, String, or ConstantVizField | No | Maps a dataset field to a chart field slot. |
| `calculation` | VizCalculation | No | Inline calculated field for use in the visualization. |
| `conditions` | List[String] | No | WHERE-style filter conditions. |
| `having_conditions` | List[String] | No | HAVING-style filter conditions. |
| `filter_groups` | List[FilterGroup] | No | Filter groups for dynamic filtering. |
| `filter` | VizFilter | No | Visualization-level filter. |
| `setting` | Boolean, String, or Number | No | Chart-level setting. |
| `settings.row_limit` | Number | No | Maximum number of rows returned. |
| `settings.aggregate_awareness.enabled` | Boolean | No | Whether aggregate awareness is enabled. |
| `settings.aggregate_awareness.debug_comments` | Boolean | No | Whether to include debug comments in generated SQL. |
| `theme` | VizTheme | No | Visualization-level theme override. See [VizTheme](/reference/aml/theme#viztheme). |

### Legacy custom charts

For legacy custom charts created through **Admin Settings**, reference them by numeric ID. See [Legacy custom chart definition](/docs/charts/understand-custom-chart#legacy-custom-chart-definition).

```aml
viz: CustomChart {
  custom_chart_id: 42
  dataset: my_dataset
}
```
