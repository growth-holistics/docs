---
title: "Role-Playing Dimensions Pattern"
description: "Learn how to use the same dimension multiple times with different meanings"
sidebar_label: "Role-Playing Dimensions"
---

## What are Role-Playing Dimensions?

Role-playing dimensions are when the same dimension is used multiple times in a fact table, each time with a different meaning. The classic example is dates: order date, ship date, delivery date all reference the same date dimension.

**Visual:**
```
            ┌──────────────┐
            │  dim_dates   │
            └──────────────┘
              ↗    ↑    ↖
     created_at   |    delivered_at
              |   |    |
            [fct_orders]
```

<img alt="Role Playing Dim Date Orders" src="https://cdn.holistics.io/docs/v4/amql/muilti-relationships/role-playing-dim-date-orders.png" width="811" height="447" />

---

## The Challenge

In Holistics, only ONE relationship between two models can be active at a time.

---

## The Solution

1. Create multiple relationships (only one active)
2. Use `with_relationships()` to specify which relationship each metric should use

---

## Implementation Example

```aml
// fct_orders.model.aml
Model fct_orders {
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
    definition: @sql {{ id }};;
    aggregation_type: 'count'
  }
}

// dim_dates.model.aml
Model dim_dates {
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

// Dataset with role-playing dimension
Dataset role_playing_example {
  models: [fct_orders, dim_dates]

  relationships: [
    // Only ONE active by default
    relationship(fct_orders.created_at > dim_dates.date, true),      // ✅ Active
    relationship(fct_orders.delivered_at > dim_dates.date, false),   // ❌ Inactive
    relationship(fct_orders.cancelled_at > dim_dates.date, false),   // ❌ Inactive
    relationship(fct_orders.refunded_at > dim_dates.date, false)     // ❌ Inactive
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

---

## Using Role-Playing Dimensions

```aql
explore {
  dimensions {
    dim_dates.date
  }
  measures {
    total_created_orders,
    total_delivered_orders,
    total_cancelled_orders,
    total_refunded_orders
  }
}
```

**Result:** All four metrics can be analyzed by date, each using the correct relationship:

<img alt="Chart Role Playing Dim" src="https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/v4/amql/muilti-relationships/chart-role-playing.png" width="1563" height="847" />

---

## Key Rules

1. **Only ONE relationship active** between two models
2. **Always use `with_relationships()`** for inactive paths
3. **Pre-define all relationships** in dataset (even inactive ones)

---

## Additional Resources

- [Back to Overview](/docs/modeling-patterns)
- [Handle Path Ambiguity - Role-Playing](/docs/dataset-path-ambiguity#example-1-role-playing-dimension)
- [with_relationships() Reference](/as-code/reference/with_relationships)
