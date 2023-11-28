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

The `select()` function can be utilized in several ways. The simplest form of `select()` is to use it along with an aggregation function, such as using `sum()` to calculate the total sales on the `order_items` table.

```jsx
select(order_items, value: quantity * price) | sum(value)
```

You also have the option to passing the first argument of `select()` by using pipe `|` operator.

```jsx
order_items | select(value: quantity * price) | sum(value)
```