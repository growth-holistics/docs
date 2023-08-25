---
title: 'unique'
description: 'AQL Syntax: To return unique values'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::
---
```jsx
unique(table_expr, select_expr [,...])
```

Return a set of unique values

*Parameters*:

- **table_expr**: Indicates a model reference or the returned value of a  `table_expression`  from a previous expression. This can also be passed using pipe `|`
- **select_expr**: Indicates a field that you want to retrieve from, it can be either `field_reference` or `named_column_definition

*Returns*: `table_expr`

---
*Examples*:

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