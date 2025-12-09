---
title: "Dynamic Top N"
description: "Learn how to let users control ranking limits in metrics"
sidebar_label: "Dynamic Top N"
slug: "/docs/modeling/dynamic-metric-definition/dynamic-top-n"
draft: true
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Parameter Fields](/docs/modeling/param-fields)
- [AQL Expression](/as-code/reference/expression)
- [Top Function](/as-code/reference/top)
:::

## Introduction

Using [Parameter Fields](/docs/modeling/param-fields), you can build charts that allow users to dynamically control how many top (or bottom) items to display. This is useful when users want flexibility in viewing top performers, outliers, or focusing on specific segments of their data.

<figure class='video-container'>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/RvUBZtJRgHQ?si=WarOu_RNa-mjGHkv&autoplay=1&mute=1&loop=1&playlist=RvUBZtJRgHQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

## Use Case: Top Buyers by Order Count

Suppose you have an e-commerce dataset and want to let users dynamically choose how many top buyers to display based on their total orders.

**Pre-requisite:** This example assumes you already have a `users` model with a `full_name` dimension and an `orders` model with a `total_orders` measure.

```aml title="users.model.aml"
Model users {
  ...
  dimension full_name {
    label: "Full Name"
    type: 'text'
  }
}
```

```aml title="orders.model.aml"
Model orders {
  ...
  measure total_orders {
    label: "Total Orders"
    type: 'number'
  }
}
```

### Step 1: Create a Parameter Model

First, create a Query Model to hold your parameter field. This approach is useful when you want to reuse the parameter across multiple visualizations or when the parameter doesn't naturally belong to a specific data model.

```aml title="param_model.model.aml"
Model param_model {
  type: 'query'
  label: 'Param Model'
  data_source_name: 'your_datasource'

  query: @sql select 1 ;;

  //highlight-start
  param number_param {
    label: 'Top N'
    type: 'number'
  }
  //highlight-end
}
```

### Step 2: Add Parameter Model to Your Dataset

Include the parameter model in your dataset alongside your data models.

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  label: 'Ecommerce'
  data_source_name: 'your_datasource'

  //highlight-next-line
  models: [users, orders, param_model]

  relationships: [
    relationship(orders.user_id > users.id, true)
  ]
}
```

### Step 3: Use Dynamic Top N in AQL Condition

In your visualization, use the [AQL Condition](/as-code/reference/aql-condition) to filter results to only show the top N users based on total orders.

<img alt="AQL Condition UI showing a dynamic Top N filter using a parameter" src="https://media.holistics.io/8e9db0b3-aql-condition-topn-dynamic.png" />

```aml
explore {
  dimensions {
    full_name: users.full_name
  }
  measures {
    total_orders: orders.total_orders
  }
  //highlight-start
  filters {
    users.full_name in (
      top(
        (param_model.number_param | first())
        , users.full_name
        , by: orders.total_orders
      )
    )
  }
  //highlight-end
}
```

The `top()` function here:
- Takes the parameter value `(param_model.number_param | first())` as N
- Returns the top N `users.full_name` values
- Ranks them by `orders.total_orders` in descending order

### Step 4: Create Dashboard Filter

<img alt="Dashboard filter control for Top N value" src="https://media.holistics.io/686c742f-top-n-dashboard-filter.png" />

1. Add a dashboard filter linked to `param_model.number_param`
2. Users can now dynamically change how many top buyers are displayed


## See Also

- [Dynamic Metrics Selection](/docs/modeling/dynamic-measures)
- [Dynamic Dimensions Selection](/docs/modeling/dynamic-dimensions)
- [Top Function Reference](/as-code/reference/top)
- [Bottom Function Reference](/as-code/reference/bottom)