---
title: 'select'
description: 'AQL Syntax: Retrieves one or multiple fields'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

---

```jsx
select(table_expression, select_expression [,...])
```

Retrieves one or multiple fields selected from a model. In AQL, the `select()` function serves as an intermediate step for subsequent transformations. For example, it can be combined with an aggregation function to define a measure

*Parameters:*

- **table_expression**: Indicates a model reference or the returned value of a  `table_expression`  from a previous expression. This can also be passed using pipe `|`
- **select_expression**: Indicates a field that you want to retrieve from, it can be either `field_reference` or `named_column_definition`

*Returns*: `table_expression`

---
*Examples*:

The `select()` function can be utilized in several ways. The simplest form of `select()` is to use it along with an aggregation function, such as using `sum()` to calculate the total sales on the `order_items` table.

```jsx
measure total_sales {
  label: 'Total Sales'
  type: 'number'
  definition: @aql select(order_items, quantity * price) | sum() ;;
}
```

You also have the option to passing the first argument of `select()` by using pipe `|` operator.

```jsx
measure total_sales {
  label: 'Total Sales'
  type: 'number'
  definition: @aql order_items | select(quantity * price) | sum() ;;
}
```