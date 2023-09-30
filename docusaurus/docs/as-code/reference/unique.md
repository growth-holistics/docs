---
title: 'unique'
description: 'AQL Syntax: To return unique values'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
```jsx
unique(table, field1, field2, [,...])
```

Return a set of unique values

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
A `Table` object with unique values

## Examples

De-duplicate records from a large transaction table before performing aggregation


```jsx
measure total_sales {
  label: 'Total Sales'
  type: 'number'
  definition: @aql
    unique(order_items, id)
    | select(order_items, quantity * price)
    | sum()
  ;;
}
```

Count unique combinations of product and country

```jsx
measure count_country_product {
  label: 'Count Country Product'
  type: 'number'
  definition: @aql unique(order_items, country_id, product_id) | count() ;;
}
```