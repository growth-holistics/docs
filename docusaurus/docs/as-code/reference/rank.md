---
title: 'rank'
---


:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
A window function that returns the rank of rows within a partition of a table. Tie values are assigned the same rank. The next rank in the sequence is not consecutive. E.g. 1, 1, 3, 4, 4, 6, ...

To get consecutive rank, use [dense_rank](/as-code/reference/dense_rank).

:::caution
Since `rank` ranks rows within the same table, it is only allowed to be used in a Row-Level Context, such as:
- [Dimension](/as-code/reference/type-dimension) definition. Which rank against all rows in the model.
- [Measure](/as-code/reference/type-measure) in an exploration. Which rank against all rows in the exploration.
- Inside functions that evaluate your expression against each row of a table, such as [select()](/as-code/reference/select), [filter()](/as-code/reference/filter), etc.
:::

**Syntax**
```jsx
rank(order: order_expr)
rank(order: order_expr, ..., partition: partition_expr, ...)
```

```jsx title="Examples"
rank(order: count(orders.id) | desc())
rank(order: count(orders.id), order: average(users.age))

// with partition
rank(order: count(orders.id), partition: orders.status)
```


**Input**
- `order` (**required**, **repeatable**): A field that is used for ordering. The order is default to ascending. The order can be set explicitly with `asc()` or `desc()`. E.g. `rank(order:
count(orders.id) | desc())`
- `partition` (**repeatable**, **optional**): A field that is used for partitioning the table. E.g. `rank(order: count(orders.id), partition: orders.status)`

**Output**

Rank of the current row within its partition (if no partition is specified, the whole table is considered as a single partition). If two rows are tied for a rank, each tied rows receives the same rank. The next rank in the sequence is not consecutive. E.g. 1, 1, 3, 4, 4, 6, ...

## Sample Usages
import SampleCode from '@site/src/components/SampleCode'

import { example1 } from './rank.js'

<SampleCode title="Rank top buyer by gender and age group" rawResult={example1} />

import { example2 } from './rank.js'

<SampleCode title="Rank top buyer by age group partition by gender" rawResult={example2} />

Using rank in a dimension definition is straight-forward. Remember that the rank is calculated against all rows in the model.

```jsx
dimension ranking_by_age {
  label: 'Rank By Age'
  type: 'number'
  hidden: false
  description: ''
  definition: @aql rank(order: users.age | desc()) ;;
}
```

import { example3 } from './rank.js'

You can see that users with the same age are assigned the same rank

<SampleCode title="Rank users by Age" rawResult={example3} />

You can also use it in `filter()` to filter out the top 10 users by age:

import { example4 } from './rank.js'

<SampleCode title="Filter top 1 Youngest Users" rawResult={example4} />
