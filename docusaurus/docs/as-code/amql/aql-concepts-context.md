---
title: 'Metric Context'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::


## Introduction
You will encounter this term multiple times across our documents. Context encapsulates the necessary information to evaluate an expression, like the dimensions, relationships, and the filter condition that should be applied to the calculation…
    
For example:

<img alt="context-01" title="" src="https://cdn.holistics.io/docs/context-01.png" width="2000" height="969" />

This expression uses two different contexts to create a ratio measure.

## Types of Metric Context

Here are the list of metric context types:
* The **condition** applied to the expression, can be modified with [where](/as-code/reference/where) function
* The **relationship structure** defined in the dataset where the expression is located, can be modified with [with_relationships](/as-code/reference/with-relationships) function
* The **[level of detail](/as-code/amql/level-of-detail)** associated with the expression, can be modified with [LOD functions](/as-code/reference/metric-function#lod-functions)
* The **window function** logic applied to the expression, can be modified with [window functions](/as-code/reference/metric-function#window-functions)

The context can be manipulated using a combination of [metric functions](/as-code/reference/metric-function). See the examples below for more clarity.

## Examples
Count number of male users with [where](/as-code/reference/where):
```jsx
count(users.id) | where(users.gender == 'Male')
```

Sum of revenue with custom relationships:
```jsx
sum(order_items.revenue) |
with_relationships(
    order_items.order_id > orders.id,
    order_items.country_id > countries.id
)
```

Total order values, regardless of dimensions, leveraging [LOD functions](/as-code/reference/metric-function#lod-functions):
```jsx
sum(products.price * order_items.quantity) | exclude(order_items)
```

Running Total Orders by Month:
```jsx
count(orders.id) | running_total(run: orders.created_at | month())
```

