---
title: "Control Which Dimensions Can Group Your Metrics"
description: Control how filters and aggregations flow between models in relationships
slug: /docs/filter-direction
---

## Introduction

When working with datasets that have multiple fact tables sharing common dimensions (a [galaxy schema](/docs/modeling/modeling-patterns/galaxy-schema)), you may encounter an issue: Holistics can automatically find join paths between models that might produce unexpected results.

Consider this e-commerce dataset with two fact tables (`fct_orders` and `fct_inventory`) sharing several dimension tables:

<iframe width="100%" height="600" src='https://dbdiagram.io/e/6936797085d373de45cfd71d/69398f38e877c630744fa887'> </iframe>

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
    relationship(fct_orders.user_id > dim_users.id, true),
    relationship(fct_orders.product_id > dim_products.id, true),
    relationship(fct_orders.created_date > dim_dates.date_key, true),

    // Dimension to fct_inventory (one-way: dimension filters fact)
    relationship(fct_inventory.product_id > dim_products.id, true),
    relationship(fct_inventory.created_date > dim_dates.date_key, true),

    // Dimension chains (one-way flows through)
    relationship(dim_users.city_id > dim_cities.id, true),
    relationship(dim_products.merchant_id > dim_merchants.id, true),
    relationship(dim_products.category_id > dim_categories.id, true),
  ]
}
```

Business users expect to select any metric and dimension combination and get correct results. However, when Holistics finds indirect paths through shared dimensions, it can return inflated or incorrect aggregations.

### Example: Unintended Cross-Fact Join

Suppose you want to analyze **inventory quantities by order status**:

- **Metric:** `SUM(fct_inventory.quantity_available)`
- **Dimension:** `fct_orders.status`

There's no direct relationship between `fct_inventory` and `fct_orders`. However, Holistics finds an indirect path:

```
fct_orders → dim_products → fct_inventory
```

or

```
fct_orders → dim_dates → fct_inventory
```

This creates a many-to-many join between the two fact tables, resulting in **inflated totals** from an implicit cartesian product. The query runs without errors, but the numbers are wrong analytically.

### Example: Unintended Intermediate Join

What if you want to analyze **inventory quantities by user email**:

- **Metric:** `SUM(fct_inventory.quantity_available)`
- **Dimension:** `dim_users.email`

Holistics might traverse: `dim_users → fct_orders → dim_products → fct_inventory`

This unnecessarily introduces order data into the aggregation path, producing incorrect counts.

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
