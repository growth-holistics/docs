---
title: "Aggregated Dimensions with dimensionalize"
description: "Use dimensionalize() to turn aggregations into reusable dimensions for VIP segmentation, frequency buckets, and distributions — Q05 and Q06 from the AQL in Action walkthrough."
sidebar_label: "Aggregated Dimensions"
slug: /as-code/aql/in-action/dimensionalize
---

These queries demonstrate the [`dimensionalize`](/reference/dimensionalize) function — turning aggregated values (like total revenue or order count) into reusable dimensions you can filter on or group by. They use the [shared e-commerce data model](/as-code/aql/in-action).

## Q05: Customer segmentation

**Learn here:**

- How to use [`dimensionalize`](/reference/dimensionalize) to create dimensions with aggregations
- How to filter based on aggregated dimensions
- How to identify customers or merchants meeting specific criteria

This question creates a dimension that identifies "high-priority" customers based on their order history and then uses it for filtering.

We can create a boolean dimension that identifies VIP customers based on their lifetime value and order count:

```aml
dimension is_vip_customer {
  model: users
  label: 'Is VIP Customer'
  type: 'truefalse'
  definition: @aql
    (sum_revenue > 10000 and count(orders.id) >= 5)
    | dimensionalize(users.id)
  ;;
}
```

Now we can use this dimension in explores to analyze VIP versus non-VIP customers:

```aml
explore {
  dimensions {
    orders.status,
  }

  measures {
    order_count: count(orders.id),
    revenue: sum_revenue,
  }

  filters {
    users.is_vip_customer is true
  }
}
```

## Q06: Customer distribution analysis

**Learn here:**

- How to use [`dimensionalize`](/reference/dimensionalize) to create bucketed dimensions
- How to create distribution histograms
- How to analyze customer behavior patterns

This question creates a distribution of customers by their order count — essentially a histogram of customer engagement.

First, let's create a dimension that groups customers by their order frequency:

```aml
dimension customer_order_frequency {
  model: users
  label: 'Customer Order Frequency'
  type: 'text'
  definition: @aql
    case(
      count(orders.id) >= 10, '10+ orders',
      count(orders.id) >= 5, '5-9 orders',
      count(orders.id) >= 2, '2-4 orders',
      count(orders.id) = 1, '1 order',
      'No orders'
    )
    | dimensionalize(users.id)
  ;;
}
```

Now we can analyze the distribution:

```aml
explore {
  dimensions {
    customer_order_frequency: users.customer_order_frequency
  }

  measures {
    customer_count: count(users.id),
    total_revenue: sum_revenue,
    avg_revenue_per_customer: sum_revenue / count(users.id)
  }

  sorts {
    customer_order_frequency desc
  }
}
```

We can also create a more granular distribution using exact order counts:

```aml
dimension exact_order_count {
  model: users
  label: 'Exact Order Count'
  type: 'number'
  definition: @aql count(orders.id) | dimensionalize(users.id) ;;
}

// Use it to create a detailed histogram
explore {
  dimensions {
    users.exact_order_count
  }

  measures {
    customer_count: count(users.id),
  }

  filters {
    users.exact_order_count <= 20  // Focus on customers with 20 or fewer orders
  }
}
```

This creates a frequency distribution showing the exact customer count for each order frequency, helping identify engagement patterns.

## Next

Continue to [Level of Detail & Nested Aggregation](/as-code/aql/in-action/level-of-detail-and-nesting) (Q07–Q08) to learn `of_all()` for percent-of-total and the `group() + select()` pattern for multi-level aggregation.
