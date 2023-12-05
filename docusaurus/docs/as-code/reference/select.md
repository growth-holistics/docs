---
title: 'select'
description: 'AQL Syntax: Retrieves one or multiple fields'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
Retrieves one or multiple fields selected from a model. In AQL, the `select()` function serves as an intermediate step for subsequent transformations

**Syntax**
```jsx
select(table, field)
```


**Input**

- *table*: A model reference or the returned value from a previous expression
- *field* (repeated): Field to be retrieved from model reference or from previous expression

**Output**

New table with selected fields

## Examples


Using `select()` in [table expression](/as-code/reference/table-expression.md) return a results in table form

```jsx
order_items | select(
  country.name, 
  product.name,
  order_items.quantity * order_items.price
)
```

`select()` can also be used to derive a measure 

```jsx
order_items | select(value: order_items.quantity * order_items.price) | sum(value)
```


