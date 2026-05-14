---
title: previous
description: >
  AQL Window Function: A window function that returns the value of the previous
  row at an offset relative to the current row.
slug: '/reference/aql/previous'
---

:::tip Knowledge Checkpoint
Readings that will help you understand this documentation better:
- [Window Functions Overview](/reference/aql/window-function)
:::

## Definition
A window function that returns the value of the previous row at an offset relative to the current row.

**Syntax**
```aml
previous(expr, offset, order: order_expr, ...)
previous(expr, offset, order: order_expr, ...)
previous(expr, offset, order: order_expr, ..., reset: partition_expr, ...)
previous(expr, offset, order: order_expr, ..., partition: partition_expr, ...)
```

```aml title="Examples"
previous(count(users.id), order: count(users.id) | desc())
previous(count(users.id), 2, order: users.created_at | month())
previous(count(users.id), 4, order: users.created_at | month(), reset: users.gender)

// Axis-aware examples
previous(revenue, order: 'rows')                          // Previous row value
previous(revenue, 2, order: 'columns', partition: 'rows') // Two columns back within each row
previous(sales, order: 'x_axis' | desc())                 // Previous value in reverse order
```


**Input**
- `expr` (**required**): An expression of the value
- `offset` (**optional**): The offset of the previous row relative to the current row. If not specified, the default value is 1.
- `order` (**required**, **repeatable**): A field that is used for ordering. The order defaults to ascending. The order can be set explicitly with `asc()` or `desc()`. You can also use [axis references](/reference/aql/window-function#axis-aware-window-functions):
  - `'rows'` or `'x_axis'`: Order by dimensions mapped to rows/x-axis
  - `'columns'` or `'legend'`: Order by dimensions mapped to columns/legend
  - Axis references can be modified with `asc()` or `desc()`: `order: 'rows' | desc()`
  :::warning
  If the specified order does not uniquely identify rows, the result of the function can be non-deterministic. For example, if you use `order: users.age`, and there are multiple users with the same age in the same partition, the result can be unexpected.
  :::
- `partition` or `reset` (**repeatable**, **optional**): A field that is used for partitioning the table. You can also use [axis references](/reference/aql/window-function#axis-aware-window-functions) like `'rows'`, `'columns'`, `'x_axis'`, or `'legend'`. If partitions are not specified:
  - If `order` is specified, the table will be partitioned by all other grouping columns.
  - If `order` is not specified, the table will be considered as a single partition.

**Output**

The value of the previous row in a offset relative to the current row.

## Sample Usages {#sample-usages}
import SampleCode from '@site/src/components/SampleCode'

The most common use case for `previous` is to calculate the difference between the current row and the previous row. For example, to calculate the difference in sales between the current year and the previous year:

import { example1 } from './previous.js'

<SampleCode title="Difference in Sales between Current Year and Previous Year" rawResult={example1} />

:::caution
`previous` works at the row level so it will return the previous row regardless if it actually is the previous year or not. You can see in the example above that _diff is equal 997 for 2022 because the previous row is 2020, not 2021.

If you work with time series data, please consider using [relative_period](/reference/aql/relative_period) instead.
:::

## See also

- [`next()`](/reference/aql/next)
- [`first_value()`](/reference/aql/first_value)
- [`last_value()`](/reference/aql/last_value)
- [Window Functions](/reference/aql/window-function)
