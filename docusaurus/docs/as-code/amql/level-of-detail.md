---
title: 'LoD: Real-World Patterns'
description: 'Worked examples of Level of Detail in AQL: of_all(), nested aggregation, dimensionalize(), and is_at_level().'
---

:::tip Short version
For the concept-first intro, see **[Learn AQL → Level of Detail](/as-code/aql/learn/level-of-detail)**. This page walks through four real-world patterns end to end.
:::

## What LoD is

Metrics are normally evaluated against whatever dimensions are in the surrounding report. **Level of Detail** is when you want a metric calculated at a *different* grain than the report uses.

Three terms worth pinning down:

- **Level of Detail (LoD)** — the grain of the data being looked at. `order_items` is high LoD (one row per item); `monthly_sales` is low LoD.
- **Visualization LoD** — the dimensions in the report.
- **Calculation LoD** — the dimensions used to calculate the metric. Usually equal to Visualization LoD; LoD functions are how you make them differ.

## Quick guide: pick the right tool

| Situation | Function |
|---|---|
| Calculation LoD **lower** than visualization (e.g. percent of total) | [`of_all()`](/reference/of_all) |
| Calculation LoD **higher** than visualization (e.g. max of per-customer metric) | Nested aggregation with [`group()`](/reference/group) + [`select()`](/reference/select) |
| Want to use a metric as a dimension at a fixed grain | [`dimensionalize()`](/reference/dimensionalize) |
| Switch behavior based on what dimension is active in a pivot | [`is_at_level()`](/reference/miscellaneous-functions#is_at_level) |

### Nested aggregation vs `dimensionalize()`

On the surface they can produce similar results, but they behave differently under filters:

- Use **`dimensionalize()`** when you want the aggregation usable as a *group-able dimension* (bins, histograms, cohort buckets).
- Use **nested aggregation** for everything else. It's the more intuitive default.

A concrete difference: with a filter like `orders.created_at matches 'last month'`, "Max of (AOV measure)" computes AOV from only last month's orders, while "Max of (AOV dimension via `dimensionalize`)" computes AOV across all-time orders for users who placed an order last month.

## Use case 1: lower LoD — `of_all()`

**Question:** "What is the order contribution of each country toward the total order count?"

You need each country's order count over the *global* total. The denominator is at a lower LoD than the per-country numerator.

```aml
Model orders {
  measure total_orders {
    definition: @aql count(orders.id) ;;
  }

  measure total_orders_of_all_countries {
    definition: @aql orders.total_orders | of_all(countries) ;;
  }

  measure country_orders_pct {
    definition: @aql orders.total_orders * 1.0 / orders.total_orders_of_all_countries ;;
  }
}
```

`of_all(countries)` tells the metric to ignore any dimension from `countries`, so the denominator stays constant across rows. For more, see the [Percent of Total guide](/as-code/guides/aql-percent-of-total).

## Use case 2: higher LoD — nested aggregation

**Question:** "What is the maximum AOV (average order value) of a customer in each country?"

Two-step calculation:

1. AOV per customer (high LoD — needs `users.id`).
2. Max of those AOVs grouped by country.

The customer-level AOV measure:

```aml
Model users {
  measure aov {
    definition: @aql
      sum(order_items, order_items.quantity * products.price) * 1.0
      / count_distinct(orders.id)
    ;;
  }
}
```

The dataset-level metric that nests it:

```aml
Dataset ecommerce {
  metric max_user_aov {
    definition: @aql users | group(users.id) | select(user_aov: users.aov) | max() ;;
  }
}
```

When the report groups by country, AQL first computes AOV per user, then takes the max within each country group.

## Use case 3: fixed LoD — `dimensionalize()`

**Question:** "Show countries colored by the highest customer AOV available there."

Here AOV behaves like a customer-level *property*, not a measure that recomputes per report. Define it as a dimension fixed to `users.id`:

```aml
Model users {
  dimension aov_dim {
    type: 'number'
    definition: @aql
      sum(order_items, order_items.quantity * products.price) * 1.0
      / count_distinct(orders.id)
      | dimensionalize(users.id)
    ;;
  }
}
```

And in the dataset:

```aml
Dataset ecommerce {
  metric max_user_aov {
    definition: @aql max(users.aov_dim) ;;
  }
}
```

Same shape as use case 2, but the AOV is locked to the user grain — see the [comparison note above](#nested-aggregation-vs-dimensionalize) for when this matters.

## Use case 4: customer segmentation flag — `dimensionalize()` for filtering

**Question:** "Identify VIP customers (lifetime revenue > $10k and 5+ orders), then break down orders by VIP vs. non-VIP."

This is `dimensionalize()` applied to a *boolean expression* — the aggregation collapses to a per-customer flag that other reports can filter and group by.

```aml
dimension is_vip_customer {
  model: users
  label: 'Is VIP Customer'
  type: 'truefalse'
  definition: @aql
    (sum_revenue > 10000 and count(orders.id) >= 5)
    | dimensionalize(users.id)
  ;;
}
```

Now any report can filter on `users.is_vip_customer is true` or group by it. The flag is fixed to the user grain regardless of what the surrounding report does — that's the point of `dimensionalize()`.

Same shape as use case 3, but the output is a category, not a number.

## Use case 5: per-level percentages — `is_at_level()`

**Question:** In a pivot with `Continent → Country → City`, compute percent-of-parent at every level.

```aml
case(
  when: is_at_level(cities.name),
    then: sum(sales.amount) / (sum(sales.amount) | of_all(cities.name)),
  when: is_at_level(countries.name),
    then: sum(sales.amount) / (sum(sales.amount) | of_all(countries.name)),
  when: is_at_level(countries.continent),
    then: sum(sales.amount) / (sum(sales.amount) | of_all(countries.continent)),
  else: 1
)
```

[`is_at_level()`](/reference/miscellaneous-functions#is_at_level) detects which dimension is active and picks the right denominator. The `else: 1` covers the Grand Total row.

<img src="https://cdn.holistics.io/docs/as-code/miscellaneous/is_at_level-v4.png" width="931" height="785" />

## See also

- [`of_all()`](/reference/of_all) — function reference
- [`dimensionalize()`](/reference/dimensionalize) — function reference
- [Nested aggregation guide](/as-code/guides/aql-nested-aggregation)
- [Percent of total guide](/as-code/guides/aql-percent-of-total)
