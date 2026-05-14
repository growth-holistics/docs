---
title: "Window Functions & Period Comparison"
description: "Use rank() and ntile() for performance tiers and relative_period() for time-based comparisons — Q09 and Q10 from the AQL in Action walkthrough."
sidebar_label: "Windows & Time"
slug: /as-code/aql/in-action/windows-and-time
---

These queries cover ranking with [`rank()`](/reference/rank) and [`ntile()`](/reference/ntile), and time-shifted comparisons with [`relative_period()`](/reference/relative_period). They use the [shared e-commerce data model](/as-code/aql/in-action).

## Q09: Product performance rankings

**Learn here:**

- How to use [`rank()`](/reference/rank) to identify top performers
- How to use [`ntile()`](/reference/ntile) to create performance quartiles
- How rankings work with [`dimensionalize`](/reference/dimensionalize) for reusable dimensions

This question uses ranking functions to identify top-performing products and create performance tiers.

When creating ranking dimensions based on metrics, we use `dimensionalize` to ensure the calculation happens at the right level of detail:

```aml
// In ecommerce.dataset.aml
dimension product_rank_by_revenue {
  model: products
  label: 'Product Rank by Revenue'
  type: 'number'
  definition: @aql
    rank(order: sum_revenue | desc())
    | dimensionalize(products.id)
  ;;
}

dimension product_rank_in_category {
  model: products
  label: 'Product Rank in Category'
  type: 'number'
  definition: @aql
    rank(
      order: sum_revenue | desc(),
      partition: categories.name
    )
    | dimensionalize(products.id)
  ;;
}
```

:::tip Knowledge Checkpoint
[`dimensionalize()`](/reference/dimensionalize) is crucial when using aggregated metrics in dimensions. It ensures the calculation is performed at the specified grain (`products.id`) before being used as a dimension.
:::

Creating performance quartiles helps segment products into tiers:

```aml
dimension product_performance_tier {
  model: products
  label: 'Product Performance Tier'
  type: 'text'
  definition: @aql
    case(
      when: ntile(4, order: sum_revenue | desc()) = 1, then: 'Top 25%',
      when: ntile(4, order: sum_revenue | desc()) = 2, then: '50-75%',
      when: ntile(4, order: sum_revenue | desc()) = 3, then: '25-50%',
      else: 'Bottom 25%'
    )
    | dimensionalize(products.id)
  ;;
}
```

These ranking dimensions enable powerful analyses:

```aml
// Find top 5 products in each category
explore {
  dimensions {
    categories.name,
    products.name
  }

  measures {
    revenue: sum_revenue
  }

  filters {
    products.product_rank_in_category <= 5
  }

  sorts {
    categories.name asc,
    products.product_rank_in_category asc
  }
}

// Analyze performance distribution
explore {
  dimensions {
    products.product_performance_tier
  }

  measures {
    product_count: count(products.id),
    total_revenue: sum_revenue,
    avg_revenue_per_product: sum_revenue / count(products.id)
  }
}
```

Rankings can also be calculated ad hoc in explores without pre-defining dimensions:

```aml
// Dynamic ranking within current context
explore {
  dimensions {
    merchants.merchant_name,
    products.name
  }

  measures {
    revenue: sum_revenue,
    rank_within_merchant: rank(order: sum_revenue | desc())
  }
}
```

## Q10: Year-over-year revenue comparison

**Learn here:**

- How to use [`relative_period()`](/reference/relative_period) for time-based comparisons
- How to create reusable period comparison metrics
- How to calculate percent changes over time

Period comparisons are essential for understanding business trends. The key is creating metrics that are relative rather than fixed to specific time periods, making them highly reusable.

Let's create year-over-year comparison metrics:

```aml
// In ecommerce.dataset.aml
metric revenue_previous_year {
  label: 'Revenue Previous Year'
  type: 'number'
  definition: @aql
    sum_revenue
    | relative_period(orders.created_at, interval(-1 year))
  ;;
}

metric revenue_yoy_change {
  label: 'Revenue YoY Change ($)'
  type: 'number'
  definition: @aql sum_revenue - revenue_previous_year ;;
}

metric revenue_yoy_percent_change {
  label: 'Revenue YoY % Change'
  type: 'number'
  definition: @aql
    safe_divide(
      (sum_revenue - revenue_previous_year) * 100.0,
      revenue_previous_year
    )
  ;;
}
```

:::tip Knowledge Checkpoint
[`relative_period()`](/reference/relative_period) shifts the time context relatively. If you're looking at March 2024, it will compare to March 2023. This makes the metric work at any time granularity — yearly, quarterly, monthly, or even daily.
:::

These metrics automatically adapt to your exploration context:

```aml
// Monthly year-over-year comparison
explore {
  dimensions {
    orders.created_at | month()
  }

  measures {
    current_revenue: sum_revenue,
    previous_year_revenue: revenue_previous_year,
    yoy_percent_change: revenue_yoy_percent_change
  }

  filters {
    orders.created_at matches @2024
  }
}

// Same metrics work for quarterly analysis
explore {
  dimensions {
    orders.created_at | quarter(),
    categories.name
  }

  measures {
    current_revenue: sum_revenue,
    yoy_growth: revenue_yoy_percent_change
  }
}
```

You can create more sophisticated comparisons:

```aml
// Compare to different periods
metric revenue_previous_month {
  label: 'Revenue Previous Month'
  type: 'number'
  definition: @aql
    sum_revenue
    | relative_period(orders.created_at, interval(-1 month))
  ;;
}

metric revenue_2_years_ago {
  label: 'Revenue 2 Years Ago'
  type: 'number'
  definition: @aql
    sum_revenue
    | relative_period(orders.created_at, interval(-2 years))
  ;;
}

// Compound growth rate
metric revenue_2y_cagr {
  label: '2-Year CAGR'
  type: 'number'
  definition: @aql
    (pow(sum_revenue / revenue_2_years_ago, 0.5) - 1) * 100
  ;;
}
```

These comparison metrics work with other dimensions:

```aml
// YoY comparison by merchant
explore {
  dimensions {
    merchants.merchant_name,
    orders.created_at | year()
  }

  measures {
    revenue: sum_revenue,
    yoy_growth: revenue_yoy_percent_change
  }

  filters {
    orders.created_at >= @2023
  }

  sorts {
    merchants.merchant_name asc,
    orders.created_at | year() desc
  }
}
```

The same metric definitions work whether you're analyzing daily, monthly, or yearly trends, and across any dimension combination.
