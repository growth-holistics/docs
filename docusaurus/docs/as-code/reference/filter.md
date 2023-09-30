---
title: 'filter'
description: 'AQL Syntax: Extract the records that match the conditions'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::


## Definition 
```jsx
filter(table, condition1, condition2, [,...])
```

Apply one or multiple condition clauses on a `table_expr` and return another `table_expr` to extract the records that match the specified conditions. `filter()` can be placed before or after a transformation

:::warning NOTE
When dealing with aggregation expressions or measures that result in single scalar values upon rendering, it is important to note that `filter()` cannot be directly applied. In such cases, a recommended approach is to use `where()` to modify the original aggregation expression
:::


## Parameters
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
      <td>condition</td>
      <td>A logical expression to filter out undesired data</td>
    </tr>
  </tbody>
</table>

## Returns 
A `Table` object with filter(s) applied on

---
## Examples

Calculate total orders in Vietnam

```jsx
measure total_sales_in_vietnam {
  type: 'number'
  definition: @aql
    orders
      | filter(country.name == 'Viet Nam')
      | select(orders.amount)
      | sum()
  ;;
}
```

`filter()` can also be applied after a transformation, e.g. after `select()`

```jsx
measure total_sales_in_vietnam {
  type: 'number'
  definition: @aql
    orders
      | select(orders.amount)
      | filter(country.name == 'Viet Nam')
      | sum()
  ;;
}
```