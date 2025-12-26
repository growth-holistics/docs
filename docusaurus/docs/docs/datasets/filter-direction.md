---
title: "Configuring fact-dimension compatibility"
description: Control how filters and aggregations flow between models in relationships
slug: /docs/filter-direction
---

## Introduction

In a multi-fact modeling setup (like a [galaxy schema](/docs/modeling/modeling-patterns/galaxy-schema)), each metric belongs to a specific fact table and has a defined set of dimensions that make analytical sense to segment by.

Consider this e-commerce dataset with two fact tables (`fct_orders` and `fct_inventory`) sharing several dimension tables:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  models: [
    dim_users, dim_products, dim_cities,
    dim_merchants, dim_categories,
    fct_orders, fct_inventory
  ]

  relationships: [
    // Dimension to fct_orders
    relationship(fct_orders.user_id > dim_users.id, true),
    relationship(fct_orders.product_id > dim_products.id, true),

    // Dimension to fct_inventory
    relationship(fct_inventory.product_id > dim_products.id, true),

    // Dimension chains
    relationship(dim_users.city_id > dim_cities.id, true),
    relationship(dim_products.merchant_id > dim_merchants.id, true),
    relationship(dim_products.category_id > dim_categories.id, true),
  ]
}
```

Based on the schema above, **each metric should only be combined with certain dimensions**:

<VideoPlayer src="https://media.holistics.io/26752ed0-metric-can-group-with.mp4" />

- **`total_orders`** (from `fct_orders`) makes sense to segment by dimensions from `dim_users`, `dim_products`, `dim_cities`, `dim_merchants`, and `dim_categories`
- **`total_inventory`** (from `fct_inventory`) makes sense to segment by dimensions from `dim_products`, `dim_merchants`, and `dim_categories`

## The problem: Invalid breakdowns are allowed by default

With the above setup, some metric-dimension combinations don't make analytical sense:

### Example: Unintended Intermerdiate Join

`total_inventory` by `dim_users.email`: inventory isn't tied to users

![](https://media.holistics.io/95493855-intermediate-join.png)

### Example: Unintended Cross-Fact Join

- `total_inventory` by `fct_orders.status`: inventory isn't tied to orders
- `total_orders` by `fact_inventory.id`: inventory isn't tied to orders

![](https://media.holistics.io/964f6639-cross-fact-join.png)

By default, Holistics allows these combinations because it finds indirect join paths through shared dimensions (e.g., `dim_users → fct_orders → dim_products → fct_inventory`). This can produce incorrect or inflated results.

## Why This Happens

By default, Holistics treats all relationships as **bidirectional** for filtering and grouping purposes. This means:

- Dimensions can filter and group facts (expected behavior)
- Facts can also pull in other facts through shared dimensions (often problematic)

## How to Solve This

The solution is to explicitly control which models can filter and group other models using the `filter_direction` property on relationships.

### The `filter_direction` Property

`filter_direction` is a property of the [relationship configuration](/docs/datasets/dataset-relationships) in a dataset:

```aml
Dataset ecommerce {
  ...

  models: [model_a, model_b]

  relationships: [
    //highlight-next-line
    relationship(model_a.field > model_b.field, true, 'one_way')
    //                                                 ^^^^^^^^
    //                                          'one_way' or 'two_way'
    //                                          defaults to 'two_way' if not specified
  ]
}
```

| Value | Behavior | When to Use |
|-------|----------|-------------|
| `one_way` | Filters flow only from the "one" side (dimension) to the "many" side (fact). | Standard dimension-to-fact relationships. <br/><br/>Use this as your default for <br/>* [Star schema](/docs/modeling/modeling-patterns/star-schema) or <br/>* [Galaxy schema](/docs/modeling/modeling-patterns/galaxy-schema). |
| `two_way` | Filters can flow in both directions. | * [Many-to-many](/docs/relationships#handling-many-to-many-n-n-relationship) relationships <br/> * 1:1 relationships |

### Applying to the Galaxy Schema Example

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...
  
  models: [
    dim_users, dim_products, dim_dates, dim_cities,
    dim_merchants, dim_categories,
    fct_orders, fct_inventory
  ]

  relationships: [
    // Dimension to fct_orders (one-way: dimension filters fact)
    relationship(fct_orders.user_id > dim_users.id, true, 'one_way'),
    relationship(fct_orders.product_id > dim_products.id, true, 'one_way'),
    relationship(fct_orders.created_date > dim_dates.date_key, true, 'one_way'),

    // Dimension to fct_inventory (one-way: dimension filters fact)
    relationship(fct_inventory.product_id > dim_products.id, true, 'one_way'),
    relationship(fct_inventory.created_date > dim_dates.date_key, true, 'one_way'),

    // Dimension chains (one-way flows through)
    relationship(dim_users.city_id > dim_cities.id, true, 'one_way'),
    relationship(dim_products.merchant_id > dim_merchants.id, true, 'one_way'),
    relationship(dim_products.category_id > dim_categories.id, true, 'one_way'),
  ]
}
```

With this setup:

- ✅ `fct_orders` metrics can be grouped by `dim_users`, `dim_products`, `dim_dates`, `dim_cities`, `dim_merchants`, and `dim_categories`
- ✅ `fct_inventory` metrics can be grouped by `dim_products`, `dim_dates`, `dim_merchants`, and `dim_categories`
- ❌ `fct_inventory` metrics **cannot** be grouped by `dim_users`, `dim_cities`, or `fct_orders` fields (no valid path exists)

## Edge Cases

### Legitimate Reverse-Flow Queries

Sometimes you have a valid business need to query in the "reverse" direction. For example:

> "What's the latest user sign-up date for each order status?"

This requires: `fct_orders.status → dim_users.sign_up_date`

The relationship is still 1-to-many (one user has many orders) with no fan-out risk, but `filter_direction: 'one_way'` blocks it because it goes "backwards" from the fact to the dimension.

**Solution:** Use [`with_relationships()`](/as-code/reference/with_relationships) to override the direction for specific metrics:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  // ... models and relationships ...

  metric latest_user_signup_by_order_status {
    label: "Latest User Sign-up Date"
    description: "Shows the most recent user sign-up date"
    definition: @aql
      max(dim_users.sign_up_date)
      | with_relationships(
          relationship(fct_orders.user_id > dim_users.id, true, 'two_way')
        )
    ;;
  }
}
```

This allows the specific metric to use bidirectional traversal while keeping the default `one_way` protection for everything else.
