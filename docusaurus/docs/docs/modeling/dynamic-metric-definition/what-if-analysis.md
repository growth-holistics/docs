---
title: "What-If Analysis"
description: "Learn how to create metrics that let users model different scenarios with numeric inputs"
sidebar_label: "What-If Analysis"
slug: "/docs/modeling/dynamic-metric-definition/what-if-analysis"
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Parameter Fields](/docs/modeling/param-fields)
- [AQL Expression](/as-code/reference/expression)
:::

## Introduction

What-if analysis allows users to input numeric values to model different scenarios. By combining parameter fields with metric calculations, you can build interactive dashboards for forecasting, budget planning, and sensitivity analysis.

## Example: Growth Rate Scenario Planning

Suppose your finance team wants to project next year's revenue under different growth assumptions. Instead of creating multiple reports, you can let users input their own growth rate percentage.

### Step 1: Create a Growth Rate Parameter Model

```aml title="scenario_param.model.aml"
Model scenario_param {
  type: 'query'
  label: 'Scenario Parameters'
  data_source_name: 'your_datasource'

  query: @sql select 1 ;;

  //highlight-start
  param growth_rate {
    label: 'Growth Rate (%)'
    type: 'number'
  }
  //highlight-end
}
```

### Step 2: Define Projection Metric

Add the parameter model to your dataset and create metrics that use the user-input value in calculations.

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  label: 'Ecommerce'
  data_source_name: 'your_datasource'

  models: [orders, scenario_param]

  // Actual revenue from historical data
  metric current_revenue {
    label: 'Current Revenue'
    type: 'number'
    definition: @aql sum(orders.value) ;;
  }

  //highlight-start
  // Projected revenue based on user-input growth rate
  metric projected_revenue {
    label: 'Projected Revenue'
    type: 'number'
    definition: @aql
      current_revenue * (1 + (scenario_param.growth_rate | first()) / 100)
    ;;
  }
  //highlight-end
}
```

When users input a growth rate of `15`, the metric calculates: `current_revenue * 1.15`

### Step 3: Create Dashboard Input

1. Add a dashboard filter linked to `scenario_param.growth_rate`
2. Set a default value (e.g., `10` for 10% growth)
3. Users can now input any growth percentage to see projected revenue

## Additional What-If Examples

You can apply this pattern to various business scenarios:

```aml
// Discount impact analysis
metric revenue_after_discount {
  label: 'Revenue After Discount'
  type: 'number'
  definition: @aql
    current_revenue * (1 - (scenario_param.discount_rate | first()) / 100)
  ;;
}

// Pricing scenario (what if we increase prices by X%?)
metric projected_units_sold {
  label: 'Projected Units Sold'
  type: 'number'
  definition: @aql
    current_units * (1 - (scenario_param.price_increase | first()) * 0.5 / 100)
  ;;
  // Assumes 0.5% demand decrease per 1% price increase
}

// Headcount planning
metric projected_output {
  label: 'Projected Output'
  type: 'number'
  definition: @aql
    current_output * (1 + (scenario_param.new_hires | first()) * 0.8 / current_headcount)
  ;;
  // Assumes each new hire adds 80% of average productivity
}
```

## See Also

- [Dynamic Metric Conditions](./dynamic-metric-condition) - For filtering metrics
- [Dynamic Currency Conversion](./dynamic-currency-conversion) - For switching calculation logic
- [Parameter Fields](/docs/modeling/param-fields)
