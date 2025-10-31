---
title: "Galaxy Schema (Fact Constellation)"
description: "Learn how to implement galaxy schema with multiple facts sharing common dimensions"
sidebar_label: "Galaxy Schema"
---

## What is Galaxy Schema?

Galaxy schema, also called fact constellation, is when you have multiple fact tables that share the same dimensions. Think of it as multiple star schemas connected through common dimensions.

**Visual Structure:**
```
                    [dim_products]
                     ↗          ↖
    [fct_orders] ───┘            └─── [fct_inventory]
         │                               │
         ↓                               ↓
    [dim_dates] ─────────────────── [dim_dates]
    (same dimension)
```

<img alt="Fact Constellation Schema" src="https://cdn.holistics.io/docs/v4/amql/muilti-relationships/fact_constellation_schema.png" width="1164" height="723" />

## When to Use Galaxy Schema

**Ideal for:**
- ✅ Analyzing multiple business processes together (orders + inventory)
- ✅ Different facts share common dimensions (products, dates, locations)
- ✅ Building metrics that span multiple fact tables
- ✅ Comprehensive business analysis

**Not ideal for:**
- ❌ Single business process (use Star Schema instead)
- ❌ Facts don't share dimensions


## The Challenge: Path Ambiguity

When multiple facts connect to the same dimensions, Holistics sees **multiple paths** between models, creating ambiguity.

**Problem:** "Total quantity available by product"

If you enable all relationships, there are two paths from Products:
- **Path A:** `dim_products` → `fct_orders` → `dim_dates` → `fct_inventory` (WRONG)
- **Path B:** `dim_products` → `fct_inventory` (CORRECT)

Each path produces different results!

## The Solution: Disable + `with_relationships()`

1. **Disable one relationship** to break ambiguity
2. **Use `with_relationships()`** in metrics to explicitly specify the path

## Step-by-Step Implementation

### Step 1: Create Your Fact Models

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

  dimension product_id {
    label: 'Product ID'
    type: 'number'
    hidden: true
  }

  dimension created_at {
    label: 'Created At'
    type: 'datetime'
  }

  measure total_gmv {
    label: 'Total GMV'
    type: 'number'
    definition: @sql {{ #SOURCE.item_value }};;
    aggregation_type: 'sum'
  }
}
```

```aml title="fct_inventory.model.aml"
Model fct_inventory {
  type: 'table'
  table_name: 'ecommerce.inventory'

  dimension id {
    label: 'Inventory ID'
    type: 'number'
    primary_key: true
    hidden: true
  }

  dimension product_id {
    label: 'Product ID'
    type: 'number'
    hidden: true
  }

  dimension created_at {
    label: 'Created At'
    type: 'datetime'
  }

  measure total_quantity {
    label: 'Total Available Quantity'
    type: 'number'
    definition: @sql {{ #SOURCE.quantity_available }};;
    aggregation_type: 'sum'
  }
}
```

### Step 2: Create Shared Dimension Models

```aml title="dim_products.model.aml"
Model dim_products {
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

```title="dim_dates.model.aml"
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
```

### Step 3: Build Dataset with Disabled Relationship

```aml title="galaxy_schema.dataset.aml"
Dataset galaxy_schema {
  label: 'Orders and Inventory Analysis'
  
  models: [
    fct_orders,
    fct_inventory,
    dim_products,
    dim_dates
  ]

  relationships: [
    // Orders path (active by default)
    relationship(fct_orders.product_id > dim_products.id, true),
    relationship(fct_orders.created_at > dim_dates.date, true),

    // Inventory path (disable product relationship to avoid ambiguity)
    relationship(fct_inventory.product_id > dim_products.id, false),  // ❌ Inactive
    relationship(fct_inventory.created_at > dim_dates.date, true)
  ]

  // Override inactive relationship with with_relationships()
  metric total_available_products {
    label: 'Total Available Quantity'
    type: 'number'
    definition: @aql
      fct_inventory
        | sum(fct_inventory.quantity_available)
        | with_relationships(fct_inventory.product_id > dim_products.id)
    ;;
  }

  // This metric uses the default active relationship
  metric total_gmv {
    label: 'Total GMV'
    type: 'number'
    definition: @aql fct_orders | sum(fct_orders.item_value);;
  }
}
```

## Using Both Facts Together

```aql
explore {
  dimensions {
    dim_products.name
  }
  measures {
    total_available_products,
    total_gmv
  }
  filters {
    dim_dates.date matches @(last 6 months)
  }
}
```

**Result:**

<img alt="Result Fact Constellation Schema" src="https://cdn.holistics.io/docs/v4/amql/muilti-relationships/result_fact_constellation_schema.png" width="1100" height="728" />


## Next Steps

- **[Snowflake Dimensions](/docs/modeling/modeling-best-practices/snowflake-dimensions)** - Add dimension hierarchies
- **[Role-Playing Dimensions](/docs/modeling/modeling-best-practices/role-playing-dimensions)** - Same dimension, multiple meanings
- **[Handle Path Ambiguity Guide](/docs/dataset-path-ambiguity)** - Deep dive into ambiguity resolution

---

## Additional Resources

- [Dataset Relationships](/docs/datasets/dataset-relationships)
- [with_relationships() Reference](/as-code/reference/with_relationships)
- [Handle Path Ambiguity](/docs/dataset-path-ambiguity#example-2-fact-constellation-schema-design)
