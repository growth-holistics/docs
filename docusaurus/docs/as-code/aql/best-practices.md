---
title: "AQL Best Practices"
description: "Guidance for writing performant, maintainable AQL: when to use PreAggregates, how to organize metric definitions, and pitfalls to avoid."
---

This page collects practical advice for writing AQL well. Unlike [AQL Validation Rules](/as-code/aql/validation-rules) — which lists constraints you must follow — these are recommendations that help you build a maintainable semantic layer over time.


## Performance

**Use PreAggregates for frequently accessed metrics**

PreAggregates significantly improve query performance by pre-computing and storing aggregated data. They're especially valuable for metrics that are accessed frequently or involve complex calculations across large datasets. For implementation details and best practices, see [Aggregate Awareness](/docs/aggregate-awareness/quick-start) and [Building Multiple PreAggregates](/as-code/aml/use-cases/build-multiple-pre-aggregates).


## Maintainability

**Document complex logic**

Add descriptions to explain business logic, especially for complex calculations.

```aml
// ✅ Good
metric customer_churn_rate {
  label: 'Customer Churn Rate'
  description: 'Percentage of customers who cancelled in the period'
  definition: @aql
    safe_divide(
      count(users.id) | where(users.status == 'churned') * 100,
      count(users.id) | where(users.created_at < first(users.period_param))
    )
  ;;
}
```

**Reuse metrics instead of duplicating logic**

Build complex metrics from simpler ones to maintain consistency and reduce errors.

```aml
// ✅ Good - reusing base metrics
metric revenue { 
  definition: @aql sum(order_items.amount) ;; 
}

metric revenue_last_month {
  definition: @aql revenue | relative_period(orders.created_at, interval(-1 month)) ;;
}

// ✅ Good - reusing base metrics
metric revenue_vs_last_month {
  definition: @aql revenue - revenue_last_month ;;
}

// ❌ Bad - duplicating logic  
metric revenue_vs_last_month {
  definition: @aql 
    sum(order_items.amount)
    - (sum(order_items.amount) | relative_period(orders.created_at, interval(-1 month)))
  ;;
}
```

## Data Quality

**Handle null values appropriately**

Use safe functions to prevent division by zero and handle nulls gracefully. Important difference: Unlike SQL, AQL returns null (not 0) when no data matches a filter. Use `coalesce` to provide default values when needed.

```aml
// ✅ Good - handles division by zero
metric average_order_value {
  definition: @aql safe_divide(revenue, order_count) ;;
}

// ✅ Good - handles null from filters
metric completed_orders {
  definition: @aql 
    coalesce(
      count(orders.id) | where(orders.status == 'completed'),
      0
    )
  ;;
}

// ❌ Bad - division by zero risk
metric average_order_value {
  definition: @aql revenue / order_count ;;
}

// ❌ Bad - returns null when no completed orders exist
metric completed_orders {
  definition: @aql count(orders.id) | where(orders.status == 'completed') ;;
}
```

## Common Pitfalls to Avoid

### Choosing the wrong source table for aggregation

In most cases, AQL can automatically infer the correct source table from your expression, so you don't need to specify it explicitly. However, when you DO specify a source table, make sure it matches what you're trying to aggregate.

```aml
// ✅ Good - let AQL infer the source table
metric order_count {
  definition: @aql count(orders.id) ;;
  // AQL knows to use 'orders' table
}

// ✅ Good - let AQL infer for calculations too
metric revenue {
  definition: @aql sum(order_items.quantity * order_items.price) ;;
  // AQL knows to use 'order_items' table
}

// ❌ Bad - explicitly choosing the wrong source table
metric order_count {
  definition: @aql count(order_items, orders.id) ;;
  // This counts order_items rows, not orders!
  // If an order has 5 items, it gets counted 5 times
}

// ✅ Good - explicit source table when mixing models
metric revenue {
  definition: @aql sum(order_items, order_items.quantity * products.price) ;;
  // Explicit source needed when fields come from different models
}
```

The rule of thumb: Let AQL infer the source table unless you're mixing fields from different models. When you do specify it explicitly, ensure it matches the grain of what you're measuring.

