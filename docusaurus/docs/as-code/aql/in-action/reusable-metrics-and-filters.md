---
title: "Reusable Metrics, Dimensions & Filters"
description: "Slice metrics by dimensions, define reusable metrics and AQL dimensions, and apply filters — Q01 and Q02 from the AQL in Action walkthrough."
sidebar_label: "Reusable Metrics & Filters"
slug: /as-code/aql/in-action/reusable-metrics-and-filters
---

These two queries cover the fundamentals: slicing a metric by a dimension, promoting ad-hoc expressions into reusable metrics and AQL dimensions, and applying filters. They both use the [shared e-commerce data model](/as-code/aql/in-action).

## Q01: Pricing summary report

**Learn here:**

- How to slice and dice metrics by dimensions of a single table
- How to make a reusable metric object
- How to use filters

This question counts business metrics by the status of orders — what was delivered, cancelled, and refunded.

An explore in AQL is a collection of dimensions and metrics. By default, every metric is grouped by all the dimensions. So, to implement this, we slice the data by `orders.status`.

Counting orders is the basic explore using the [`count()`](/reference/aggregator-functions#count) aggregate function:

```aml
explore {
  dimensions {
    orders.status
  }

  measures {
    order_count: count(orders.id)
  }
}
```

You can ad hoc count on any model using the Holistics UI.

Q01 requires several additional metrics. Let's add "Unique Users Count" and "Average number of orders per User". We can build the explore to include those metrics directly:

```aml
explore {
  dimensions {
    orders.status
  }

  measures {
    order_count: count(orders.id),
    unique_users: count_distinct(orders.user_id),
    orders_per_user: count(orders.id) / count_distinct(orders.user_id)
  }
}
```

This computes them in an explore, but it does not make those metrics part of the semantic model. To add them to the semantic model, we create them in the dataset definition.

[Metrics](/as-code/aml/dataset-field#metric) are standalone aggregations. They can be defined once and reused anywhere.

```aml
// In ecommerce.dataset.aml
metric unique_users {
  label: 'Unique Users'
  type: 'number'
  definition: @aql count_distinct(orders.user_id) ;;
}

metric orders_per_user {
  label: 'Orders Per User'
  type: 'number'
  definition: @aql count(orders.id) / count_distinct(orders.user_id) ;;
}
```

Now the explore can look like:

```aml
explore {
  dimensions {
    orders.status
  }

  measures {
    order_count: count(orders.id),
    unique_users,
    orders_per_user
  }
}
```

But what if we want to see these metrics only on a subset of the data? Let's add filters:

```aml
explore {
  dimensions {
    orders.status
  }

  measures {
    order_count: count(orders.id),
    unique_users,
    orders_per_user
  }

  filters {
    orders.created_at <= @2024,
    orders.status in ['delivered', 'cancelled', 'refunded']
  }
}
```

This will not count any orders after January 1, 2024. The [`@2024`](/reference/type-datetime) syntax is a time expression representing the start of year 2024.

## Q02: Product category analysis

**Learn here:**

- How to build AQL dimensions
- How to use AQL dimensions in filters

This question focuses on finding how many products are not in the "Electronics" category. Products outside of electronics might represent the diversity of the catalog.

The way to identify a non-electronics product in the data is to check if the product's category name doesn't contain "Electronics": `categories.name not ilike '%Electronics%'`.

It's easy to count non-electronics products in an explore:

```aml
explore {
  measures {
    product_count: count(products.id)
  }

  filters {
    categories.name not ilike '%Electronics%'
  }
}
```

But what if we want to reuse the logic of identifying non-electronics products elsewhere?

So far, all the dimensions we've used were columns in the data. An AQL [dimension](/as-code/aml/dataset-field#dimension) is like a "virtual column". Let's codify this logic by creating an AQL dimension `is_electronics`:

```aml
// In ecommerce.dataset.aml
dimension is_electronics {
  model: products
  label: 'Is Electronics'
  type: 'truefalse'
  definition: @aql categories.name ilike '%Electronics%' ;;
}
```

Now we can filter out electronics products:

```aml
explore {
  measures {
    product_count: count(products.id)
  }

  filters {
    products.is_electronics is not true
  }
}
```

We can also use `is_electronics` as a dimension to group by and see the distribution:

```aml
explore {
  dimensions {
    products.is_electronics
  }

  measures {
    product_count: count(products.id),
    avg_price: avg(products.price)
  }
}
```

If a calculation is defined in an explore, it is not reusable elsewhere. Define it as an AQL dimension or metric in the dataset to reuse it and manage changes.

## Next

Continue to [Cross-Model Metrics & Ratios](/as-code/aql/in-action/cross-model-and-ratios) (Q03–Q04) to see how AQL handles aggregations that span multiple models.
