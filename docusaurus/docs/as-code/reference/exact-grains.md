---
title: 'exact_grains'
description: 'AQL Syntax: always evaluate an expression using certain grains; Dimensionalized Measure'
slug: '/as-code/reference/exact-grains'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::
## Definition
Evaluate an expression using a specific Level of Detail (LoD) context, regardless of the outer context. You can use `exact_grains` for use cases like [dimensionalized measure](/as-code/amql/level-of-detail#use-case-3-involving-a-fixed-lod---exact_grains) and [cohort analysis](/as-code/guides/aql-cohort-analysis).

:::caution
This is only allowed in the definition of a Dimension, and not elsewhere.
:::


**Syntax**

```jsx
exact_grains(measure, dimension, ...)
```

```jsx title="Examples"
dimension order_value {
  description: "Total order value of this user"
  definition: @aql exact_grains(sum(order_items.order_value), users.id) ;;
}

// with pipe
dimension order_value {
  description: "Total order value of this user"
  definition: @aql sum(order_items.order_value) | exact_grains(users.id) ;;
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
  definition: @aql sum(orders.amount) | exact_grains(users.id) ;;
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

