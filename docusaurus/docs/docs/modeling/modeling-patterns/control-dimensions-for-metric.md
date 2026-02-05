---
title: "Controlling Which Dimensions Can Be Used With a Metric"
description: Control how filters and aggregations flow between models in relationships
---

## Introduction

In a well-designed analytical setup, **each metric should only be broken down by dimensions that are semantically relevant to it**. While many fields may be technically joinable, only a subset of those combinations preserve the intended meaning of a metric.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/-aNOCHtAD1U?si=Nt3FcAtbMWZ3c3d" title="Video demonstrating how to control dimensions for metrics" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

This document shows how you can **explicitly control which dimensions can be used with each metric** in Holistics.

For example, in a typical multi-fact ([**galaxy schema**](/docs/modeling/modeling-patterns/galaxy-schema)) setup shown below, order-related metrics and inventory-related metrics **each have their own distinct set of compatible dimensions**.


<VideoPlayer src="https://media.holistics.io/26752ed0-metric-can-group-with.mp4" />


## Problem: Invalid metric breakdowns

In complex modeling setup, it’s possible to run queries that are **technically valid but analytically misleading**.

In Holistics, these cases often show up as metric breakdowns that return results successfully, yet no longer represent a meaningful business concept. This typically happens when a **metric is segmented by dimensions that are outside the context of the fact it belongs to**.

For example, inventory-related metrics are not tied to individual orders or users. Breaking them down by order, user, or city attributes therefore does not make sense from a business perspective. However, in a multi-fact setup where fact tables share common dimensions, such combinations can still be queried and will return results.

![Multi-fact model where querying a metric from one fact model and a dimension to other fact model](https://media.holistics.io/f8d94e64-filter-direction-invalid-path.png)

Imagine a user asking: **"What is the total inventory quantity available by user email?"**. This question doesn't make sense, as inventory exists at the product level, not the user level. Yet with the default relationship setup, they can drag `Total Quantity Available` (from `fact_inventory`) and `User Email` (from `dim_users`) into a report, and the system will return results.

<img alt="Incorrect result showing inventory quantity by user email" src="https://media.holistics.io/bcd20446-fd-incorrect.png" />

The most dangerous aspect of these queries is that they fail silently. Because the query executes successfully and produces plausible-looking output, end users may assume the results are correct, even though the breakdown itself is fundamentally invalid.


## Why this happens: Bidirectional relationship

In Holistics, a dimension from one model can be combined with a metric from another model as long as there's a path of relationships connecting them, regardless of how many models sit in between.

Take `dim_users` and `fact_inventory` as an example. A path exists between them:

```
dim_users → fact_orders → dim_products → fact_inventory
```

![](https://media.holistics.io/b8be0216-invalid-path.png)

Because this path exists, the system allows you to break down `inventory` metrics by any dimensions from `dim_users`.

**This is technically valid, but analytically wrong.**

By default, **relationships in Holistics are bidirectional**, so filters and groupings can flow in either direction. This lets the system traverse from `fact_orders` through `dim_products` into `fact_inventory`, creating an unintentional cross-fact path.

The issue is that **inventory isn't tied to users**. One product can have multiple inventory records (across warehouses, for example), so grouping inventory by user inflates the results. The query runs successfully and the numbers look plausible, but they're misleading.



<!-- ## Problem: Invalid metric breakdowns (v2)

In Holistics, once relationships are defined, the system allows end users to combine a metric with **any dimension that is reachable through a join path**. As long as a path exists between a metric’s fact table and a dimension table, the combination is considered valid for querying.

In practice, however, many of these combinations are **analytically invalid**. The fact that two fields can be joined does not necessarily mean they should be analyzed together or produce meaningful results.

For example, combining an inventory-related metric with dimensions from the order, user, or city side is not meaningful, since inventory is not tied to individual orders or users. However, because the two fact tables share common dimensions (`dim_products`), the system can still identify a valid join path and return results:

![Multi-fact model where querying a metric from one fact model and a dimension to other fact model](https://media.holistics.io/95493855-intermediate-join.png)

The most dangerous aspect of these queries is that they do not fail. Because the results are returned successfully—and often look plausible at first glance—end users may assume they are correct, even though the underlying breakdown no longer reflects a meaningful or accurate analysis. -->



<!-- ## What we want: Semantic compatibility

The core issue with invalid metric breakdowns is that **technical joinability does not imply analytical validity**. From a modeling perspective, each metric belongs to a specific fact table, and each fact table has a limited set of dimensions that describe it meaningfully.

A valid breakdown is therefore defined by **semantic compatibility**, not by whether a join path exists. Order-related metrics, for example, can be analyzed by users, products, cities, merchants, and categories. Inventory-related metrics, by contrast, are only meaningful when broken down by product and merchant attributes—even though both facts may share common dimensions.

The goal is to encode these rules directly into the model, so that invalid combinations are blocked by default rather than left to user discretion.

![](https://media.holistics.io/519b492b-filter-direction-one-way.png) -->



## The Solution: Single-directional relationships

To prevent invalid cross-fact paths, you can control the direction in which filters and groupings flow between models using the [`filter_direction`](/docs/filter-direction) property on relationships.

![](https://media.holistics.io/519b492b-filter-direction-one-way.png)

Setting `filter_direction` to `one_way` allows dimensions to filter and group metrics in fact models, but blocks the reverse. This means `dim_products` can filter `fact_inventory`, but `fact_orders` cannot traverse through `dim_products` to reach `fact_inventory`.

The guiding principle: **dimensions describe facts, not the other way around.**

## Applying This to a Multi-Fact Example

Consider an e-commerce dataset with two fact tables:

* `fact_orders`
* `fact_inventory`

And shared dimensions like `users`, `products`, `merchants`, and `categories`.

To fix this, add `'one_way'` to all dimension-to-fact and dimension-chain relationships. By default, relationships have no `filter_direction` specified, which means they default to `two_way`. Adding `'one_way'` restricts the filter flow to one direction only.

<Tabs defaultValue="after">
<TabItem value="before" label="Before">

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  models: [
    dim_users, dim_products, dim_cities,
    dim_merchants, dim_categories,
    fact_orders, fact_inventory
  ]

  relationships: [
    relationship(fact_orders.user_id > dim_users.id, true),
    relationship(fact_orders.product_id > dim_products.id, true),
    relationship(fact_inventory.product_id > dim_products.id, true),
    relationship(dim_users.city_id > dim_cities.id, true),
    relationship(dim_products.merchant_id > dim_merchants.id, true),
    relationship(dim_products.category_id > dim_categories.id, true)
  ]
}
```

</TabItem>
<TabItem value="after" label="After">

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  models: [
    dim_users, dim_products, dim_cities,
    dim_merchants, dim_categories,
    fact_orders, fact_inventory
  ]

  relationships: [
    //highlight-start
    relationship(fact_orders.user_id > dim_users.id, true, 'one_way'),
    relationship(fact_orders.product_id > dim_products.id, true, 'one_way'),
    relationship(fact_inventory.product_id > dim_products.id, true, 'one_way'),
    relationship(dim_users.city_id > dim_cities.id, true, 'one_way'),
    relationship(dim_products.merchant_id > dim_merchants.id, true, 'one_way'),
    relationship(dim_products.category_id > dim_categories.id, true, 'one_way')
    //highlight-end
  ]
}
```

</TabItem>
</Tabs>

With `'one_way'` set on all relationships:

* `fact_orders` metrics can only be grouped by dimensions that directly describe orders
* `fact_inventory` metrics can only be grouped by dimensions that directly describe inventory
* No accidental paths exist between fact tables

As a result:

* ✅ Valid breakdowns continue to work
* ❌ Invalid breakdowns are blocked by design
* ❌ Cross-fact joins are no longer possible

This turns semantic correctness into a **default guarantee**, not a guideline.

<img alt="Dimension blocked from being used with metric after setting one_way filter direction" src="https://media.holistics.io/e6097415-fd-block-correct.png" />

<!-- Bidirectional flow (`two_way`) is also supported, but should be used selectively. For star schemas and galaxy schemas, `one_way` provides a safe default that prevents cross-fact joins while preserving intended analytical flexibility.

| Value     | Meaning                                                                |
| --------- | ---------------------------------------------------------------------- |
| `one_way` | Filters flow from the “one” side (dimension) to the “many” side (fact) |
| `two_way` | Filters can flow in both directions                                    | -->



<!-- From a modeling perspective:

* **Each metric belongs to a specific fact table**
* **Each fact table has a limited, intentional set of dimensions** it can be meaningfully analyzed by

A valid breakdown is not defined by joinability alone, but by **semantic compatibility**.

For example:
* Metrics from `fact_orders` can be broken down by: users, products, cities, merchants, categories
* Metrics from `fact_inventory` can be broken down by: products, merchants, categories

The goal is to **encode these rules into the model**, so invalid combinations are impossible by default.

![](https://media.holistics.io/519b492b-filter-direction-one-way.png) -->


<!-- ## The solution: One-way filter flow

To enforce semantic correctness, Holistics provides the `filter_direction` property on relationships.

`filter_direction` controls **which direction filters and groupings are allowed to flow between models**.

### The key principle

For most analytical models:

> **Dimensions should filter facts, not the other way around.**

This is represented by setting relationships to `one_way`.

### Relationship directions

| Value     | Meaning                                                                |
| --------- | ---------------------------------------------------------------------- |
| `one_way` | Filters flow from the “one” side (dimension) to the “many” side (fact) |
| `two_way` | Filters can flow in both directions                                    |

For **star schemas** and **galaxy schemas**, `one_way` should be the default. -->


<!-- ## Legitimate Exceptions: When Reverse Flow Is Needed

There are cases where querying “against the grain” is valid and intentional.

### Use case 1: Aggregating dimension attributes by fact attributes

Example question:

> “What is the latest user sign-up date for each order status?”

This requires:

```
fact_orders → dim_users
```

Even though the relationship is one-to-many, the aggregation is safe and meaningful.

### Use case 2: Using a fact table as a bridge between dimensions

Example question:

> “Which users purchased a given product?”

This requires:

```
dim_products → fact_orders → dim_users
```

Here, the fact table acts as a bridge in a many-to-many analysis between dimensions.

With strict `one_way` relationships, both of these queries would be blocked. -->


<!-- ## How to Handle Exceptions Safely

There are two ways to allow reverse-flow queries without reintroducing global risk.

### Option 1: Override relationships for a specific metric (recommended)

Use `with_relationships()` to temporarily allow bidirectional flow for a single metric.

This approach:

* Keeps the global model safe
* Makes the exception explicit
* Avoids unintended side effects

This is ideal for:

* One-off metrics
* Advanced analytical use cases
* High-risk schemas

### Option 2: Change a relationship to `two_way`

If reverse traversal is frequently valid between two models, you can change the relationship itself to `two_way`.

This should only be done when:

* The relationship is genuinely safe in both directions
* You have verified that no new paths are created between fact tables

In multi-fact setups, **`two_way` relationships compose**, so use them sparingly.

---

## Rules of Thumb

* Reachable does not mean valid
* Use `one_way` as the default in star and galaxy schemas
* Treat `two_way` relationships as high-leverage tools with real risk
* Prefer metric-level overrides over global model changes
* Always reason about the full relationship graph, not just a single edge -->