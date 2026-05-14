---
title: "AQL by Example: E-commerce Patterns"
description: "A question-to-page index of common AQL patterns, built on a shared e-commerce data model."
sidebar_label: "AQL by Example"
slug: /as-code/aql/in-action
---

A shortcut from "I want to do X" to the page that shows you how, using a shared e-commerce schema. Useful when you know the *question* but not the *AQL feature*.

## E-commerce data model

Most examples on this page (and in the [Cookbook](/as-code/amql/metrics-by-example)) use this schema:

<iframe width="900" height="500" src='https://dbdiagram.io/e/65a4f089ac844320aeec4355/68834853cca18e685cb640b1'> </iframe>

**Models:** `users`, `orders`, `order_items`, `products`, `categories`, `merchants`, `cities`, `countries`.

**Key relationships:**

- `order_items` → `orders` (many:1) via `order_id`
- `order_items` → `products` (many:1) via `product_id`
- `orders` → `users` (many:1) via `user_id`
- `users` → `cities` → `countries` (geographic chain)
- `products` → `categories` (many:1)
- `products` → `merchants` (many:1)

## Pattern index

| I want to… | Go to |
|---|---|
| Slice a metric by a dimension and add filters | [Foundations → Filtering](/as-code/aql/learn/filtering), [Grouping](/as-code/aql/learn/grouping) |
| Define a reusable metric or AQL dimension | [Foundations → Defining a Metric](/as-code/aql/learn/defining-a-metric) |
| Build a metric that spans multiple models | [Foundations → Cross-Model Queries](/as-code/aql/learn/cross-model) |
| Compute a ratio (e.g. completion rate) | [Foundations → Defining a Metric](/as-code/aql/learn/defining-a-metric#metrics-compose), [Cookbook → Percent of Total](/as-code/guides/aql-percent-of-total) |
| Segment customers with a boolean flag (VIP, churned, etc.) | [Cookbook → LoD: Real-World Patterns](/as-code/amql/level-of-detail#use-case-3-customer-segmentation-flag--dimensionalize-for-filtering) |
| Bucket records into tiers (deciles, quartiles) | [Cookbook → Multiple Levels Ranking](/as-code/guides/aql-rank#example-4-performance-tiers-with-ntile) |
| Compute percent of total | [Learn → Level of Detail](/as-code/aql/learn/level-of-detail), [Cookbook → Percent of Total](/as-code/guides/aql-percent-of-total) |
| Aggregate already-aggregated data (avg of monthly totals, max of per-user metric) | [Learn → Nested Aggregation](/as-code/aql/learn/nested-aggregation), [Cookbook → Max User AOV by Country](/as-code/guides/aql-nested-aggregation) |
| Rank items, with or without partitions | [Cookbook → Multiple Levels Ranking](/as-code/guides/aql-rank) |
| Year-over-year, quarter-over-quarter comparison | [Learn → Time Comparisons](/as-code/aql/learn/time-comparisons), [Cookbook → Compare Between Periods](/as-code/guides/aql-period-comparison) |
| Compound annual growth rate (CAGR) | [Cookbook → CAGR](/as-code/guides/aql-period-comparison#method-5-compound-annual-growth-rate-cagr) |
| Analyze customer order frequency / cohort distributions | [Cookbook → Customer Order Frequency](/as-code/guides/aql-customer-order-frequency) |

For the full set of recipes, see the **[AQL Cookbook](/as-code/amql/metrics-by-example)**.

In Holistics, data exploration is typically done through the UI, which generates AQL queries in the [`explore { }`](/reference/explore-expression) format. The examples linked from here show both AML metric definitions and `explore` blocks — in practice, you define metrics once in AML and the UI generates the explore syntax for you.
