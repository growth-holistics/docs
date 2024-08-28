---
title: 'dimensionalize (previously exact_grains)'
description: 'AQL Syntax: always evaluate an expression using certain grains; Dimensionalized Measure'
slug: '/as-code/reference/dimensionalize'
---

:::info
We have renamed `dimensionalize` to `dimensionalize` to align with how the function is used in practice. 
While we will continue to support `dimensionalize` for backward compatibility, please use `dimensionalize` to ensure that your code is readable.
:::

## Definition
Evaluate an expression using a specific Level of Detail (LoD) context, regardless of the outer context. You can use `dimensionalize` for use cases like [dimensionalized measure](/as-code/amql/level-of-detail#use-case-3-involving-a-fixed-lod---dimensionalize) and [cohort analysis](/as-code/guides/aql-cohort-analysis).

:::caution
This is only allowed in the definition of a Dimension, and not elsewhere.
:::


**Syntax**

```jsx
dimensionalize(measure, dimension, ...)
```

```jsx title="Examples"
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

**Returns**

A new dimension 

---
## Sample Usages
The following example creates a dimension `customer_lifetime_value`, by dimensonalizing the measure total sales 
```jsx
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

```jsx
metric average_customer_value {
  ...
  definition: @aql  average(users.customer_lifetime_value) ;;
}
```

Using the above metric to find Average Customer Lifetime Value per Continent
<div style={{textAlign: 'center'}}>
  <img src="https://cdn.holistics.io/docs/as-code/exact-grains-2.png" width="548" height="179" />
</div>

