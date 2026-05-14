---
title: 'Metric Context'
---

:::tip Moved
This page has been reauthored as **[Learn AQL → Metric Context](/as-code/aql/learn/metric-context)**, part of the step-by-step Learn AQL arc. The original content remains here for reference.
:::

## Introduction
You will encounter this term multiple times across our documents. Context encapsulates the necessary information to evaluate an expression, like the dimensions, relationships, and the filter condition that should be applied to the calculation…
    
For example:

<img alt="context-01" title="" src="https://cdn.holistics.io/docs/context-01.png" width="2000" height="969" />

This expression uses two different contexts to create a ratio metric.

## Types of Metric Context

Here are the list of metric context types:
* The **condition** applied to the expression, can be modified with [where](/reference/where) function
* The **relationship structure** defined in the dataset where the expression is located, can be modified with [with_relationships](/reference/with_relationships) function
* The **[level of detail](/as-code/amql/level-of-detail)** associated with the expression, can be modified with [LOD functions](/reference/metric-function#lod-functions)
* The **window function** logic applied to the expression, can be modified with [window functions](/reference/metric-function#window-functions)

The context can be manipulated using a combination of [metric functions](/reference/metric-function). See the examples below for more clarity.

## Examples
Count number of male users with [where](/reference/where):
```aml
count(users.id) | where(users.gender == 'Male')
```

Sum of revenue with custom relationships:
```aml
sum(order_items.revenue) |
with_relationships(
    order_items.order_id > orders.id,
    order_items.country_id > countries.id
)
```

Total order values, regardless of dimensions, leveraging [LOD functions](/reference/metric-function#lod-functions):
```aml
sum(products.price * order_items.quantity) | exclude(order_items)
```

Running Total Orders by Month:
```aml
count(orders.id) | running_total(run: orders.created_at | month())
```

