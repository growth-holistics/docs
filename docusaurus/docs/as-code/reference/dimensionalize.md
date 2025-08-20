---
title: 'dimensionalize (previously exact_grains)'
description: 'AQL Syntax: always evaluate an expression using certain grains; Dimensionalized Measure'
slug: '/as-code/reference/dimensionalize'
---

:::info
We have renamed `exact_grains` to `dimensionalize` to align with how the function is used in practice. 
While we will continue to support `exact_grains` for backward compatibility, please use `dimensionalize` to ensure that your code is readable.
:::

## Definition
Evaluate an expression using a specific Level of Detail (LoD) context, regardless of the outer context. You can use `dimensionalize` for use cases like [dimensionalized measure](/as-code/amql/level-of-detail#use-case-3-involving-a-fixed-lod---dimensionalize) and [cohort analysis](/as-code/guides/aql-cohort-retention).

:::caution
This is only allowed in the definition of a Dimension, and not elsewhere.
:::


**Syntax**

```aml
dimensionalize(measure, dimension, ...)
```

```aml title="Examples"
dimension order_value {
  description: "Total order value of this user"
  definition: @aql dimensionalize(sum(order_items.order_value), users.id) ;;
}

// with pipe
dimension order_value {
  description: "Total order value of this user"
  definition: @aql sum(order_items.order_value) | dimensionalize(users.id) ;;
}
```


**Input**

- `measure`: A measure that you want to evaluate against a specific LoD context.
- `dimension` (**repeatable**): A dimension that you want to use as the LoD context.

**Output**

A new dimension 

---
## Sample Usages
The following example creates a dimension `customer_lifetime_value`, by dimensonalizing the measure total sales 
```aml
dimension customer_lifetime_value {
  ...
  definition: @aql sum(orders.amount) | dimensionalize(users.id) ;;
} 
```
Total orders *amount* of this *user* equal to *customer lifetime value* field

<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/exact-grains-1.png" width="648" height="457" />
</div>


We can also reuse this dimension just like other dimension to derive further analytics insight. Let's define `average_customer_lifetime_value` metric 

```aml
metric average_customer_value {
  ...
  definition: @aql  average(users.customer_lifetime_value) ;;
}
```

Using the above metric to find Average Customer Lifetime Value per Continent
<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/exact-grains-2.png" width="548" height="179" />
</div>

## Static Filtering Limitation

### The Challenge

When using `dimensionalize()`, the resulting dimension is **static**. This means that dashboard filters and visualization conditions **will not affect** the metric calculation inside the `dimensionalize()` function.

For example, if you have:
```aml
dimension customer_lifetime_value {
  definition: @aql sum(orders.amount) | dimensionalize(users.id) ;;
}
```

Applying a date filter on your dashboard (e.g., "Last 30 days") will **not** filter the orders used to calculate the lifetime value. The dimension will always show the total lifetime value across all time periods.

### Why This Happens

Dimensions are evaluated **before** filters are applied in the query execution order. Since `dimensionalize()` creates a dimension, the metric inside it is calculated without considering any runtime filters from dashboards or explorations.

### Solution: Using Parameter Fields

To make dimensionalized measures responsive to filters, you need to use **parameter fields** to pass filter values directly into the dimension definition.

For a complete guide on implementing filterable dimensionalized measures, see [Filtering Dimensionalized Measures](/docs/modeling/filter-dimensionalized-measures).

The basic approach involves:
1. Creating [parameter fields](/docs/modeling/param-fields) to receive filter values
2. Using `where()` clause with parameters inside the dimensionalize function
3. Connecting dashboard filters to the parameter fields

Example with filtering:
```aml
dimension customer_lifetime_value {
  definition: @aql 
    sum(orders.amount) 
    | where(orders.created_at matches @(orders.date_param | first()))
    | dimensionalize(users.id) 
  ;;
}
```

