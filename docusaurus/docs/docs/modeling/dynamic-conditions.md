---
title: "Dynamic Conditions in Visualization Block"
description: "Learn how to create dynamic filter conditions at the explore level using parameter fields"
sidebar_label: "In Visualization Block"
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Parameter Fields](/docs/modeling/param-fields)
- [AQL Condition](/as-code/reference/aql-condition)
:::

## Introduction

With [AQL Conditions](/as-code/reference/aql-condition), you can filter data in the visualization's filter section using expressions like:

```aml
buyers.buyer_gender == 'female' and sellers.seller_gender == 'female'
```

Dynamic Conditions take this a step further by **parameterizing those values** so users can control them via dashboard filters:

```aml
buyers.buyer_gender == {user_input} and sellers.seller_gender == {user_input}
```

This allows you to build interactive dashboards where filters apply to all metrics in the explore, without hardcoding values.

:::info When to use this vs. Dynamic Metric Condition
- **Dynamic Explore Conditions** (this page): Filters applied in the visualization's filter/condition section - affects all metrics in the explore
- **[Dynamic Metric Condition](/docs/dashboards/dynamic-controls/dynamic-metric-condition)**: Filters applied inside individual metric definitions using `where()` - affects only that specific metric
:::

## Use Case: Filter Multiple Models with the Same Condition

A common scenario is filtering data from multiple models using a single user-controlled parameter. For example, filtering both buyers and sellers by the same gender value.

<figure class='video-container'>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/vpqR5m7rh-Y?si=LYLzvueqg4jj3-dE&autoplay=1&mute=1&loop=1&playlist=vpqR5m7rh-Y" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

**Pre-requisite:** This example assumes you have an `ecom_transactions` dataset with the following structure:

```aml title="ecom_transactions.dataset.aml"
Dataset ecom_transactions {
  ...

  models: [
    buyers,
    sellers,
    transactions_buyers_sellers
  ]

  relationships: [
    relationship(transactions_buyers_sellers.buyer_id > buyers.buyer_id, true),
    relationship(transactions_buyers_sellers.seller_id > sellers.seller_id, true)
  ]
}
```

Both `buyers` and `sellers` models have a `gender` dimension (e.g., `buyer_gender` and `seller_gender`).

### Step 1: Create a Parameter Model

```aml title="param_model.model.aml"
Model param_model {
  type: 'query'
  label: 'Param Model'
  data_source_name: 'your_datasource'

  query: @sql select 1 ;;

  //highlight-start
  param gender_param {
    label: 'Gender'
    type: 'text'
  }
  //highlight-end
}
```

### Step 2: Add the Parameter Model to Your Dataset

```aml title="ecom_transactions.dataset.aml"
Dataset ecom_transactions {
  ...

  //highlight-next-line
  models: [buyers, sellers, transactions_buyers_sellers, param_model]

  relationships: [
    relationship(transactions_buyers_sellers.buyer_id > buyers.buyer_id, true),
    relationship(transactions_buyers_sellers.seller_id > sellers.seller_id, true)
  ]
}
```

### Step 3: Use Parameter in AQL Condition

In your visualization, add an [AQL Condition](/as-code/reference/aql-condition) that references the parameter. This filter applies to the entire explore, affecting all dimensions and metrics.

<img alt="UI showing where to add an AQL Condition in the visualization section" src="https://cdn.holistics.io/product/modeling-aql-condition-location-20241211-486.png" />

```aml
// AQL Condition in the visualization's filter section
buyers.buyer_gender == (param_model.gender_param | first())
and
sellers.seller_gender == (param_model.gender_param | first())
```

This single condition filters both the buyers and sellers models using the same parameter value.

### Step 4: Set Up Dashboard Filter

1. Create a field filter linked to `param_model.gender_param`
2. Set its source to any gender field (from Buyers or Sellers model)
3. Configure the filter as single-select (since we use `first()`)

<VideoPlayer src="https://cdn.holistics.io/product/modeling-filter-exp-param-20241211-481.mp4" />

## Handling Single vs. Multiple Values

When using parameters in AQL Conditions:

**For single-value filters**, use `first()` to extract the first value:
```aml
buyers.buyer_gender == (param_model.gender_param | first())
```

**For multi-value filters**, use the `in` operator:
```aml
buyers.buyer_gender in [param_model.gender_param]
```

## See Also

- [Dynamic Metric Condition](/docs/dashboards/dynamic-controls/dynamic-metric-condition) - For filtering inside metric definitions
- [Dynamic Query Model](/docs/query-parameters) - For filtering at the SQL level
- [AQL Condition Reference](/as-code/reference/aql-condition)
- [Parameter Fields](/docs/modeling/param-fields)
