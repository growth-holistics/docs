---
title: 'eval'
description: 'AQL Syntax: create a new context'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

:::tip Knowledge Checkpoint
This documentation assumes you are familiar with the following concepts:
- [Expression](/as-code/reference/expression)
- [Context](/as-code/amql/aql-concepts-context)
- [Level of Details](/as-code/amql/level-of-detail)
:::

### Definition

```jsx
eval(expression, context modifier(s)) -> expression
```

`eval()` function will create a new **context** with the **context modifier(s)** applied, and then evaluate the **expression** within the newly created context.

*Parameters*:
- expression: a valid AQL expression
- context modifier(s): can be `keep`, `keep_grain`, `exclude`, `exclude_grain`, `of_all`...

*Returns:*
A new expression

---
### Examples

Let’s say you want to calculate the percentage of sales contributed by each country in your E-commerce business.

<img src="https://cdn.holistics.io/docs/percent-of-total-tbl.png" alt="Percent of total" width="500"></img>

You will need to:

- Sum the order values grouped by country
- Divide the sum of each country by the total order value across all countries

Below is the formula for the `percent_of_total` measure that follow the logic above:

```jsx
measure percent_of_total {
	definition: @aql
		sum(orders.order_value) / eval(sum(orders.order_value), exclude(orders.country))
}
```

Technically, the `eval()` function will create a new aggregation context for the `sum(orders.order_value)` expression. This new context excludes `orders.country` dimension, which allows the sum to be calculated over all countries.

For more information about context modifiers, you can refer to the following docs:

- [keep, keep_grains](/as-code/reference/macros/keep)
- [exclude, exclude_grains, of_all](/as-code/reference/macros/exclude)

For a detailed example of how to use `eval()` in a real use case, please check out the [Percent of Total](/as-code/guides/aql-percent-of-total) guide.
