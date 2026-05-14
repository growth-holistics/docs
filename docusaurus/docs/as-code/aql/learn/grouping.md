---
title: "Grouping and aggregation"
description: "group() collapses rows by a dimension. Combined with an aggregator like sum() or count(), it produces one number per group."
slug: /as-code/aql/learn/grouping
sidebar_label: "Grouping and Aggregation"
---

Grouping is how you go from "every row" to "one row per category". It works the same way as SQL's `GROUP BY`, but in AQL it's its own pipe-able step.

:::tip Try it interactively
Practice in the AQL Playground: [Aggregate Functions](https://play.amql.org/learn/aggregate-functions) · [Dimensions & Measures](https://play.amql.org/learn/dimensions-measures) · [Function: select & group](https://play.amql.org/learn/function-select-group).
:::

## group() on its own

[`group()`](/reference/group) takes a table and returns one row per distinct value of the dimension you pass:

```aml
order_items | group(order_items.product_id)
```

By itself that's just a list of unique product IDs. Useful, but the real point is to combine it with aggregations.

<VideoPlayer src="https://cdn.holistics.io/docs/as-code/concepts/grouping/grouping.mp4" />

## Adding an aggregation

Pipe the grouped table into an aggregator like [`count`](/reference/aggregator-functions), [`sum`](/reference/aggregator-functions#sum), or [`avg`](/reference/aggregator-functions). You get one number per group:

```aml
order_items
| group(order_items.product_id)
| select(order_items.product_id, count(order_items.id))
```

That's "number of items sold, per product".

## Grouping across models

Because AQL knows your relationships, you can group by a column on a related model without joining:

```aml
order_items
| group(products.category_name)
| select(products.category_name, sum(order_items.revenue))
```

## A subtle thing about group()

Inside a `group()`, when you reference rows from other models, you get **all rows related to the current group**, not just one. That's what makes the aggregation work — `count(order_items.id)` inside a group sees every order item for that product, not just one.

This is the same trick that powers nested aggregation later. For now, just know: after `group()`, references to related rows fan out into collections that aggregators can collapse.

## The select() must match

Whatever you `select()` after a `group()` has to either be the grouping dimension or an aggregation. This fails:

```aml
order_items
| group(order_items.product_id)
| select(order_items.product_id, countries.name, count(order_items.id))
//                                ^^^^^^^^^^^^^^ not grouped, not aggregated
```

Same rule as SQL's "column must appear in GROUP BY or be aggregated".

## Next

→ [Defining a metric](/as-code/aql/learn/defining-a-metric) — name an aggregation so you can reuse it instead of writing it out every time.
