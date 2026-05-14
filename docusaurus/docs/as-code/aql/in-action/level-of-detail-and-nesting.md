---
title: "Level of Detail & Nested Aggregation"
description: "Use of_all() for percent-of-total and group() + select() for nested aggregations — Q07 and Q08 from the AQL in Action walkthrough."
sidebar_label: "Level of Detail & Nesting"
slug: /as-code/aql/in-action/level-of-detail-and-nesting
---

These queries show two of AQL's most powerful capabilities: Level of Detail (LoD) calculations with [`of_all()`](/reference/of_all), and nested aggregation with [`group()`](/reference/group) + [`select()`](/reference/select). They use the [shared e-commerce data model](/as-code/aql/in-action).

## Q07: Level of detail — product performance analysis

**Learn here:**

- How to use [`of_all()`](/reference/of_all) for Level of Detail calculations
- How to calculate percent of total across different dimensions
- How to create metrics that ignore certain grouping dimensions

This question calculates each product's contribution to total sales, regardless of other dimensions in the analysis.

Level of Detail (LoD) calculations let you specify exactly which dimensions a metric should be grouped by, regardless of the dimensions present in your explore. The [`of_all()`](/reference/of_all) function tells AQL to ignore certain dimensions when calculating a metric.

Say we want to see each product's share of total revenue, broken down by merchant and time period. Without LoD, the "total" would be calculated within each merchant-period combination. With LoD, we can calculate the true global total.

```aml
// In ecommerce.dataset.aml
metric product_percent_of_total {
  label: 'Product % of Total'
  type: 'number'
  definition: @aql safe_divide(sum_revenue * 100.0, sum_revenue | of_all(products)) ;;
}
```

:::tip Knowledge Checkpoint
`of_all(products)` tells AQL to calculate the total revenue across all products, ignoring dimensions in `products`. This creates a Level of Detail calculation where the total remains constant regardless of other dimensions in your analysis.
:::

Now we can use this metric in explores that show product performance across different cuts:

```aml
explore {
  dimensions {
    products.name
  }

  measures {
    product_revenue,
    product_percent_of_total,
  }
}
```

## Q08: Nested aggregation — customer engagement trends

**Learn here:**

- How to use nested aggregations with [`group()`](/reference/group) and [`select()`](/reference/select)
- How to create metrics that aggregate other aggregations
- How to analyze trends in aggregated customer behavior

This question calculates the average monthly customer acquisition rate by year — a classic nested aggregation scenario.

Nested aggregations let you perform calculations on already-aggregated data. For example:

1. First: Calculate monthly customer acquisition counts
2. Then: Average those monthly counts by year

This requires two levels of aggregation, which AQL handles with the [`group()`](/reference/group) and [`select()`](/reference/select) pattern.

Let's build it step by step. First, we need a basic customer acquisition metric:

```aml
// In ecommerce.dataset.aml
metric new_customers {
  label: 'New Customers'
  type: 'number'
  definition: @aql count(users.id) ;;
}
```

Now we can create a nested aggregation that first groups by month, then averages by year:

```aml
metric avg_monthly_acquisition {
  label: 'Average Monthly Acquisition'
  type: 'number'
  definition: @aql
    users
    | group(users.created_at | month())
    | select(new_customers)
    | average()
  ;;
}
```

Breakdown of the nested aggregation:

1. `users` — Start from the users model
2. `| group(users.created_at | month())` — Group the data by month
3. `| select(new_customers)` — Calculate `new_customers` for each month
4. `| average()` — Average those monthly values

Notice that the `avg_monthly_acquisition` metric contains no year-specific logic — it simply calculates the average of monthly values. This makes it highly reusable. When used in an explore with a year dimension, it shows the average monthly acquisition rate for each year:

```aml
explore {
  dimensions {
    users.created_at | year()
  }

  measures {
    avg_monthly_acquisition
  }
}
```

But we could just as easily use it with other dimensions like country or merchant:

```aml
explore {
  dimensions {
    countries.name
  }

  measures {
    avg_monthly_acquisition  // Same metric, now showing avg monthly acquisition by country
  }
}
```

## Next

Continue to [Window Functions & Period Comparison](/as-code/aql/in-action/windows-and-time) (Q09–Q10) to learn ranking dimensions and time-shifted comparisons.
