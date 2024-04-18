---
title: next
---
:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
A window function that returns the value of the next row in a offset relative to the current row.

:::caution
Since `next` finds rows within the same table, it is only allowed to be used in a Row-Level Context, such as:
- [Dimension](/as-code/reference/type-dimension) definition. Which find in all rows in the model.
- [Measure](/as-code/reference/type-measure) in an exploration. Which find in all rows in the exploration.
- Inside functions that evaluate your expression against each row of a table, such as [select()](/as-code/reference/select), [filter()](/as-code/reference/filter), etc.
:::

**Syntax**
```jsx
next(expr)
next(expr, offset, order: order_expr, ...)
next(expr, offset, order: order_expr, ...)
next(expr, offset, order: order_expr, ..., reset: partition_expr, ...)
next(expr, offset, order: order_expr, ..., partition: partition_expr, ...)
```

```jsx title="Examples"
next(count(users.id))
next(count(users.id), order: count(users.id) | desc())
next(count(users.id), 2, order: users.created_at | month())
next(count(users.id), 4, order: users.created_at | month(), reset: users.gender)
```


**Input**
- `expr` (**required**): An expression of the value
- `offset` (**optional**): The offset of the next row relative to the current row. If not specified, the default value is 1.
- `order` (**required**, **repeatable**): A field that is used for ordering. The order is default to ascending. The order can be set explicitly with `asc()` or `desc()`.
  :::warning
  If the specified order does not uniquely identify rows, the result of the function can be non-deterministic. For example, if you use `order: users.age`, and there are multiple users with the same age in the same partition, the result can be unexpected.
  :::
- `partition` (**repeatable**, **optional**): A field that is used for partitioning the table. Alias: `reset`. If partitions are not specified:
  - If `order` is specified, the table will be partitioned by all other grouping columns.
  - If `order` is not specified, the table will be considered as a single partition.

**Output**

The value of the next row in a offset relative to the current row.

## Sample Usages

Please refer to the sample usages in [previous](/as-code/reference/previous#sample-usages).
