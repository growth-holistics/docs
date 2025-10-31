---
title: "Modeling Best Practices in Holistics"
description: "Learn how to design scalable and maintainable analytics models in Holistics using proven data modeling patterns"
sidebar_label: "Overview"
slug: /docs/modeling-best-practices
---

## Introduction

Good data modeling is the foundation of a successful analytics platform. The way you structure your models determines whether your analytics will be fast, accurate, and easy to maintain - or slow, confusing, and brittle.

This guide walks you through proven modeling patterns used by data teams worldwide, showing you how to implement them effectively in Holistics with real examples and practical solutions.

## Understanding Fact and Dimension Models

Before diving into specific patterns, you need to understand the two fundamental building blocks of data modeling:

### Dimension Models

**Dimension models** provide context - the "who, what, where, and when" of your data.

**Characteristics:**
- Describe business entities (customers, products, locations, dates)
- Contain descriptive attributes for filtering and grouping
- Have a unique primary key
- Usually have fewer rows (lower cardinality)
- The "one" side of relationships

**Example:**
```aml
Model dim_products {
  dimension id {
    type: 'number'
    primary_key: true
    hidden: true
  }
  dimension name { type: 'text' }
  dimension category { type: 'text' }
}
```

### Fact Models

**Fact models** store measurable events - the "how many" and "how much" of your data.

**Characteristics:**
- Store business events or transactions (orders, page views, inventory levels)
- Contain metrics you want to analyze (revenue, quantity, count)
- Have foreign keys linking to dimension models
- Usually have many rows (high cardinality)
- The "many" side of relationships

**Example:**
```aml
Model fct_orders {
  dimension id { label: 'Order ID', type: 'number', primary_key: true, hidden: true }
  dimension user_id { label: 'User ID', type: 'number', hidden: true }
  dimension created_at { label: 'Order Date', type: 'datetime' }

  measure total_orders {
    label: 'Total Orders'
    type: 'number'
    aggregation_type: 'count'
  }

  measure total_revenue {
    label: 'Total Revenue'
    type: 'number'
    definition: @sql {{ #SOURCE.amount }};;
    aggregation_type: 'sum'
  }
}
```

**Quick Classification:**
- "What am I measuring?" → **Fact models**
- "What am I grouping by?" → **Dimension models**


## Common Modeling Patterns

### [Star Schema](/docs/modeling/modeling-best-practices/star-schema) (Single Fact, Multiple Dimensions)

The most common pattern where one fact table connects to multiple dimensions, creating a star-like structure.

**When to use:**
- One primary business process to analyze
- Simple, fast queries

**Visual:**
```
[dim_products] ──┐
                 │
[dim_dates] ─────┼────► [fct_orders] ◄──── [dim_users]
                 │
[dim_cities] ────┘
```

[Learn more about Star Schema →](/docs/modeling/modeling-best-practices/star-schema)

### [Galaxy Schema](/docs/modeling/modeling-best-practices/galaxy-schema) (Multiple Facts, Shared Dimensions)

Multiple fact tables sharing common dimensions, also known as fact constellation schema.

**When to use:**
- Analyzing multiple business processes together
- Different facts share common dimensions
- Building metrics that span multiple fact tables

**Visual:**
```
                [dim_products]
                 ↗          ↖
[fct_orders] ───┘            └─── [fct_inventory]
     │                               │
     ↓                               ↓
[dim_dates] ─────────────────── [dim_dates]
```

[Learn more about Galaxy Schema →](/docs/modeling/modeling-best-practices/galaxy-schema)


### [Snowflake Dimensions](/docs/modeling/modeling-best-practices/snowflake-dimensions) (Dimension Hierarchies)

Dimensions that connect to other dimensions, creating hierarchies and normalized structures.

**When to use:**
- Natural dimension hierarchies exist
- Reusing dimensions across multiple facts
- Data normalization is important

**Visual:**
```
[fct_orders] → [dim_users] → [dim_cities] → [dim_countries]
```

[Learn more about Snowflake Dimensions →](/docs/modeling/modeling-best-practices/snowflake-dimensions)


### [Slowly Changing Dimensions](/docs/modeling/modeling-best-practices/slowly-changing-dimensions) (SCD)

Techniques for tracking how dimension attributes change over time.

**When to use:**
- Need to track historical changes
- Report accurately on past time periods
- Dimension attributes change over time

**Common Types:**
- **Type 1:** Overwrite (no history)
- **Type 2:** Keep full history with validity dates

[Learn more about Slowly Changing Dimensions →](/docs/modeling/modeling-best-practices/slowly-changing-dimensions)


### [Role-Playing Dimensions](/docs/modeling/modeling-best-practices/role-playing-dimensions)

The same dimension used multiple times in a fact table, each with different meanings.

**When to use:**
- Multiple date fields in a fact (created, shipped, delivered)
- Same dimension referenced in different contexts

**Example:** Orders with created_at, delivered_at, cancelled_at, refunded_at all linking to the same date dimension.

[Learn more about Role-Playing Dimensions →](/docs/modeling/modeling-best-practices/role-playing-dimensions)


### [Factless Fact Models](/docs/modeling/modeling-best-practices/factless-facts)

Fact tables containing only dimension keys, used for tracking events or many-to-many relationships.

**When to use:**
- Tracking events without measurements
- Building bridge tables for many-to-many relationships
- Recording that something happened

**Types:**
- Event tracking (attendance, clicks)
- Many-to-many bridges (products ↔ tags)

[Learn more about Factless Fact Models →](/docs/modeling/modeling-best-practices/factless-facts)

## Quick Reference

### Pattern Selection Guide

| Pattern | Use When | 
|---------|----------|
| **Star Schema** | Single business process, simple queries |
| **Galaxy Schema** | Multiple facts, shared dimensions | 
| **Snowflake Dimensions** | Dimension hierarchies, data normalization |
| **Slowly Changing Dimensions** | Track historical dimension changes | 
| **Role-Playing Dimensions** | Same dimension, multiple meanings | 
| **Factless Facts** | Events without measures, many-to-many | 


## Additional Resources

**Core Concepts:**
- [Data Models in Holistics](/docs/data-model)
- [Relationships Overview](/docs/relationships)
- [Datasets Overview](/docs/datasets/)

**Advanced Topics:**
- [Handle Path Ambiguity](/docs/dataset-path-ambiguity)
- [Dataset Relationships](/docs/datasets/dataset-relationships)
- [with_relationships() Reference](/as-code/reference/with_relationships)

**Troubleshooting:**
- [Fan-out Issues](/docs/faqs/fan-out-issue)