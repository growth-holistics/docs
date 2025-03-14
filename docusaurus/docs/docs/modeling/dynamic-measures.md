---
title: "Dynamic Measures Selection"
description: "Learn how to create measures that adapt based on context or user input"
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Parameter Fields](/docs/modeling/param-fields)
- [AQL Expression](/as-code/reference/expression)
:::

## Overview

Dynamic measures allow you to create flexible measures that can change their calculation method or aggregation based on context, user input, or other variables.

<VideoPlayer src="https://cdn.holistics.io/product/aql-demo-dynamic-metrics-20241219-511.mp4" />

## How to set up 

Assuming that you have a model with 3 metrics: `total_orders`, `revenue`, and `total_customers`, and you want to use a dashboard filter to dynamically choose `total_orders`, `revenue`, or `total_customers` to include in your calculation. 

```typescript
Model sales_model {

  measure total_orders { }
  measure revenue { }
  measure total_customers { }

}
```



This can be implemented using [Parameter Field](/docs/modeling/param-fields) and [AQL Expression](/as-code/reference/expression)  


### Step 1: Create a Parameter Field

First, create a [Parameter Field](/docs/modeling/param-fields) in the model. 

```typescript
Model sales_model {

  measure total_orders { }
  measure revenue { }
  measure total_users { }

  
  //highlight-start 
  param measure_selector {
    label: 'Measure Selector'
    type: 'text'
    allowed_values: ['Total Orders', 'Revenue', 'Total Users']
  }
  //highlight-end

}
```

### Step 2: Create a Dynamic Measure

Create a Dynamic Measure that changes based on the selected parameter value.

```ts
Model sales_model {

  measure total_orders { }
  measure revenue { }
  measure total_users { }

  param measure_selector { }

  //highlight-start
  measure dynamic_measure {
    definition: @aql case(
      when: 'Total Orders' in sales_model.measure_selector
      , then: sales_model.total_orders

      , when: 'Revenue' in sales_model.measure_selector
      , then: sales_model.revenue

      , when: 'Total Users' in sales_model.measure_selector
      , then: sales_model.total_users
    ) ;;
  }
  //highlight-end

}
```

### Step 3: Use `Dynamic Measure` in the report

In the report, you can use `Dynamic Measure` with another dimension.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-dynamic-measure-in-report-20250313-704.mp4" />

### Step 4: Use `Measure Selector` Parameter Field in the dashboard filter

In the dashboard filter, you can use `Measure Selector` Parameter Field to dynamically choose which measure to use in the report.


