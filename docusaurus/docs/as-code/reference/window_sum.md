---
title: window_sum
---
:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
A window aggregation function that returns the sum of rows in a range relative to the current row.

**Syntax**
```jsx
window_sum(agg_expr)
window_sum(agg_expr, order: order_expr, ...)
window_sum(agg_expr, range, order: order_expr, ...)
window_sum(agg_expr, range, order: order_expr, ..., reset: partition_expr, ...)
window_sum(agg_expr, range, order: order_expr, ..., partition: partition_expr, ...)
```

```jsx title="Examples"
window_sum(count(users.id))
window_sum(count(users.id), order: count(users.id) | desc())
window_sum(count(users.id), -2..2, order: users.created_at | month())
window_sum(count(users.id), order: users.created_at | month(), reset: users.gender)
```


**Input**
- `agg_expr` (**required**): An aggregation expression to be summed.
- `range` (**optional**): A range of rows to include in the sum. Negative values indicate rows before the current row, and positive values indicate rows after the current row, while 0 indicates the current row. If the beginning or end of the range is not specified, the range will include all rows from the beginning or end of the table. By default, if the range is not specified:
  - If `order` is specified, the range is `..0` (from the first row to the current row).
  - If `order` is not specified, the range is `..` (from the first row to the last row).
- `order` (**required**, **repeatable**): A field that is used for ordering. The order is default to ascending. The order can be set explicitly with `asc()` or `desc()`.
  :::warning
  If the specified order does not uniquely identify rows, the result of the function can be non-deterministic. For example, if you use `order: users.age`, and there are multiple users with the same age in the same partition, the result can be unexpected.
  :::
- `partition` (**repeatable**, **optional**): A field that is used for partitioning the table. Alias: `reset`. If partitions are not specified:
  - If `order` is specified, the table will be partitioned by all other grouping columns.
  - If `order` is not specified, the table will be considered as a single partition.

**Output**

The sum of the current row and the rows within the specified range.

## Sample Usages {#sample-usages}

import SampleCode from '@site/src/components/SampleCode'

import { example1 } from './window_sum.js'

<SampleCode title="Running Sum of Count over Order Status" rawResult={example1} />

Notice that it automatically resets the sum when the gender changes. This is because we only specify `order` and thus `reset` defaults to `gender`. If you want it to not reset, you can order by both `gender` and `status`.

import { example2 } from './window_sum.js'

<SampleCode title="Running Sum of Count over Gender and Order Status" rawResult={example2} />

By default, the range is `..0` (from the first row to the current row). Thus if we want to sum all rows, we can use `..` for the range. And since we are not using relative range, we can omit the `order:` parameter.

import { example3 } from './window_sum.js'

<SampleCode title="Total Count of Users with percentage" rawResult={example3} />
