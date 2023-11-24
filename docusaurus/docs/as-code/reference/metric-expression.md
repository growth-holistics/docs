---
title: 'Metric Expressions'
---

Metric expressions are expressions that represent a reusable metric.

### Structure
```jsx
source_table_expression (optional)
| aggregation_function
| metric_function1 (optional)
| metric_function2 (optional)
| ...
```
A metric expression needs to contain at least one [aggregation function](/as-code/reference/aggregator-functions) combined with an optional [source table expression](/as-code/reference/metric-expression#source-table-expression) and an optional [context](/as-code/amql/aql-concepts-context), which are usually a combination of [metric functions](/as-code/reference/metric-function).

### Source table expression
A source [table expression](/as-code/reference/table-expression) is only required if the aggregation function **aggregates data from multiple models** and you want to **explicitly set the model to aggregate from**.

For examples:

```jsx
// counts number of users from users table
count(users.id)

// same as above and thus the source table expression can be omitted
users | count(users.id)

// count number of times an user placed an order
orders | count(users.id)
```

Another use case is [nested aggregation](/as-code/amql/level-of-detail#use-case-2-involving-a-higher-lod---nested-aggregation) where you want to aggregate on an already agregated measure. For example:

Given an existing measure:
```jsx
Model users {
    // Average order value of a user
    measure aov {
      definition: @aql
        sum(order_items, order_items.quantity * products.price) * 1.0 
          / count_distinct(orders.id)
      ;;
  }
}
```

You can create a new nested aggregation like this
```jsx
// Max of average order value of a user
users | group(users.id) | select(user_aov: users.aov) | max()
```

### Context
Every metric expression has a corresponding context, which includes the followings:
* The condition applied to the expression
* The relationship structure defined in the dataset where the expression is located
* The [level of detail](/as-code/amql/level-of-detail) associated with the expression
* The window function logic applied to the expression

The context can be manipulated using a combination of [metric functions](/as-code/reference/metric-function). See the examples below for more clarity.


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
