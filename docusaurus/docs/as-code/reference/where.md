---
title: 'where'
description: 'AQL Syntax: Apply filtering conditions to measure'
slug: '/as-code/reference/where'
---

## Definition
Apply condition(s) to modify a measure/metric.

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

## When not to use `where()`?

Sometimes you want to filter an arbitrary expression that haven't been explicitly defined as a dimension yet. For example, you want to know which country has at least 100,000 users who have placed at least 1 order:

```jsx
orders
| group(orders.country)
| select(orders.country, users_count: count_distinct(orders.user_id))
// This will error
| where(users_count >= 100000) // `where` here will be invalid
```

In this case, `where()` cannot be used, because by definition, `where()` have to filter on an existing dimension of `orders`, while the field `users_count` is an aggregation that has not been defined and calculated before. You can use `filter()` function instead.

```jsx
orders
| group(orders.country)
| select(orders.country, users_count: count_distinct(orders.user_id))
// highlight-next-line
| filter(users_count >= 100000) // `filter` works here because it acts on table 
```
## FAQ 

### What is the difference between `where()` vs `filter()`

To understand when should you use `where()` or `filter()` to apply filtering condition to a transformation, please visit this document: [where vs filter](/as-code/reference/where-vs-filter)

### I can't apply `where()` to a dimensionalized measure?

`where()` cannot be applied to a dimension. If you want to dimensionalize a measure (i.e turning a measure into a dimension), and you want to apply `where()` to the resulting dimension, **don't do this**:

```tsx
// DON't do this
dimension dimesionalized_measure {
    // ... 
    definition: @aql min(orders.created_at | month()) | dimensionalize(users.id);;
}

dimension another_dimension {
  // ...
    definition: @aql dimesionalized_measure | where(orders.country == 'Vietnam');; 
}

```

If you do this, you won't get the desired result.

Instead, **do this**:

```
dimension dimesionalized_measure {
    // ... 
    definition: @aql min(orders.created_at | month()) | where(orders.country == 'Vietnam') | dimensionalize(users.id);;
}
```