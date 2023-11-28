---
title: 'exclude'
description: 'AQL syntax: evaluate expression without certain dimensions or grains'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
The macro `exclude()` is used when you want your measure to **not be evaluated against certain dimensions/grains**, even when that dimension/grain is present during exploration. All filters applied on the excluded dimensions are also ignored.

This is useful when you mix an aggregation of a lower grain with a higher grain, like when calculating [Percent of Total](/as-code/guides/aql-percent-of-total)

**Syntax**
:::tip
`exclude_grains()`, `of_all()` are aliases of `exclude()`
:::
```jsx
exclude(measure, model, dimension)
```

**Input**
- *measure*: An AQL measure 
- *model* (optional, repeated): The model that you want to exclude from the calculation, along with all dimensions within this model and related dimensions through an n-1 relationship
- *dimension* (optional, repeated): The dimension  that you want to exclude from the calculation

**Output**

A newly modified measure

## Examples

Suppose you have an Ecommerce dataset that contains information about order items, and you want to calculate the percentage of sales contribution by each country:

```jsx
Model order_items {
	dimension quantity {}
	dimension price {}
	dimension country {}

	dimension order_value {
		definition: @aql order_items.price * order_items.quantity
	}

	measures total_amount {
		definition: @aql sum(order_items.order_value) ;;
	}
}
```

Your **Percent of Total** metric would be calculated by dividing `total_orders` of each country by the `total_orders` of all countries:

<img width="500" src="https://cdn.holistics.io/docs/exclude-01.png"></img>

The definition of that metric will be as follows:

```jsx
Dataset ecommerce {
	models: [order_items]

	metric percent_of_total {
		definition: @aql order_items.total_amount / (order_items.total_amount | exclude(order_items)) ;;
	}

}
```

With `exclude(order_items)`, the `total_amount` measure in the divisor will not be grouped or filtered by any dimensions in the `order_items` model, as well as any other models that have n-1 relationship with it.

Result:

<img width="800" src="https://cdn.holistics.io/docs/exclude-02.png"></img>

The Percent of Total is still correctly calculated when you include dimensions from `users` model:

<img width="800" src="https://cdn.holistics.io/docs/exclude-03.png"></img>
