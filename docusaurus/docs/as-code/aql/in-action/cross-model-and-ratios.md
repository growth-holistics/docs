---
title: "Cross-Model Metrics & Ratios"
description: "Combine models, build cross-model aggregations, filtered metrics with where(), and ratio metrics — Q03 and Q04 from the AQL in Action walkthrough."
sidebar_label: "Cross-Model Metrics & Ratios"
slug: /as-code/aql/in-action/cross-model-and-ratios
---

These queries build on the basics by aggregating across multiple models, applying filters at the metric level with [`where()`](/reference/where), and composing ratios from metrics. They use the [shared e-commerce data model](/as-code/aql/in-action).

## Q03: Cross-model revenue calculations

**Learn here:**

- How to combine different models
- How to create metrics across multiple models
- How to use cross-model aggregations

This question calculates revenue for unshipped orders by customer.

Let's start with a basic explore showing orders and customers:

```aml
explore {
  dimensions {
    customer_name: users.full_name,
    order_id: orders.id,
    order_date: orders.created_at
  }
}
```

Now we want to calculate revenue for each order. Since revenue comes from `order_items.quantity × products.price`, we need cross-model aggregation.

The challenge: calculating order revenue requires combining data from multiple models. In AQL, relationships between models are encoded ahead of time:

- Each order_item has one order
- Each order_item has one product

This means from `order_items` we can directly access columns from `orders` and `products` as if they were columns of `order_items`. However, from `orders`, we cannot directly access `order_items` columns without aggregation — one order can have many order items.

In AQL, when you need to aggregate across multiple models, you must specify at which model to aggregate:

```aml
explore {
  dimensions {
    customer_name: users.full_name,
    order_id: orders.id,
    order_date: orders.created_at
  }

  measures {
    order_revenue: sum(order_items, products.price * order_items.quantity)
  }
}
```

`sum(order_items, ...)` tells AQL to aggregate at the `order_items` level. The expression `products.price * order_items.quantity` works because each order_item has exactly one product.

To make this reusable, define revenue metrics in the dataset:

```aml
// In ecommerce.dataset.aml
metric sum_revenue {
  label: 'Sum Revenue'
  type: 'number'
  definition: @aql sum(order_items, products.price * order_items.quantity) ;;
}

metric avg_revenue {
  label: 'Average Revenue'
  type: 'number'
  definition: @aql avg(order_items, products.price * order_items.quantity) ;;
}
```

Now we can use these metrics anywhere. Let's add a filter for unshipped orders and sort by revenue:

```aml
explore {
  dimensions {
    customer_name: users.full_name,
    order_id: orders.id,
    order_date: orders.created_at
  }

  measures {
    order_revenue: sum_revenue
  }

  filters {
    orders.status != 'delivered'
  }

  sorts {
    order_revenue desc
  }
}
```

The relationships are pre-defined, and AQL automatically handles the joins when you aggregate across models.

## Q04: Filtered metrics and ratios

**Learn here:**

- How to create filtered metrics
- How to build ratio metrics
- How to combine different models in a single metric

This question calculates what percentage of revenue comes from products created during a promotional period.

The [`where()`](/reference/where) function creates filtered versions of metrics. This is useful when you want to calculate metrics for a subset of data without modifying existing metrics.

First, let's define "promotional products" — products created in a specific time period. Notice how we reuse the `sum_revenue` metric from Q03 and apply a filter to it:

```aml
metric promo_revenue {
  label: 'Promotional Revenue'
  type: 'number'
  definition: @aql
    sum_revenue
    | where(products.created_at >= @2024-01 and products.created_at < @2024-02)
  ;;
}
```

:::tip Knowledge Checkpoint
The pipe operator (`|`) chains operations on expressions. In this example, `sum_revenue | where(...)` takes the result of `sum_revenue` and applies a filter condition to it. Learn more about [pipe operators in AQL](/reference/pipe).
:::

Now we can use these metrics in an explore:

```aml
explore {
  dimensions {
    orders.created_at | month()
  }

  measures {
    promo_revenue,

    total_revenue: sum_revenue,

    promo_percentage: safe_divide(promo_revenue, sum_revenue) * 100
  }
}
```

## Next

Continue to [Aggregated Dimensions with `dimensionalize`](/as-code/aql/in-action/dimensionalize) (Q05–Q06) to learn how to turn aggregations into reusable dimensions for segmentation and distribution analysis.
