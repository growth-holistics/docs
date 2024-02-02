---
title: 'where'
description: 'AQL Syntax: Apply filtering conditions to measure'
slug: '/as-code/reference/where'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
Apply condition(s) to modify the measure 

**Syntax**

```jsx
where(measure, condition, ...)
```

```jsx title="Examples"
where(count(orders.id), orders.status == 'delivered')

// with pipe
count(orders.id) | where(orders.status == 'delivered')

// multiple conditions
count(orders.id) | where(orders.status == 'delivered', orders.created_at matches @(last 7 days))
```

**Input**
- `measure`: An AQL measure expression.
- `condition` (**repeatable**): A condition that will be applied to the measure. A valid condition must be in following forms:
  - `dimension operator value`. E.g. `orders.status == 'delivered'`, `orders.created_at matches @(last 7 days)`
  - `dimension in [value1, value2, ...]`. E.g. `orders.status in ['delivered', 'cancelled']`
  - `dimension in table`. E.g. `orders.status in unique(orders.status) | where(orders.status != 'delivered')`
  - `dimension operator measure`. E.g. `users.age > avg(users.age)`

  :::info
  If multiple `condition` are provided, they are evaluated as a logical AND. For example, `where(orders.status == refunded', orders.is_cancelled)` is equivalent to `where(and(orders.status == refunded', orders.is_cancelled))`.
  :::

**Output**

New measured with filter applied

## Sample Usages

import SampleCode from '@site/src/components/SampleCode';

This expression below will evaluate and modify `count_orders` to only include those with `orders.status == 'delivered'`

import { example1 } from './where.js';

<SampleCode
  title="Count orders with status delivered"
  rawResult={example1}
/>

`where()` can also be applied to a pre-defined measure

import { example2 } from './where.js';

<SampleCode rawResult={example2} />


Using `where()` to create a semi-additive measure. For example, if you want to create a measure that only count orders that are created in the last day, you can use `where()` to apply the condition to the `count(orders.id)` measure:

import { example3 } from './where.js';

<SampleCode
  title="Count orders created in the last day"
  rawResult={example3}
/>

## FAQ 

<h4> What is the difference between <code>where()</code> vs <code>filter()</code> </h4> 

To understand when should you use `where()` or `filter()` to apply filtering condition to a transformation, please visit this document: [where vs filter](/as-code/reference/where-vs-filter)
