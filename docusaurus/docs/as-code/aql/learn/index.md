---
title: "Learn AQL"
description: "A step-by-step introduction to AQL. Each page covers one concept with a working example. Read in order, or skip to what you need."
slug: /as-code/aql/learn
sidebar_label: "Overview"
---

This is the slow path through AQL. Each page introduces one concept with a small, working example. Read in order and the language builds up piece by piece — by the end you can write metrics that filter, group, cross models, and shift time periods.

If you want the firehose version instead, try [AQL in 30 minutes](/as-code/aql/learn-in-30-minutes).

:::tip Try it interactively
Every page in this arc has a matching hands-on exercise in the [AQL Playground](https://play.amql.org/learn/welcome) — open it in another tab and run the snippets as you read.
:::

## The arc

1. **[Tables and rows](/as-code/aql/learn/tables-and-rows)** — what AQL operates on.
2. **[The pipe operator](/as-code/aql/learn/pipe)** — `|` chains steps left-to-right.
3. **[Filtering](/as-code/aql/learn/filtering)** — `where()` vs `filter()`.
4. **[Grouping and aggregation](/as-code/aql/learn/grouping)** — turn many rows into one number per group.
5. **[Defining a metric](/as-code/aql/learn/defining-a-metric)** — name an aggregation so you can reuse it.
6. **[Metric context](/as-code/aql/learn/metric-context)** — why the same metric returns different numbers in different reports.
7. **[Cross-model queries](/as-code/aql/learn/cross-model)** — reference columns from related models without writing joins.
8. **[Level of detail](/as-code/aql/learn/level-of-detail)** — `of_all()`, `exclude()`, `dimensionalize()`.
9. **[Nested aggregation](/as-code/aql/learn/nested-aggregation)** — aggregate already-aggregated data.
10. **[Time comparisons](/as-code/aql/learn/time-comparisons)** — period-over-period without rewriting the metric.

## What's next after the arc

- **[Examples & Recipes](/as-code/amql/metrics-by-example)** — short, copy-paste-ready patterns.
- **[Walkthrough](/as-code/aql/in-action)** — a full e-commerce model worked end to end.
- **[Reference](/reference/function)** — every function and operator.
