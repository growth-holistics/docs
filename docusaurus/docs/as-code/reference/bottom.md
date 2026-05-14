---
title: 'bottom'
description: 'AQL Syntax: To return bottom rows'
slug: '/reference/aql/bottom'
---

## Definition
Find the bottom N values of a [dimension](/reference/aql/type-dimension), based on specified measures. The bottom rows are determined by the specified measures, in ascending order. Default to use 'skip' logic, which is the same as the [rank](/reference/aql/rank) function. To use 'dense' logic, use the `logic: 'dense'` parameter.

**Syntax**
```aml
bottom(n, dimension, by: measure_expr, ...)
bottom(n, dimension, by: measure_expr, ..., logic: logic)
```

```aml title="Examples"
bottom(10, users.name, by: count(orders.id)) // -> Table(users.name)
bottom(10, users.name, by: count(orders.id), by: average(users.age)) // -> Table(users.name)
bottom(10, users.name, by: count(orders.id), logic: 'dense') // -> Table(users.name)
```

**Input**
- `n` (**required**): The number of bottom values to return.
- `dimension` (**required**): A fully-qualified reference to a dimension. The output table will have one row for each bottom value of the specified dimension.
- `by` (**repeatable**, **required**): A measure that is used for ranking. The bottom rows are determined by the specified measure, in ascending order. E.g. `bottom(10, users.name, by: count(orders.id))`
- `logic` (**optional**): The logic to use for ranking. Default to **'skip'**. To use 'dense' logic, use `logic: 'dense'`. E.g. `bottom(10, users.name, by: count(orders.id), logic: 'dense')`


**Output**

A new table with one row for each bottom value of the specified dimension.

## Sample Usages

import SampleCode from '@site/src/components/SampleCode';

import { example1 } from './bottom.js';

<SampleCode title="Bottom 5 users by Number of Orders" rawResult={example1} />

Notice that the their are 6 users in the bottom 5 because there are users with the same number of orders.

Using dense rank logic would return even more users because their rank is consecutive. E.g. The users below the 2 bottom-1 users would be ranked 2 instead of skipping to 3.

import { example2 } from './bottom.js';

<SampleCode title="Bottom 5 users by Number of Orders using Dense Rank" rawResult={example2} />

Bottom is especially useful when used with [where](/reference/aql/where) to filter measure to only include the bottom values.

import { example3 } from './bottom.js';

<SampleCode title="Total Orders of the bottom 5 Users by Number of Orders" rawResult={example3} />

You can also use it for nested aggregation, such as finding the bottom 5 users by number of orders, then finding the average age of those users. (Note: `orders.value` is a measure)

import { example4 } from './bottom.js';

<SampleCode title="Average Value of the bottom 5 Users by Number of Orders" rawResult={example4} />

## See also

- [`top()`](/reference/aql/top)
- [`group()`](/reference/aql/group)
- [`rank()`](/reference/aql/rank)
- [Pipe operator](/reference/aql/operator#pipe)
