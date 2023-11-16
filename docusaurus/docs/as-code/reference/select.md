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
```jsx
select(table, field1, field2, [,...])
```

Retrieves one or multiple fields selected from a model. In AQL, the `select()` function serves as an intermediate step for subsequent transformations. For example, it can be combined with an aggregation function to define a measure

## Parameter

<table>
  <thead>
    <tr>
      <th>Param</th>
      <th>Definition</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>table</td>
      <td>Indicates a model reference or the returned value from a previous expression. This can also be passed using pipe <code>|</code></td>
    </tr>
    <tr>
      <td>field</td>
      <td>Field to be retrieved from model reference or from previous expression</td>
    </tr>
  </tbody>
</table>

## Return values
A `Table` object that contains the selected fields. 

## Examples

The `select()` function can be utilized in several ways. The simplest form of `select()` is to use it along with an aggregation function, such as using `sum()` to calculate the total sales on the `order_items` table.

```jsx
measure total_sales {
  label: 'Total Sales'
  type: 'number'
  definition: @aql select(order_items, value: quantity * price) | sum(value) ;;
}
```

You also have the option to passing the first argument of `select()` by using pipe `|` operator.

```jsx
measure total_sales {
  label: 'Total Sales'
  type: 'number'
  definition: @aql order_items | select(value: quantity * price) | sum(value) ;;
}
```