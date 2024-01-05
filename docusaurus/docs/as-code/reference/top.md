---
title: 'top'
description: 'AQL Syntax: To return top rows'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
Find the top N values of a [dimension](/as-code/reference/type-dimension), based on specified measures. The top rows are determined by the specified measures, in descending order. Default to use 'skip' logic, which is the same as the [rank](/as-code/reference/rank) function. To use 'dense' logic, use the `logic: 'dense'` parameter.

**Syntax**
```jsx
top(n, dimension, by: measure_expr, ...)
top(n, dimension, by: measure_expr, ..., logic: logic)
```

```jsx title="Examples"
top(10, users.name, by: count(orders.id)) // -> Table(users.name)
top(10, users.name, by: count(orders.id), by: average(users.age)) // -> Table(users.name)
top(10, users.name, by: count(orders.id), logic: 'dense') // -> Table(users.name)
```

**Input**
- `n` (**required**): The number of top values to return.
- `dimension` (**required**): A fully-qualified reference to a dimension. The output table will have one row for each top value of the specified dimension.
- `by` (**repeatable**, **required**): A measure that is used for ranking. The top rows are determined by the specified measure, in descending order. E.g. `top(10, users.name, by: count(orders.id))`
- `logic` (**optional**): The logic to use for ranking. Default to **'skip'**. To use 'dense' logic, use `logic: 'dense'`. E.g. `top(10, users.name, by: count(orders.id), logic: 'dense')`


**Output**

A new table with one row for each top value of the specified dimension.

## Sample Usages

import SampleCode from '@site/src/components/SampleCode';

import { example1 } from './top.js';

<SampleCode title="Top 5 users by Number of Orders" rawResult={example1} />

Notice that the their are 6 users in the top 5 because there are users with the same number of orders.

Using dense rank logic would return even more users because their rank is consecutive. E.g. The users below the 2 top-1 users would be ranked 2 instead of skipping to 3.

import { example2 } from './top.js';

<SampleCode title="Top 5 users by Number of Orders using Dense Rank" rawResult={example2} />

Top is especially useful when used with [where](/as-code/reference/macros/where) to filter measure to only include the top values.

import { example3 } from './top.js';

<SampleCode title="Total Orders of the top 5 Users by Number of Orders" rawResult={example3} />

You can also use it for nested aggregation, such as finding the top 5 users by number of orders, then finding the average age of those users. (Note: `orders.value` is a measure)

import { example4 } from './top.js';

<SampleCode title="Average Value of the top 5 Users by Number of Orders" rawResult={example4} />
