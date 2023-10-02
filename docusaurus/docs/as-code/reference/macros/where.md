---
title: 'where'
description: 'AQL Syntax: Apply filtering conditions to measure'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

### Definition

```jsx
where(measure, condition1, condition2 [,...]) -> Measure
```
You can use `where()` macro to apply a filtering conditions to a **measure.**

*Parameters*:
- **measure**: the macro receives a measure as the first argument. The measure must be pre-defined in the modeling layer.
- **conditions**: can be one filtering operation, or multiple operations separated by the comma (`,`)

*Returns*:

A table, or a measure with filtering condition applied on.

---
### Examples

#### Using `where()` on a pre-defined measure

Let’s say in the `orders` model, you have created a measure called `total_orders`, and now you want to count only the delivered orders. 

```jsx
// total_orders
orders | count(orders.id)
```

Using `where()` on a pre-defined measure, you can answer this question without creating a new measure, because AQL is composable.

```jsx
orders.total_orders
| where(orders.status == 'delivered')
```

This expression will evaluate the `orders_count` measure with the filter, and output the number of orders delivered.


#### Using `where()` along with other functions

Let’s say you want to calculate the **average number of female users signed up monthly**, following these steps**:**

- Start from `users` model, create a `signup_month` dimension. This will be the dimension that we will group our measure on.
- `count()` the number of users signed up each month
- Filter on `gender` to get only female users
- Average the counts over all the months

This is the AQL formula that express the logic above:

```jsx
users
| group(singup_month: users.signup_date | month())
| select(signup_month, count_users: count(users.id))
| where(users.gender = 'female')
| avg(count_users)
```

## `where()` vs. `filter()`

To understand when should you use `where()` or `filter()` to apply filtering condition to a transformation, please visit this document: [where vs filter](/as-code/reference/macros/where-vs-filter)
