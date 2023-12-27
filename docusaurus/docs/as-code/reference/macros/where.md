---
title: 'where'
description: 'AQL Syntax: Apply filtering conditions to measure'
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
where(measure, condition)
```

**Input**
- *measure*: An AQL measure 
- *condition* (repeated): Condition that is applied to original measure

**Output**

New measured with filter applied

## Examples
This expression below will evaluate and modify `count_orders` to only include those with `orders.stauts == 'delivered'`
```jsx
count(orders.id) | where(orders.status == 'delivered')
```

`where()` can also be applied to a pre-defined measure

```jsx
orders.count_orders | where(orders.status == 'delivered')
```

Apply `where()` with multiple conditions 
```jsx
orders.count_orders | where(
    orders.status == 'delivered',
    orders.created_at match @(last 7 days),
    country.continent == 'Asia', 
  )
```

## FAQ 

<h4> What is the difference between <code>where()</code> vs <code>filter()</code> </h4> 

To understand when should you use `where()` or `filter()` to apply filtering condition to a transformation, please visit this document: [where vs filter](/as-code/reference/macros/where-vs-filter)
