---
title: "Role-playing dimensions pattern"
description: "Learn how to use the same dimension multiple times with different meanings"
sidebar_label: "Role-Playing Dimensions"
---

## What are role-playing dimensions?

Role-playing dimensions are when the same dimension is used multiple times in a fact table, each time with a different meaning. The classic example is dates: order date, ship date, delivery date all reference the same date dimension.

For example, an Order model contains information about when an order is created, delivered, cancelled, and refunded. You want to enable users to analyze orders by any of these dates - but they all refer to the same underlying date dimension.

**Visual:**

<img alt="Role Playing Dim Date Orders" src="https://cdn.holistics.io/docs/v4/amql/muilti-relationships/role-playing-dim-date-orders.png" width="811" height="447" />

## The challenge

In Holistics, **only ONE relationship between two models can be active at a time**.

This means you cannot have multiple active relationships from `fct_orders` to `dim_dates` simultaneously. If you try to analyze orders by date, which date should be used? Created date? Delivered date?

## Solution

Holistics provides two approaches to handle role-playing dimensions:

1. **Using [`with_relationships()`](/as-code/reference/with_relationships)** - Define multiple relationships (only one active) and explicitly specify which relationship each metric should use
2. **Using [`extend()`](/as-code/aml/extend)** - Create separate extended models for each role, avoiding the one-active-relationship limitation

Let's explore both approaches.

## Approach 1: Using [`with_relationships()`](/as-code/reference/with_relationships)

This approach uses a single date dimension with multiple relationships, where you explicitly specify which relationship to use for each metric.

### Step 1: Define models

First, create your fact model with multiple date fields that will reference the same date dimension. Notice how each date field represents a different stage in the order lifecycle.

```aml title="fct_orders.model.aml"
Model fct_orders {
  type: 'table'
  table_name: 'ecommerce.orders'
  data_source_name: 'your_datasource_name'

  dimension id {
    label: 'Order ID'
    type: 'number'
    primary_key: true
    hidden: true
  }

  // Multiple date fields (role-playing)
  dimension created_at {
    label: 'Created At'
    type: 'datetime'
  }

  dimension delivered_at {
    label: 'Delivered At'
    type: 'datetime'
  }

  dimension cancelled_at {
    label: 'Cancelled At'
    type: 'datetime'
  }

  dimension refunded_at {
    label: 'Refunded At'
    type: 'datetime'
  }

  measure order_count {
    label: 'Order Count'
    type: 'number'
    definition: @aql count(fct_orders.id);;
  }
}
```

```aml title="dim_dates.model.aml"
Model dim_dates {
  type: 'table'
  table_name: 'ecommerce.dates'
  data_source_name: 'your_datasource_name'

  dimension date {
    label: 'Date'
    type: 'date'
    primary_key: true
  }

  dimension month {
    label: 'Month'
    type: 'text'
  }

  dimension quarter {
    label: 'Quarter'
    type: 'text'
  }
}
```

### Step 2: Define dataset with multiple relationships

Set up your dataset with multiple relationships to the same dimension. Only one can be active by default, and you'll use `with_relationships()` to specify which one to use for each metric.

```aml title="role_playing_example.dataset.aml"
// Dataset with role-playing dimension
Dataset role_playing_example {

  data_source_name: 'your_datasource_name'

  models: [fct_orders, dim_dates]

  relationships: [
    // Only ONE active by default
    relationship(fct_orders.created_at > dim_dates.date, true),      // Active
    relationship(fct_orders.delivered_at > dim_dates.date, false),   // Inactive
    relationship(fct_orders.cancelled_at > dim_dates.date, false),   // Inactive
    relationship(fct_orders.refunded_at > dim_dates.date, false)     // Inactive
  ]

  // Default metric uses active relationship (created_at)
  metric total_created_orders {
    label: 'Total Created Orders'
    type: 'number'
    definition: @aql fct_orders | count(fct_orders.id);;
  }

  // Override with with_relationships() for other dates
  metric total_delivered_orders {
    label: 'Total Delivered Orders'
    type: 'number'
    definition: @aql
      fct_orders
        | count(fct_orders.id)
        | with_relationships(fct_orders.delivered_at > dim_dates.date)
    ;;
  }

  metric total_cancelled_orders {
    label: 'Total Cancelled Orders'
    type: 'number'
    definition: @aql
      fct_orders
        | count(fct_orders.id)
        | with_relationships(fct_orders.cancelled_at > dim_dates.date)
    ;;
  }
}
```

### Step 3: Query with role-playing dimensions

```aml
explore {
  dimensions {
    dim_dates.date
  }
  measures {
    total_created_orders,
    total_delivered_orders,
    total_cancelled_orders
  }
}
```

<img alt="Chart Role Playing Dim" title="" src="https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/v4/amql/muilti-relationships/chart-role-playing.png" width="1563" height="847" />

### Key points for `with_relationships()` approach

This approach gives you:
- Explicit control over which relationship each metric uses
- Works well for metrics defined in datasets
- Trade-off: Requires `with_relationships()` for every metric using inactive paths

## Approach 2: Using `extend()`

[AML Extend](/as-code/aml/extend) provides a cleaner way to implement role-playing dimensions without the one-active-relationship limitation. Instead of managing multiple relationships to one model, you create separate extended models for each role.

### How it works

With AML Extend, you define one base Date model and extend it into different models for each role (Created Date, Delivered Date, etc.). This avoids the relationship conflict entirely.

<iframe width="100%" height="600" src='https://dbdiagram.io/e/69048cb36735e11170a53f8b/690490586735e11170a5c6b2'> </iframe>

### Implementation with `extend()`

Start with a base date model, then extend it into separate models for each role. Each extended model points to the same underlying table but has its own label and field names.

```aml title="dim_dates.model.aml"
// Base date model
Model dim_dates {
  label: 'Dates'
  type: 'table'
  table_name: 'ecommerce.dates'
  data_source_name: 'your_datasource_name'

  dimension date {
    label: 'Date'
    type: 'date'
    primary_key: true
  }

  dimension month {
    label: 'Month'
    type: 'text'
  }

  dimension quarter {
    label: 'Quarter'
    type: 'text'
  }
}
```

```aml title="created_date.model.aml"
// Extend for different roles
Model created_date = dim_dates.extend({
  label: 'Created Date'
  dimension date {
    label: 'Created At'
  }
})
```

```aml title="delivered_date.model.aml"
Model delivered_date = dim_dates.extend({
  label: 'Delivered Date'
  dimension date {
    label: 'Delivered At'
  }
})
```

```aml title="cancelled_date.model.aml"
Model cancelled_date = dim_dates.extend({
  label: 'Cancelled Date'
  dimension date {
    label: 'Cancelled At'
  }
})
```

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  data_source_name: 'your_datasource_name'

  models: [fct_orders, created_date, delivered_date, cancelled_date]

  relationships: [
    // Each extended model has its own active relationship
    relationship(fct_orders.created_at > created_date.date, true),
    relationship(fct_orders.delivered_at > delivered_date.date, true),
    relationship(fct_orders.cancelled_at > cancelled_date.date, true)
  ]
}
```

### Querying with extended models

```aml
explore {
  dimensions {
    created_date.date,
    delivered_date.date,
    cancelled_date.date
  }
  measures {
    fct_orders.order_count
  }
}
```

**Result:** Users see separate date dimensions for each role, making it intuitive to choose the right date

### Key points for `extend()` approach

This approach offers:
- **Cleaner and more concise** - no need for `with_relationships()`
- **All relationships can be active** - avoids the one-active-relationship limitation
- **No duplication** - extends from a single base model
- Trade-off: **Too many date fields** - might confuse end-users when they want to apply date filter in dashboard

## Additional resources

- [Back to Overview](/docs/modeling-patterns)
- [AML Extend Documentation](/as-code/aml/extend)
- [`with_relationships()` Reference](/as-code/reference/with_relationships)