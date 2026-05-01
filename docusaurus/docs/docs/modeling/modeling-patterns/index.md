---
title: "Modeling patterns in Holistics"
description: "Learn how to design scalable and maintainable analytics models in Holistics using proven data modeling patterns"
sidebar_label: "Overview"
slug: /docs/modeling-patterns
---

## Introduction

Good data modeling is the foundation of a successful analytics platform. The way you structure your models determines whether your analytics will be fast, accurate, and easy to maintain - or slow, confusing, and brittle.

This guide walks you through proven modeling patterns used by data teams worldwide, showing you how to implement them effectively in Holistics with real examples and practical solutions.

## Understanding fact and dimension models

Before diving into specific patterns, you need to understand the two fundamental building blocks of data modeling:

### Dimension models

**Dimension models** provide context - the "who, what, where, and when" of your data.

**Characteristics:**
- Describe business entities (customers, products, locations, dates)
- Contain descriptive attributes for filtering and grouping
- Have a unique primary key
- Usually have fewer rows (lower cardinality)
- The "one" side of relationships

**Example:**
```aml title="dim_products.model.aml"
Model dim_products {
  type: 'table'
  table_name: 'ecommerce.products'

  dimension id {
    label: 'Product ID'
    type: 'number'
    primary_key: true
    hidden: true
  }

  dimension name {
    label: 'Product Name'
    type: 'text'
  }

  dimension category {
    label: 'Category'
    type: 'text'
  }
}
```

### Fact models

**Fact models** store measurable events - the "how many" and "how much" of your data.

**Characteristics:**
- Store business events or transactions (orders, page views, inventory levels)
- Contain metrics you want to analyze (revenue, quantity, count)
- Have foreign keys linking to dimension models
- Usually have many rows (high cardinality)
- The "many" side of relationships

**Example:**
```aml title="fct_orders.model.aml"
Model fct_orders {
  type: 'table'
  table_name: 'ecommerce.orders'
  
  dimension id {
    label: 'Order ID'
    type: 'number'
    primary_key: true
    hidden: true
  }

  dimension user_id {
    label: 'User ID'
    type: 'number'
    hidden: true
  }

  dimension created_at {
    label: 'Order Date'
    type: 'datetime'
  }

  dimension amount {
    label: 'Amount'
    type: 'number'
  }

  measure total_orders {
    label: 'Total Orders'
    type: 'number'
    definition: @aql count(fct_orders.id) ;;
  }

  measure total_revenue {
    label: 'Total Revenue'
    type: 'number'
    definition: @aql sum(fct_orders.amount) ;;
  }
}
```

**Quick classification:**
- "What am I measuring?" → **Fact models**
- "What am I grouping by?" → **Dimension models**


## Common modeling patterns

### [Star schema](/docs/modeling/modeling-patterns/star-schema) (single fact, multiple dimensions)

The most common pattern where one fact table connects to multiple dimensions, creating a star-like structure.

**When to use:**
- One primary business process to analyze
- Simple, fast queries

**Visual:**

<iframe width="100%" height="600" src='https://dbdiagram.io/e/6904832d6735e11170a3ba8d/690484116735e11170a3e464'> </iframe>

[Learn more about Star Schema →](/docs/modeling/modeling-patterns/star-schema)

### [Galaxy schema](/docs/modeling/modeling-patterns/galaxy-schema) (multiple facts, shared dimensions)

Multiple fact tables sharing common dimensions, also known as fact constellation schema.

**When to use:**
- Analyzing multiple business processes together
- Different facts share common dimensions
- Building metrics that span multiple fact tables

**Visual:**

<iframe width="100%" height="600" src='https://dbdiagram.io/e/690485026735e11170a40735/690485cd6735e11170a4292d'> </iframe>

[Learn more about Galaxy Schema →](/docs/modeling/modeling-patterns/galaxy-schema)


### [Snowflake schema](/docs/modeling/modeling-patterns/snowflake-dimensions) (normalized dimensions)

A schema pattern where dimensions are normalized into multiple related tables, creating hierarchical structures.

<iframe width="100%" height="600" src='https://dbdiagram.io/e/69048a856735e11170a4e7a1/69048c606735e11170a5329c'> </iframe>

**When to use:**
- Source data is already normalized
- Storage efficiency is critical
- Multiple dimension hierarchies exist
- Data normalization is important

[Learn more about Snowflake Schema →](/docs/modeling/modeling-patterns/snowflake-dimensions)


### [Role-playing dimensions](/docs/modeling/modeling-patterns/role-playing-dimensions)

The same dimension used multiple times in a fact table, each with different meanings.

<iframe width="100%" height="600" src='https://dbdiagram.io/e/690823dc6735e11170e60957/6908241c6735e11170e6107d'> </iframe>

**When to use:**
- Multiple date fields in a fact (created, shipped, delivered)
- Same dimension referenced in different contexts

**Example:** Orders with created_at, delivered_at, cancelled_at, refunded_at all linking to the same date dimension.

[Learn more about Role-Playing Dimensions →](/docs/modeling/modeling-patterns/role-playing-dimensions)


## Quick reference

### Pattern selection guide

| Pattern | Use When |
|---------|----------|
| **Star Schema** | Single business process, simple queries, performance priority |
| **Galaxy Schema** | Multiple facts, shared dimensions |
| **Snowflake Schema** | Normalized source data, storage efficiency, dimension hierarchies |
| **Role-Playing Dimensions** | Same dimension, multiple meanings |


## Additional resources

**Core concepts:**
- [Data models in Holistics](/docs/data-model)
- [Relationships overview](/docs/relationships)
- [Datasets overview](/docs/datasets/)

**Advanced topics:**
- [Handle path ambiguity](/docs/joins/path-ambiguity)
- [Dataset relationships](/docs/datasets/dataset-relationships)
- [with_relationships() reference](/as-code/reference/with_relationships)

**Troubleshooting:**
- [Fan-out issues](/docs/joins/troubleshooting-fanout)