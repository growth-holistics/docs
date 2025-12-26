---
title: "Configuring fact-dimension compatibility"
description: Control how filters and aggregations flow between models in relationships
slug: /docs/filter-direction
---

## Introduction

In a multi-fact modeling setup (like a [galaxy schema](/docs/modeling/modeling-patterns/galaxy-schema)), each metric belongs to a specific fact table and has a defined set of dimensions that make analytical sense to segment by.

Consider this e-commerce dataset with two fact tables (`fact_orders` and `fact_inventory`) sharing several dimension tables:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  models: [
    dim_users, dim_products, dim_cities,
    dim_merchants, dim_categories,
    fact_orders, fact_inventory
  ]

  relationships: [
    // Dimension to fact_orders
    relationship(fact_orders.user_id > dim_users.id, true),
    relationship(fact_orders.product_id > dim_products.id, true),

    // Dimension to fact_inventory
    relationship(fact_inventory.product_id > dim_products.id, true),

    // Dimension chains
    relationship(dim_users.city_id > dim_cities.id, true),
    relationship(dim_products.merchant_id > dim_merchants.id, true),
    relationship(dim_products.category_id > dim_categories.id, true),
  ]
}
```

Based on the schema above, **each metric should only be combined with certain dimensions**:

<VideoPlayer src="https://media.holistics.io/26752ed0-metric-can-group-with.mp4" />

- **`total_orders`** (from `fact_orders`) makes sense to segment by dimensions from `dim_users`, `dim_products`, `dim_cities`, `dim_merchants`, and `dim_categories`
- **`total_inventory`** (from `fact_inventory`) makes sense to segment by dimensions from `dim_products`, `dim_merchants`, and `dim_categories`

### The problem: Invalid breakdowns are allowed by default

With the above setup, some metric-dimension combinations don't make analytical sense:

#### Example: Unintended Intermediate Join

`total_inventory` by `dim_users.email`: inventory isn't tied to users

![](https://media.holistics.io/95493855-intermediate-join.png)

#### Example: Unintended Cross-Fact Join

- `total_inventory` by `fact_orders.status`: inventory isn't tied to orders
- `total_orders` by `fact_inventory.id`: orders aren't tied to inventory

![](https://media.holistics.io/964f6639-cross-fact-join.png)

### Why does this happen?

By default, relationships are **bidirectional**, meaning filters and groupings can flow in both directions. This allows indirect join paths through shared dimensions (e.g., `dim_users → fact_orders → dim_products → fact_inventory`), which can produce incorrect or inflated results.

![](https://media.holistics.io/6c3a517d-invalid-filter-path.png)

You can prevent this using the `filter_direction` property.

## The `filter_direction` Property

`filter_direction` **controls which direction filters and groupings can flow between models** in a relationship.

For example, given a relationship `fact_orders.user_id > dim_users.id`:
- With `one_way`: You can group `fact_orders` metrics by `dim_users` dimensions, but not the reverse
- With `two_way`: You can group in both directions

It's a property of the [relationship configuration](/docs/datasets/dataset-relationships) in a dataset:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  models: [dim_users, fact_orders]

  relationships: [
    //highlight-next-line
    relationship(fact_orders.user_id > dim_users.id, true, 'one_way')
    //                                                      ^^^^^^^^
    //                                                'one_way' or 'two_way'
    //                                              defaults to 'two_way' if not specified
  ]
}
```

| Value | Behavior | When to Use |
|-------|----------|-------------|
| `one_way` | Filters flow only from the "one" side (dimension) to the "many" side (fact). | Standard dimension-to-fact relationships. <br/><br/>Use this as your default for <br/>* [Star schema](/docs/modeling/modeling-patterns/star-schema) or <br/>* [Galaxy schema](/docs/modeling/modeling-patterns/galaxy-schema). |
| `two_way` | Filters can flow in both directions. | * [Many-to-many](/docs/relationships#handling-many-to-many-n-n-relationship) relationships <br/> * 1:1 relationships |

### Applying to the e-commerce example

To fix the invalid breakdowns in our e-commerce dataset, set all relationships to `'one_way'`:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...
  
  models: [
    dim_users, dim_products, dim_cities,
    dim_merchants, dim_categories,
    fact_orders, fact_inventory
  ]

  relationships: [
    // Dimension to fact_orders (one-way: dimension filters fact)
    relationship(fact_orders.user_id > dim_users.id, true, 'one_way'),
    relationship(fact_orders.product_id > dim_products.id, true, 'one_way'),

    // Dimension to fact_inventory (one-way: dimension filters fact)
    relationship(fact_inventory.product_id > dim_products.id, true, 'one_way'),

    // Dimension chains (one-way flows through)
    relationship(dim_users.city_id > dim_cities.id, true, 'one_way'),
    relationship(dim_products.merchant_id > dim_merchants.id, true, 'one_way'),
    relationship(dim_products.category_id > dim_categories.id, true, 'one_way'),
  ]
}
```

![](https://media.holistics.io/519b492b-filter-direction-one-way.png)

With this setup:

- ✅ `fact_orders` metrics can be grouped by `dim_users`, `dim_products`, `dim_cities`, `dim_merchants`, and `dim_categories`
- ✅ `fact_inventory` metrics can be grouped by `dim_products`, `dim_merchants`, and `dim_categories`
- ❌ `fact_inventory` metrics **cannot** be grouped by `dim_users`, `dim_cities`, or `fact_orders` fields (no valid path exists)

## Edge Cases: Legitimate Reverse-Flow Queries

Sometimes you have a valid business need to query in the "reverse" direction. Here are two common scenarios:

**Use case 1: Aggregating dimension attributes by fact attributes**

> "What's the latest user sign-up date for each order status?"

This requires: `fact_orders.status → dim_users.sign_up_date`

The relationship is still 1-to-many (one user has many orders) with no fan-out risk, but `filter_direction: 'one_way'` blocks it because it goes "backwards" from the fact to the dimension.

**Use case 2: Many-to-many between dimensions via a bridge table**

> "List all users purchase a specific product"

This requires traversing: `dim_products → fact_orders → dim_users`

Here, `fact_orders` acts as a bridge table connecting two dimension models. With `one_way` on both relationships, you can't traverse from `dim_users` through to `dim_products`.


### Solution

For both use cases above, you have two options

**Option 1: Override for a specific metric**

Use [`with_relationships()`](/as-code/reference/with_relationships) to override the direction for individual metrics. This keeps the default `one_way` protection while allowing specific metrics to use bidirectional traversal.

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  // ... models and relationships ...

  
  // Use case 1: Aggregating dimension attributes by fact attributes
  metric latest_user_signup_by_order_status {
    label: "Latest User Sign-up Date"
    definition: @aql
      max(dim_users.sign_up_date)
      | with_relationships(
          relationship(fact_orders.user_id > dim_users.id, true, 'two_way')
        )
    ;;
  }

  
  // Use case 2: Many-to-many between dimensions via a bridge table
  metric list_users_by_products {
    label: "List All Users Purchase Product"
    definition: @aql
      unique(dim_users.email)
      | with_relationships(
          relationship(fact_orders.user_id > dim_users.id, true, 'two_way')
        )
    ;;
  }

}
```

**Option 2: Change the relationship to `two_way`**

If you have multiple scenarios where reverse-flow queries make sense between two models, change the relationship's `filter_direction` from `'one_way'` to `'two_way'`:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  relationships: [
    //highlight-next-line
    relationship(fact_orders.user_id > dim_users.id, true, 'two_way'),
    relationship(fact_orders.product_id > dim_products.id, true, 'one_way'),

    relationship(fact_inventory.product_id > dim_products.id, true, 'one_way'),

    relationship(dim_users.city_id > dim_cities.id, true, 'one_way'),
    relationship(dim_products.merchant_id > dim_merchants.id, true, 'one_way'),
    relationship(dim_products.category_id > dim_categories.id, true, 'one_way'),
  ]
}
```

In a multi-fact setup, changing one relationship to `two_way` won't cause cross-fact or intermediate joins as long as the other relationships remain `one_way`. 

In the example above, setting `fact_orders → dim_users` to `two_way` is safe because `dim_products → fact_orders` is still `one_way`, there's no path from `dim_users` to `fact_inventory`.

:::warning
Be careful when setting relationships to `two_way` in multi-fact scenarios. If you set too many relationships to `two_way`, you may inadvertently create paths between fact tables, leading to the same cross-fact join issues described earlier. Always review your relationship graph to ensure no unintended paths exist.
:::
