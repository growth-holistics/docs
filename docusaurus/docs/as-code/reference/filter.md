---
title: 'filter'
description: 'AQL Syntax: Extract the records that match the conditions'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::
:::warning NOTE
When dealing with aggregation expressions or measures that result in single scalar values upon rendering, it is important to note that `filter()` cannot be directly applied. In such cases, a recommended approach is to use `where()` to modify the original aggregation expression
:::


## Definition 
Apply one or multiple conditions on a table and return another table

**Syntax**
```jsx
filter(table, condition)
```



**Input**
- *table*: A model reference or the returned value from a previous expression
- *condition* (repeated): A logical expression to filter out undesired data

**Output**

New table with filter(s) applied 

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