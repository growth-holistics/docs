---
title: 'Metrics by Example'
slug: /as-code/amql/metrics-by-example
---

A pattern catalog for AQL metrics. When you know the *shape* of the metric you want, this page points you at the snippet that solves it and the deeper guide if you want the reasoning.

## How to pick a pattern

Most metric questions resolve once you answer two questions:

1. **One aggregation, or several?** A single `sum`/`count`/`avg` is simple aggregation. Anything that aggregates an already-aggregated value (avg of monthly totals, percent of total, semi-additive sums) is multi-aggregation.
2. **What's the relationship between aggregations or filters?** Conditions, time periods, subgroups, accumulation, or nesting each map to a different AQL function.

### Single-aggregation metrics

| Shape | Example | Where to go |
|---|---|---|
| Multiple tables/models | `order_items \| sum(order_items.quantity * products.price)` | [Cross-Model Queries](/as-code/aql/learn/cross-model) |
| Filtered by condition | `avg(order_items.quantity) \| where(order_items.created_at matches @(last 3 months))` | [where()](/reference/where) + [logical operators](/reference/operator#logical-operator) |
| Running / accumulated | `orders.total \| running_total(orders.created_at \| year())` | [Cumulative Metrics](/as-code/guides/aql-cumulative-metrics), [window_sum](/reference/window_sum) |
| Different time period | `orders.count \| relative_period(orders.created_at, interval(-1 year))` | [Period Comparison](/as-code/guides/aql-period-comparison) |

### Multi-aggregation metrics

| Shape | Example | Where to go |
|---|---|---|
| Scalar combination of metrics | `sum(products.price) / count(products.id)` | Just write `metric_a / metric_b` |
| Aggregations linked by a condition | `sum(balances.bank_balance) \| where(dim_dates.date == max(balances.record_date))` | [Semi-Additive Calculation](/as-code/guides/aql-semi-additive-calculation) |
| Calculated across different subgroups | `(order_items.total_sales*1.0) / (order_items.total_sales \| of_all(order_items))` | [Level of Detail Patterns](/as-code/amql/level-of-detail), [Percent of Total](/as-code/guides/aql-percent-of-total) |
| Nested aggregations | `users \| group(month(users.sign_up_at)) \| select(count(users.id)) \| avg()` | [Nested Aggregation](/as-code/guides/aql-nested-aggregation) |

## Snippet gallery

Copy-paste-able definitions for the most common patterns.

### Simple aggregation

<iframe width="100%" height="412" src="https://www.youtube.com/embed/jJ024CxEC3M" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

Simple aggregation works by taking a table and an expression to evaluate over each row of that table.

```js title="Total Price of all Products after Discount"
// `products` source table expression can be omitted
products | sum(products.price * products.discount)
```

```js title="Average Ordered Quantity of Order Items"
avg(order_items.quantity)
```

### Conditional aggregation

```js title="Average Ordered Quantity of Order Items over the Last 3 Months"
avg(order_items.quantity)
| where(order_items.created_at matches @(last 3 months))
```

### Aggregation with scalar functions

```js title="Average Price of Product"
sum(products.price) / count(products.id)
```

```js title="Total Actual Product Price"
products | sum(products.price * products.discount)
```

### Cross-model aggregation

```js title="Gross Merchandise Value (GMV)"
order_items | select(order_items.quantity * products.price) | sum()

// or more succinctly
order_items | sum(order_items.quantity * products.price)
```

```js title="GMV of refunded orders"
order_items
| sum(order_items.quantity * products.price)
| where(orders.status != 'refunded')
```

See [Cross-Model Queries](/as-code/aql/learn/cross-model) for the full walkthrough.

### Cumulative metrics

```js title="Cumulative Sum of GMV"
// orders.value = order_items | sum(order_items.quantity * products.price)
sum(orders.value) | running_total()
```

```js title="Running Percentage of Asia GMV over global GMV"
(sum(orders.value) | running_total() | where(continents.name == 'Asia'))
  / (sum(orders.value) | running_total())
```

See [Cumulative Metrics](/as-code/guides/aql-cumulative-metrics) for the full walkthrough.

### Window functions

```js title="Running Sum of Count over Order Status"
window_sum(count(orders.id), order: orders.status)
```

### Multiple aggregation levels

```js title="Average GMV per Customer"
orders | group(users.id) | select(sum(orders.value)) | avg()
```

See [Nested Aggregation](/as-code/guides/aql-nested-aggregation).

### Custom relationships

```js title="Sum of revenue using custom relationships"
sum(order_items.revenue)
| with_relationships(
    order_items.order_id > orders.id,
    order_items.country_id > countries.id,
  )
```

See [`with_relationships`](/reference/with_relationships).

### Semi-additive metrics

```js title="Sum Bank Balance Any Customers"
sum(balances.bank_balance)
| where(dim_dates.date == (
    max(balances.record_date) | of_all(balances.user_name)
  ))
```

See [Semi-Additive Calculation](/as-code/guides/aql-semi-additive-calculation).
