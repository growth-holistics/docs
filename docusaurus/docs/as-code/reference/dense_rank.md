---
title: 'dense_rank'
description: >
  AQL Window Function: A window function that returns the rank of rows within a
  partition of a table. Tie values are assigned the same rank. The next rank in
  the sequence is consecutive. E.g. 1, 1, 2, 3, 3, 4, ...
slug: '/reference/aql/dense_rank'
---

:::tip Knowledge Checkpoint
Readings that will help you understand this documentation better:
- [Window Functions Overview](/reference/aql/window-function)
:::

## Definition
A window function that returns the rank of rows within a partition of a table. Tie values are assigned the same rank. The next rank in the sequence is consecutive. E.g. 1, 1, 2, 3, 3, 4, ...

To return non-consecutive rank, use [rank](/reference/aql/rank).

**Syntax**
```aml
dense_rank(order: order_expr)
dense_rank(order: order_expr, ..., partition: partition_expr, ...)
```

```aml title="Examples"
dense_rank(order: count(orders.id) | desc())
dense_rank(order: count(orders.id), order: average(users.age))

// with partition
dense_rank(order: count(orders.id), partition: orders.status)

// Axis-aware examples
dense_rank(order: 'rows')                              // Dense rank by row order
dense_rank(order: 'columns' | desc())                  // Dense rank by column order (descending)
dense_rank(order: revenue | desc(), partition: 'rows') // Dense rank within each row
```


**Input**
- `order` (**required**, **repeatable**): A field that is used for ordering. The order defaults to ascending. The order can be set explicitly with `asc()` or `desc()`. You can also use [axis references](/reference/aql/window-function#axis-aware-window-functions):
  - `'rows'` or `'x_axis'`: Order by dimensions mapped to rows/x-axis
  - `'columns'` or `'legend'`: Order by dimensions mapped to columns/legend
  - E.g. `dense_rank(order: count(orders.id) | desc())` or `dense_rank(order: 'rows')`
- `partition` (**repeatable**, **optional**): A field that is used for partitioning the table. You can also use [axis references](/reference/aql/window-function#axis-aware-window-functions) like `'rows'`, `'columns'`, `'x_axis'`, or `'legend'`. E.g. `dense_rank(order: count(orders.id), partition: orders.status)` or `dense_rank(order: revenue, partition: 'rows')`

**Output**

Rank of the current row within its partition (if no partition is specified, the whole table is considered as a single partition). If two rows are tied for a rank, each tied rows receives the same rank. The next rank in the sequence is consecutive. E.g. 1, 1, 2, 3, 3, 4, ...

## Sample Usages
import SampleCode from '@site/src/components/SampleCode'

import { example1 } from './dense_rank.js'

<SampleCode title="Rank top buyer by gender and age group" rawResult={example1} />

import { example2 } from './dense_rank.js'

<SampleCode title="Rank top buyer by age group partition by gender" rawResult={example2} />

Using rank in a dimension definition is straight-forward. Remember that the rank is calculated against all rows in the model.

```aml
dimension ranking_by_age {
  label: 'Rank By Age'
  type: 'number'
  hidden: false
  description: ''
  definition: @aql dense_rank(order: users.age | desc()) ;;
}
```

import { example3 } from './dense_rank.js'

<SampleCode title="Rank users by Age" rawResult={example3} />

You can also use it in `filter()` to filter out the top 10 users by age:

import { example4 } from './dense_rank.js'

<SampleCode title="Filter top 1 Youngest Users" rawResult={example4} />

## See also

- [`rank()`](/reference/aql/rank) — same value gets same rank, but next rank skips ahead
- [`percent_rank()`](/reference/aql/percent_rank)
- [`ntile()`](/reference/aql/ntile)
- [Window Functions](/reference/aql/window-function)
