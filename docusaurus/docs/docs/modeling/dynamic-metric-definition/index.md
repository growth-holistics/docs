---
title: "Dynamic Metric"
description: "Learn how to create metrics that respond to user inputs from dashboard filters"
sidebar_label: "Dynamic Metric"
slug: "/docs/modeling/dynamic-metric-definition"
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Parameter Fields](/docs/modeling/param-fields)
- [AQL Expression](/as-code/reference/expression)
:::

## Introduction

Dynamic metric definitions allow you to create metrics that respond to user inputs from dashboard filters. By combining parameter fields with metric definitions, you can build flexible calculations that adapt based on user selections.

## Use Cases

| Use Case | Description | When to Use |
|----------|-------------|-------------|
| [Dynamic Metric Conditions](/docs/modeling/dynamic-metric-definition/dynamic-metric-condition) | Filter a specific metric based on user selection (e.g., revenue for selected merchants only) | Compare a filtered metric against overall totals in the same chart |
| [Dynamic Currency Conversion](/docs/modeling/dynamic-metric-definition/dynamic-currency-conversion) | Display monetary values in user-selected currencies (USD, MYR, SGD, etc.) | International teams need to view reports in their local currency |
| [What-If Analysis](/docs/modeling/dynamic-metric-definition/what-if-analysis) | Let users input values for projections (e.g., "What if we grow 15%?") | Budget planning, forecasting, scenario comparison |
| [Dynamic Top N](/docs/modeling/dynamic-metric-definition/dynamic-top-n) | Let users choose how many top/bottom items to show (e.g., Top 5 vs Top 10 customers) | Leaderboards, performance rankings, focusing on key performers |

## How It Works

The general pattern for dynamic metrics involves three steps:

1. **Create a Parameter Model** - A query model that holds your parameter fields
2. **Reference Parameters in Metrics** - Use the parameter in your metric's AQL definition
3. **Connect Dashboard Filters** - Link dashboard filters to the parameter fields

```aml
// Step 1: Parameter model
Model param_model {
  type: 'query'
  query: @sql select 1 ;;

  param my_param {
    label: 'User Input'
    type: 'text'  // or 'number', 'datetime', etc.
  }
}

// Step 2: Reference in metric
Dataset my_dataset {
  models: [orders, param_model]

  metric dynamic_metric {
    definition: @aql
      some_metric | where(field == (param_model.my_param | first()))
    ;;
  }
}
```

## Key Considerations

- **Single vs. Multiple Values**: Use `first()` when your calculation expects a single value; use `in` operator for multiple values
- **Default Values**: Always set default values in dashboard filters to ensure metrics calculate correctly
- **Performance**: Dynamic metrics add flexibility but may impact query performance for complex calculations

## See Also

- [Dynamic Explore Conditions](/docs/modeling/dynamic-conditions) - For filtering at the explore level (affects all metrics)
- [Dynamic Query Model](/docs/query-parameters) - For filtering at the SQL level
- [Dynamic Dimensions](/docs/modeling/dynamic-dimensions)
- [Dynamic Measures](/docs/modeling/dynamic-measures)
