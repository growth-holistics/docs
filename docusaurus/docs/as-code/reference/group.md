---
title: 'group'
description: 'AQL Syntax: Group data into one or multiple dimensions'
---


:::info
This is part of our beta expression language AQL. 
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533). 
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

---

```jsx
group(table_expression, select_expression [,...])
```

 `group()` helps group data into one or multiple dimensions. The recommended way to use `group()` is to combine it with other aggregation functions to calculate nested aggregation. This is a powerful tool to compute complex analytic results. In SQL, achieving these type of computations typically involves a set of [CTE](https://www.postgresql.org/docs/current/queries-with.html) 

*Parameters*:
- **table_expression**: Indicates a model reference or the returned value of a  `table_expression`  from a previous expression. This can also be passed using pipe `|` 
- **select_expression**: Indicates a field that you want to retrieve from, it can be either `field_reference` or `named_column_definition`

*Returns*: `table_expression`

---
*Examples*:

Use `group()` to calculate a measure of *Maximum of the Average Sales per Representative*. In exploration, you can slice and dice across other dimensions with this measure to achieve more complex analytical results.

```jsx
measure max_avg_sales_per_rep {
	label: 'Max Average Sales Per Rep'
	type: 'number'
	definition: @aql 
		group(deals, deals.rep)| max(avg(deals.value))
;;
}
```

To enhance code reusability and modularity, you can also pre-define the inner measure `avg(deals.amount)` and refer to it within your nested aggregation

```jsx
measure avg_deals_value {
	label: 'Average Deals Value'
	type: 'number'
	definition: @aql avg(deals.value)
}

measure max_avg_sales_per_rep {
	label: 'Max Average Sales Per Rep'
	type: 'number'
	definition: @aql 
		group(deals, deals.rep)| max(avg_deals_value)
;;
}
```