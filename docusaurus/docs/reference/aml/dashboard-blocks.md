---
title: "AML Dashboard Blocks"
sidebar_label: "Dashboard Blocks"
description: "Reference for TextBlock, VizBlock, FilterBlock, and DateDrillBlock -- the four building blocks of an AML Dashboard."
---

A dashboard is composed of blocks declared with `block <name>: <Type> { ... }` inside a `Dashboard`. There are four block types, each serving a different role.

```aml
Dashboard my_dashboard {
  block t1: TextBlock { ... }       // text and markdown content
  block v1: VizBlock { ... }        // charts and tables
  block f1: FilterBlock { ... }     // user-controlled filters
  block d1: DateDrillBlock { ... }  // time granularity control
}
```

## TextBlock

TextBlock displays static or dynamic text content. It accepts Markdown, HTML, or a combination of both.

Parameter | Description
--- | ---
`content` | The block's content. Use `@md ... ;;` for Markdown or `@html ... ;;` for HTML.
`theme` | Optional [`BlockTheme`](/reference/aml/theme#blocktheme) override for visual styling.

```aml
block header: TextBlock {
  content: @md
    # Sales Report
    Data refreshes every 6 hours.
  ;;
}
```

For HTML:

```aml
block banner: TextBlock {
  content: @html
    <div style="background: #1a1a2e; color: white; padding: 16px;">
      <h2>Welcome to the Dashboard</h2>
    </div>
  ;;
}
```

For dynamic, data-driven content, see [Dynamic Content Blocks](/docs/charts/dynamic-content-block).

## VizBlock

VizBlock wraps a visualization (chart, table, KPI) with a label and optional styling. The `viz` parameter specifies the chart type.

Parameter | Description
--- | ---
`label` | Display name shown as the block title.
`viz` | The visualization object. See [chart types](#chart-types) below.
`theme` | Optional [`BlockTheme`](/reference/aml/theme#blocktheme) override for visual styling.

```aml
block revenue_chart: VizBlock {
  label: 'Revenue Over Time'
  viz: CombinationChart {
    dataset: ecommerce
    settings {
      row_limit: 5000
    }
  }
}
```

### Chart types

The `viz` parameter accepts any of the following chart types. Each chart type takes `dataset`, `settings`, and chart-specific parameters.

Chart type | Description
--- | ---
`BarChart` | Vertical or horizontal bar chart
`LineChart` | Line chart
`AreaChart` | Area chart
`CombinationChart` | Mixed bar + line chart
`PieChart` | Pie or donut chart
`ScatterChart` | Scatter plot
`BubbleChart` | Bubble chart
`Funnel` | Funnel chart
`Gauge` | Gauge chart
`Radar` | Radar/spider chart
`Pyramid` | Pyramid chart
`WordCloud` | Word cloud
`SingleValue` | Single metric or KPI card
`DataTable` | Data table
`PivotTable` | Pivot table
`MetricSheet` | Metric sheet

Most chart types share a common shape inside `viz`:

```aml
viz: BarChart {
  dataset: ecommerce
  dimensions: [r(orders.status)]
  series {
    field {
      ref: r(orders.id)
      aggregation: 'count'
    }
  }
  settings {
    row_limit: 1000
  }
}
```

For per-chart type parameters, refer to the Holistics UI editor -- hovering over any parameter in the AML editor shows its accepted values.

## FilterBlock

FilterBlock adds a user-controlled filter to the dashboard. Viewers interact with it to narrow down the data shown in connected visualization blocks.

Parameter | Description
--- | ---
`label` | Display name shown on the filter control.
`type` | Filter type. Use `'field'` to filter on a dataset field.
`source` | A [`FieldFilterSource`](#fieldfiltersource) that specifies which field to filter on.
`default` | Optional default filter value applied on load.

```aml
block date_filter: FilterBlock {
  label: 'Order Date'
  type: 'field'
  source: FieldFilterSource {
    dataset: ecommerce
    field: r(orders.created_at)
  }
  default {
    operator: 'matches'
    value: 'last 30 days'
  }
}
```

### FieldFilterSource

`FieldFilterSource` points to the field the filter controls.

Parameter | Description
--- | ---
`dataset` | The dataset name.
`field` | Reference to the field, using `r(model.field)` syntax.

### default

The `default` block sets the initial filter state when the dashboard loads.

Parameter | Description
--- | ---
`operator` | How to apply the filter. Common values: `'is'`, `'matches'`, `'matches_user_attribute'`.
`value` | The default filter value. Can be a string, a list, or a relative date expression (e.g. `'last 30 days'`).

```aml
default {
  operator: 'is'
  value: ['active', 'pending']
}
```

## DateDrillBlock

DateDrillBlock lets viewers switch the time granularity of mapped visualization blocks without editing the underlying report.

Parameter | Description
--- | ---
`label` | Display name shown on the control.
`default` | Default time granularity on load. Accepted values: `'year'`, `'quarter'`, `'month'`, `'week'`, `'day'`.

```aml
block time_granularity: DateDrillBlock {
  label: 'Drill by'
  default: 'month'
}
```

To connect a `DateDrillBlock` to visualization blocks, use a `DateDrillInteraction` in the dashboard's `interactions` list:

```aml
interactions: [
  DateDrillInteraction {
    from: 'time_granularity'
    to: [
      CustomMapping {
        block: 'revenue_chart'
        field: r(orders.created_at)
      }
    ]
  }
]
```

See [AML Dashboard](/reference/aml/dashboard) for the full dashboard syntax including interactions and layout.
