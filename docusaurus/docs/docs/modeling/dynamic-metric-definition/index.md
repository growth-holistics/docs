---
title: "Dynamic Metric Definition"
description: "Learn how to create metrics that respond to user inputs from dashboard filters"
sidebar_label: "Dynamic Metric Definition"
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
| [Dynamic Metric Conditions](/docs/modeling/dynamic-metric-definition/dynamic-metric-condition) | Apply flexible filtering inside metric definitions using `where()` | Filter a specific metric without affecting others in the same explore |
| [Dynamic Currency Conversion](/docs/modeling/dynamic-metric-definition/dynamic-currency-conversion) | Switch calculation logic based on user selection | Let users view metrics in different currencies |
| [What-If Analysis](/docs/modeling/dynamic-metric-definition/what-if-analysis) | Use numeric inputs to model scenarios | Forecasting, budget planning, sensitivity analysis |
| [Dynamic Top N](/docs/modeling/dynamic-metric-definition/dynamic-top-n) | Let users control ranking limits | Show top N products, customers, etc. |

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
