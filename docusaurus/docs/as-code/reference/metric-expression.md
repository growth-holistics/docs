---
title: 'Metric Expressions'
---

Metric expressions are expressions that represent a reusable metric.

### Structure
A metric expression needs to contain at least one [aggregation function](/as-code/reference/aggregator-functions) combined with optional [context](/as-code/amql/aql-concepts-context), which are usually a combination of [metric functions](/as-code/reference/metric-function).

### Examples
Count number of users:
```jsx
count(users.id)
```

Count number of male users with [where](/as-code/reference/macros/where):
```jsx
count(users.id) | where(users.gender == 'Male')
```

Cross-model metric:
```jsx
sum(products.price * order_items.quantity)
```

Total order values, regardless of dimensions, leveraging [LOD functions](/as-code/reference/metric-function#lod-functions):
```jsx
sum(products.price * order_items.quantity) | exclude(order_items)
```
