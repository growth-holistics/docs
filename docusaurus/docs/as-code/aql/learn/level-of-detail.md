---
title: "Level of detail"
description: "Sometimes a metric needs to be calculated at a different grain than the report it appears in. Level-of-detail functions let you override that grain."
slug: /as-code/aql/learn/level-of-detail
sidebar_label: "Level of Detail"
---

By default, a metric is calculated at whatever grain the surrounding report is using. Group by country → it aggregates per country. Group by month → it aggregates per month.

**Level of detail (LoD)** is when you want a metric to ignore that and aggregate at a different grain. Three classic cases:

1. **Percent of total** — denominator is "across everything", regardless of the current grouping.
2. **Customer-level metric used elsewhere** — average order value *per customer*, then plotted by country.
3. **Fixed-grain dimension** — a customer's lifetime revenue, used as a filter or category.

AQL has three functions for these. They're all "context modifiers" in the sense of [metric context](/as-code/aql/learn/metric-context).

:::tip Try it interactively
Practice in the AQL Playground: [Level of Detail](https://play.amql.org/learn/level-of-detail) · [Function: of_all](https://play.amql.org/learn/function-of_all) · [Function: dimensionalize](https://play.amql.org/learn/function-dimensionalize).
:::

## of_all() — drop dimensions out of the calculation

`of_all(<model>)` tells a metric to ignore any dimension from that model. Percent of total:

```aml
metric country_share {
  definition: @aql
    count(orders.id) * 1.0
    / (count(orders.id) | of_all(countries))
  ;;
}
```

The numerator follows the report's grouping (per country). The denominator ignores `countries` and stays the global total.

## exclude() — same idea, different angle

Where `of_all(countries)` says "ignore *only* countries", [`exclude(<model>)`](/reference/of_all) says "ignore everything *except* this model's grain". Useful when the report has many dimensions and you want one to win.

## dimensionalize() — make an aggregation usable as a dimension

`dimensionalize(<grain>)` evaluates an aggregation at a fixed grain, then exposes the result as a dimension. This is how you build things like "VIP customer" flags:

```aml
dimension is_vip_customer {
  model: users
  type: 'truefalse'
  definition: @aql
    (sum_revenue > 10000 and count(orders.id) >= 5)
    | dimensionalize(users.id)
  ;;
}
```

Now `users.is_vip_customer` works like any other dimension — filter on it, group by it.

## Choosing between them

| You want… | Reach for |
|---|---|
| Percent of total in a report | `of_all()` |
| Force a metric to a single grain regardless of report | `exclude()` |
| Turn an aggregation into a reusable dimension | `dimensionalize()` |
| Aggregate already-aggregated data | [Nested aggregation](/as-code/aql/learn/nested-aggregation) (next page) |

For the deep treatment with diagrams and edge cases, see [Level of Detail (full)](/as-code/amql/level-of-detail).

## Next

→ [Nested aggregation](/as-code/aql/learn/nested-aggregation) — when you need to aggregate the results of an aggregation.
