---
title: "Galaxy Schema (Fact Constellation)"
description: "Learn how to implement galaxy schema with multiple facts sharing common dimensions"
sidebar_label: "Galaxy Schema"
---

## What is Galaxy Schema?

Galaxy schema, also called fact constellation, is when you have multiple fact tables that share the same dimensions. Think of it as multiple star schemas connected through common dimensions.

**Visual Structure:**

<iframe width="100%" height="600" src='https://dbdiagram.io/e/690485026735e11170a40735/690485cd6735e11170a4292d'> </iframe>

## When to Use Galaxy Schema

**Ideal for:**
- ✅ Analyzing multiple business processes together (orders + inventory)
- ✅ Different facts share common dimensions (products, dates, locations)
- ✅ Building metrics that span multiple fact tables
- ✅ Comprehensive business analysis

**Not ideal for:**
- ❌ Single business process (use Star Schema instead)
- ❌ Facts don't share dimensions


## Understanding Path Selection

When multiple facts connect to the same dimensions, there are multiple possible paths between models. Holistics automatically chooses the most analytically correct path using a [ranking algorithm](/docs/datasets/dataset-relationships#how-holistics-resolves-ambiguity-automatically) based on path tier, weight, and length.

**Example:** "Total quantity available by product"

When you query inventory metrics by product, Holistics intelligently selects the direct path:
- **Selected path:** `dim_products` → `fct_inventory` ✅
  - **Pattern:** Dimension to fact (one-to-many)
  - **Tier:** Tier 1 (Best - pure one-to-many relationships)
  - **Length:** 2 hops

- **Alternative path:** `dim_products` → `fct_orders` → `dim_dates` → `fct_inventory` ❌
  - **Pattern:** Mixed - goes through multiple facts
  - **Tier:** Tier 4 (Mixed pattern not following standard analytics patterns)
  - **Length:** 4 hops

Holistics automatically selects the first path because **Tier 1 ranks higher than Tier 4**. The direct dimension-to-fact relationship follows the most common and reliable analytics pattern.

For more details on how path selection works, see [Ambiguity in Join Paths](/docs/datasets/dataset-relationships#ambiguity-in-join-paths).

## Using Alternative Paths with `with_relationships()`

If you need a specific path for your use case, you can explicitly specify it using `with_relationships()` in your metric definitions.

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

  dimension item_value {
    label: 'Item Value'
    type: 'number'
  }

  measure total_gmv {
    label: 'Total GMV'
    type: 'number'
    definition: @aql sum(fct_orders.item_value);;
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

  dimension quantity_available {
    label: 'Quantity Available'
    type: 'number'
  }

  measure total_quantity {
    label: 'Total Available Quantity'
    type: 'number'
    definition: @aql sum(fct_inventory.quantity_available);;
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

```aml title="dim_dates.model.aml"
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

### Step 3: Build Dataset with All Relationships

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
    // Orders connections
    relationship(fct_orders.product_id > dim_products.id, true),
    relationship(fct_orders.created_at > dim_dates.date, true),

    // Inventory connections (all active - Holistics handles ambiguity automatically)
    relationship(fct_inventory.product_id > dim_products.id, true),
    relationship(fct_inventory.created_at > dim_dates.date, true)
  ]

  // Holistics automatically uses the direct path: fct_inventory → dim_products
  metric total_available_products {
    label: 'Total Available Quantity'
    type: 'number'
    definition: @aql
      fct_inventory | sum(fct_inventory.quantity_available)
    ;;
  }

  // Uses the direct path: fct_orders → dim_products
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

- **[Snowflake Dimensions](/docs/modeling/modeling-patterns/snowflake-dimensions)** - Add dimension hierarchies
- **[Role-Playing Dimensions](/docs/modeling/modeling-patterns/role-playing-dimensions)** - Same dimension, multiple meanings
- **[Handle Path Ambiguity Guide](/docs/dataset-path-ambiguity)** - Deep dive into ambiguity resolution

---

## Additional Resources

- [Dataset Relationships](/docs/datasets/dataset-relationships)
- [with_relationships() Reference](/as-code/reference/with_relationships)