---
title: 'filter'
description: 'AQL Syntax: Extract the records that match the conditions'
---

:::info
This is part of our beta expression language AQL. 
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533). 
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::
---
```jsx
filter(table_expression, condition_clause [,...])
```

Apply one or multiple condition clauses on a `table_expression` and return another `table_expression` to extract the records that match the specified conditions. `filter()` can be placed before or after a transformation 

:::warning
`filter()` cannot be applied directly on scalar values. Scalar values refer to metrics or measures that have been defined, or aggregations that result in a single value. Instead, consider using `where()` to filter scalar values or defined measure. 
:::


*Parameters*: 

- **table_expression**: Indicates a model reference or the returned value of a  `table_expression`  from a previous expression. This can also be passed using pipe `|` 
- **condition_clause**: An `operator` expression to filter out undesired records

*Returns*: `table_expression`

---
*Examples*:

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