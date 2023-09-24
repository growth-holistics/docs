---
title: "where vs. filter"
description: "Compare the differences between 'where' macro and the 'filter' function in this documentation"
---

:::tip Knowledge Checkpoint
This documentation assumes that you are familiar with the following functions:
- [where](/as-code/reference/macros/where)
- [filter](/as-code/reference/filter)
:::

In AQL, we have the `where()` and the `filter()` functions that perform roughly the same function (apply a filtering condition onto an object), so you may wonder which one to use in a particular situation. In this document, we will explain when and where you should use which function.

### Compare `where()` and `filter()`

A quick rule-of-thumb to follow when deciding between `where()` and `filter()`:
<table>
  <tr>
    <th align="left"><b>Function</b></th>
    <th align="left" width="200"><b>Valid filtering target</b></th>
    <th align="left"><b>Valid filtering condition</b></th>
    <th align="left"><b>When to use</b></th>
  </tr>
  <tr>
    <td align="left">where()</td>
    <td align="left">Measure fields (not Table)</td>
    <td align="left">A logical comparison between Dimension - Dimension, or between a Dimension - scalar value.<br />The Dimension must be <b>pre-defined</b> in a Model</td>
    <td align="left">Use to apply filters to a Measure field</td>
  </tr>
  <tr>
    <td align="left">filter()</td>
    <td align="left">Table (not Fields)</td>
    <td align="left">A logical comparison between Dimension - Dimension, Dimension - scalar value, or Measure - scalar value.<br/>The Dimensions and Measures are not necessarily pre-defined</td>
    <td align="left">Use to apply filters to a Table when writing transformations</td>
  </tr>
</table>

### Examples

Suppose that you have an Ecommerce dataset with the following models:

```jsx
Model orders {
	dimension: id {}
	dimension: status {}
	dimension: country {}
	dimension: user_id {}
	dimension: value {}
}
```

In the examples below, we will demonstrate the difference on how `where()` and `filter()` are used.

#### Only `where()` can be used

Suppose you have defined the `total_orders` measure inside `orders` model:

```jsx
Model orders {
	...

	measure total_orders {
		definition: @aql count(orders.id)
	}
}
```

Now you want to calculate **“the total orders which are delivered.”** You can use `where()` to apply filter to the measure:

```jsx
orders.total_orders | where(orders.status == 'delivered') // valid expression

orders.total_orders | filter(orders.status == 'delivered') // invalid expression
```

By definition, `filter()` cannot be used here.

#### Only `filter()` can be used

`filter()` is used when you want to apply filtering condition on an aggregation expression. For example, you want to know which country has at least 100,000 users who have placed at least 1 order:

```jsx
orders
| group(orders.country)
| select(orders.country, users_count: count_distinct(orders.user_id))
| filter(users_count >= 100000) // where here will be invalid
```

In this case, `where()` cannot be used in place of `filter()`, because by definition, `where()` have to filter on an existing dimension of `orders`, while the field `users_count` is an aggregation that has not been defined and calculated before.