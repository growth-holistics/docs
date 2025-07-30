---
title: 'Getting Started with AQL'
description: 'Start your journey with Analytics Query Language - Holistics powerful metric-centric language'
---

AQL (Analytics Query Language) is Holistics' powerful language for defining metrics, dimensions, and business logic in your semantic layer. It enables you to create reusable analytics components that adapt dynamically to any context.

## What is AQL?

AQL is a declarative language designed specifically for analytics. Unlike SQL which focuses on data transformation, AQL focuses on business metrics and their relationships.

**Key benefits:**
- **Reusable metrics** - Define once, use everywhere
- **Context-aware** - Metrics adapt automatically to filters, grouping, and time periods
- **Composable** - Build complex metrics from simpler ones
- **Business-friendly** - Express logic in terms users understand

## Quick Example

Here's a simple AQL metric that calculates revenue:

```aml
metric revenue {
  label: 'Revenue'
  type: 'number'
  definition: @aql sum(order_items, order_items.quantity * products.price) ;;
}
```

This metric can be used in any report, automatically adapting to whatever dimensions, filters, or time periods users apply.

## Learning Path

### 1. First Steps
- **[Where to Define AQL](/as-code/aql/where-to-define-aql)** - Learn where you can write AQL expressions in Holistics
- **[AQL in Action](/as-code/aql/aql-in-action)** - See practical e-commerce examples demonstrating AQL capabilities

### 2. For SQL Users
- **[From SQL Background](/as-code/aql/from-sql)** - Comprehensive guide for SQL practitioners transitioning to AQL

### 3. Deep Dive
- **[AQL Concepts](/as-code/amql/aql-concepts)** - Understand how AQL works under the hood
- **[Level of Detail](/as-code/amql/level-of-detail)** - Master advanced aggregation patterns

## Common Use Cases

AQL excels at:
- **Period comparisons** - Year-over-year, month-over-month growth
- **Nested aggregations** - Average order value, conversion rates
- **Cross-model calculations** - Revenue per user, product adoption metrics
- **Time intelligence** - Running totals, moving averages, cohort analysis

## Need Help?

:::tip Enable AQL
If you signed up before April 19, 2024, you may need to [enable AQL for your datasets](/as-code/aql/enabling-aql).
:::

:::info Resources
- [AQL Cheatsheet](/as-code/aql/aql-cheatsheet/functions) - Quick reference for functions and syntax
- [Examples by Use Case](/as-code/amql/metrics-by-example) - Common patterns and solutions
- [Community Forum](https://community.holistics.io) - Get help from the Holistics community
:::
