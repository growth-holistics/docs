---
title: "Slowly Changing Dimensions (SCD)"
description: "Learn how to track historical changes in dimension attributes"
sidebar_label: "Slowly Changing Dimensions"
---

## What are Slowly Changing Dimensions?

Slowly Changing Dimensions (SCD) are techniques for tracking how dimension attributes change over time. For example, what happens when a customer changes their address or a product changes categories?

---

## SCD Type 1: Overwrite (No History)

**When to use:** You don't need historical values, only the current state.

**How it works:** Simply update the dimension record. Old values are lost.

```sql
-- Before
| id | name  | category    |
|----|-------|-------------|
| 1  | Phone | Electronics |

-- After update
| id | name  | category |
|----|-------|----------|
| 1  | Phone | Mobile   |  -- Old category lost
```

**Use cases:**
- Correcting typos or data errors
- Updating non-critical attributes
- When historical accuracy isn't important

---

## SCD Type 2: Keep Full History

**When to use:** You need to track historical changes and report accurately on past time periods.

**How it works:** Create a new dimension record for each change, with validity date ranges.

```sql
| id | product_key | name  | category    | valid_from | valid_to   | is_current |
|----|-------------|-------|-------------|------------|------------|------------|
| 1  | P001        | Phone | Electronics | 2023-01-01 | 2023-12-31 | false      |
| 2  | P001        | Phone | Mobile      | 2024-01-01 | 9999-12-31 | true       |
```

**Implementation:**

```aml
// dim_products_scd.model.aml
Model dim_products_scd {
  type: 'table'
  table_name: 'ecommerce.products_history'

  dimension id {
    type: 'number'
    primary_key: true
    hidden: true
  }

  dimension product_key {
    type: 'number'
    label: 'Product ID'
    // Business key (unchanged across versions)
  }

  dimension name { type: 'text' }
  dimension category { type: 'text' }

  dimension valid_from { type: 'date' }
  dimension valid_to { type: 'date' }
  dimension is_current { type: 'truefalse' }
}

// For current analysis
Dataset current_view {
  models: [fct_orders, dim_products_scd]
  
  relationships: [
    relationship(
      fct_orders.product_id > dim_products_scd.product_key
      and dim_products_scd.is_current = true,
      true
    )
  ]
}
```

**Use cases:**
- Tracking customer address changes
- Product category changes
- Pricing history
- Organizational hierarchy changes

---

## Additional Resources

- [Back to Overview](/docs/modeling-best-practices)
- [Wikipedia: Slowly Changing Dimension](https://en.wikipedia.org/wiki/Slowly_changing_dimension)
