---
title: 'group'
description: 'AQL Syntax: Group data into one or multiple dimensions'
---


:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
```jsx
group(table, field1, field2, [,...])
```

 Group data into one or multiple dimensions. The recommended way to use `group()` is to combine it with other aggregation functions to calculate nested aggregation. This is a powerful tool to compute complex analytic results. In SQL, achieving these type of computations typically involves a set of [CTE](https://www.postgresql.org/docs/current/queries-with.html)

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
      <td>field</td>
      <td>Field to be retrieved from model reference or from previous expression</td>
    </tr>
  </tbody>
</table>

## Return values 
A `Table` object that contains the grouped data

## Examples

Use `group()` to calculate a measure of *Maximum of the Average Sales per Representative*. In exploration, you can slice and dice across other dimensions with this measure to achieve more complex analytical results.

```jsx
measure max_avg_sales_per_rep {
  label: 'Max Average Sales Per Rep'
  type: 'number'
  definition: @aql group(deals, deals.rep)| max(avg(deals.value)) ;;
}
```

To enhance code reusability and modularity, you can also pre-define the inner measure `avg(deals.amount)` and refer to it within your nested aggregation

```jsx
measure avg_deals_value {
  label: 'Average Deals Value'
  type: 'number'
  definition: @aql avg(deals.value) ;;
}

measure max_avg_sales_per_rep {
  label: 'Max Average Sales Per Rep'
  type: 'number'
  definition: @aql group(deals, deals.rep)| max(avg_deals_value) ;;
}
```