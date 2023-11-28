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
 Group data into one or multiple dimensions. `group()` can be used to combine it with other aggregation functions to perform nested aggregation. In SQL, achieving these type of computations typically involves a set of [CTE](https://www.postgresql.org/docs/current/queries-with.html)

**Syntax**
```jsx
group(table, field)
```


**Input**
- *table*: A model reference or the returned value from a previous expression
- *field* (repeated): Field to be retrieved from model reference or from previous expression

**Output**

New table with grouped data

## Examples

Use `group()` to calculate a nested aggregation measure *Maximum of the Average Sales per Representative*.

```jsx
measure max_avg_sales_per_rep {
  ...
  definition: @aql group(deals, deals.rep)| avg(deals.value) | max() ;;
}
```