---
title: "Dynamic Metrics Selection"
description: "Learn how to create measures that adapt based on context or user input"
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Parameter Fields](/docs/modeling/param-fields)
- [AQL Expression](/as-code/reference/expression)
:::

## Overview

Dynamic metrics allow you to create flexible metrics that can change their calculation method or aggregation based on context, user input, or other variables.

<VideoPlayer src="https://cdn.holistics.io/product/aql-demo-dynamic-metrics-20241219-511.mp4" />

## Dynamic Metrics Selection (in a single model)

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
  param metric_selector {
    label: 'Metric Selector'
    type: 'text'
    allowed_values: ['Total Orders', 'Revenue', 'Total Users']
  }
  //highlight-end

}
```

### Step 2: Create a Dynamic Metric field

Create a Dynamic Metric that changes based on the selected parameter value.

```ts
Model sales_model {

  measure total_orders { }
  measure revenue { }
  measure total_users { }

  param metric_selector { }

  //highlight-start
  measure dynamic_metric {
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

### Step 3: Use `Dynamic Metrics` in the report

In the report, you can use `Dynamic Metrics` with another dimension.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-dynamic-measure-in-report-20250313-704.mp4" />

### Step 4: Use Parameter Field in the dashboard filter

In the dashboard filter, you can use `Measure Selector` Parameter Field to dynamically choose which measure to use in the report.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-filter-metrics-selection-20250314-710.mp4" />

## Dynamic Metrics Selection in a Dataset 

Assume that you have a dataset ecommerce with multiple models and a bunch of metrics inside. You want to use a dashboard filter to dynamically choose which metric to use in the report.

```typescript
Dataset ecommerce { 

  models: [countries, cities, users, orders]

  relations: [
    relationship(orders.user_id > users.id, true),
    relationship(users.city_id > cities.id, true),
    relationship(users.country_code > countries.code, true),
  ]

  metric revenue { }
  metric total_orders { }
  metric total_users { }
}
```

### Step 1: Create a model to store Parameter Field

```typescript
Model param_model {
  type: 'query'

  query: @sql select 1 ;;

  param metric_selector {
    label: 'Metric Selector'
    type: 'text'
    allowed_values: ['Revenue', 'Total Orders', 'Total Users']
  }
}
```

Note that at this step, the `param_model` can be either a Table or Query model.

### Step 2: Add the Param Model to the Dataset 

```typescript
Dataset ecommerce { 

  // Add the Param Model to the Dataset
  //highlight-start
  models: [countries, cities, users, orders, param_model]
  //highlight-end
  
  // No need to add relationship between param_model and other models
  relationships: [ ]

  metric revenue { }
  metric total_orders { }
  metric total_users { }

}
```

### Step 3: Create a Dynamic Metrics

```typescript
Dataset ecommerce { 

  models: [countries, cities, users, orders, param_model]
  
  relationships: [ ]

  metric revenue { }
  metric total_orders { }
  metric total_users { }

  metric dynamic_metrics {
    label: 'Dynamic Metrics'
    type: 'number'
    definition: @aql
      case(
        when: 'Revenue' in param_model.metric_selector
        , then: ecommerce.revenue

        , when: 'Total Orders' in param_model.metric_selector
        , then: ecommerce.total_orders

        , when: 'Total Users' in param_model.metric_selector
        , then: ecommerce.total_users
      )
     ;;
  }
}
```

### Step 4: Use `Dynamic Metrics` in the report

In the report, you can use `Dynamic Metrics` with another dimension.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-explore-dynamic-metrics-dataset-20250314-712.mp4" />

### Step 5: Use Parameter Field in the dashboard filter

In the dashboard filter, you can use `Metric Selection` Parameter Field to dynamically choose which metric to use in the report.

<VideoPlayer src="https://cdn.holistics.io/product/modeling-filter-dynamic-metrics-dataset-20250314-713.mp4" />

