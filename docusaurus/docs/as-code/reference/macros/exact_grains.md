---
title: 'exact_grains'
description: 'AQL Syntax: always evaluate an expression using certain grains; Dimensionalized Measure'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

:::tip Knowledge Checkpoint
This documentation assumes you are familiar with the following concepts:
- [Expressions](/as-code/reference/expression)
- [Level of Details](/as-code/amql/level-of-detail)
:::

### Definition

```jsx
exact_grains(expression, Dimension, Dimension, ...) -> expression
```

The `exact_grains()` function is used when you want to create a Dimension by aggregating some values (for example, create a **User’s total spending** dimension by summing all of their order values). The aggregation expression can be an aggregating function (like `sum()`, `count()`), or a pre-defined measure.
In other words, `exact_grains()` is used when you want to **dimensionalize a measure**. 


*Parameters*:

- **expression**: The expression that you want to evaluate
- **Dimension**: The grain or grains that you want your expression to always be evaluated with. It must be a field reference, like `orders.status`

*Returns*:
Expression

---
### Examples

Let’s say we want to categorize users based on their spending levels. We have an Ecommerce dataset with two models: `users` and `order_items`, with the following fields:

```jsx
Model order_items {
  dimension user_id {}
  dimension quantity {}
  dimension price {}

  dimension order_value {
	definition: @aql order_items.price * order_items.quantity
  }

  measure total_amount {
  	definition: @aql sum(order_items.order_value);;
  }
}

Model users {
  dimension user_id {}
  dimension name {}
  dimension gender {}
}
```

In the `users` model, we will create a `total_spent` measure to calculate the user’s total spending, and then create the `bin_user_spending` dimension that uses `exact_grains()` to make sure the **user's total spending** is always calculated against the user, and not anything else.

```jsx
Model users {
  ...

  measure total_spent {
    definition: @aql order_items.total_amount;;
  }

  // exact_grain() in case-when
  dimension bin_user_spending {
    definition: @aql
      case(
        when: users.total_spent > 1000, then: 'High Value',
        when: users.total_spent > 500, then: 'Medium Value',
        else: 'Low Value'
      ) | exact_grains(users.id);;
  }
}
```

A different way is to use `exact_grains()` to dimensionalize the `total_spent` measure instead of using it in the case-when expression:

```jsx
Model users {
  ...

  // use exact_grain() to dimensionalize a measure
  dimension total_spent {
      definition: @aql order_items.total_amount | exact_grains(users.id) ;;
  }  

  dimension bin_user_spending {
    definition: @aql
      case(
        when: users.total_spent > 1000, then: 'High Value',
        when: users.total_spent > 500, then: 'Medium Value',
        else: 'Low Value'
      );;
  }
}
```
