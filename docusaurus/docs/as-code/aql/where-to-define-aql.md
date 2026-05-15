---
title: 'Where to define AQL expressions'
description: 'Decide whether an AQL metric or dimension belongs on a model, on a dataset, or in an ad-hoc exploration.'
---

You can write AQL in four places: on a model, on a dataset, as a standalone `Metric`, or ad-hoc inside a dataset exploration. The right home depends on **scope** (which models the expression touches) and **reusability** (who else needs it).

## Decision table

| Type | Example | Best home | Why |
| --- | --- | --- | --- |
| **Simple aggregation / single-model metric** | Total orders | [Model: `measure`](#on-a-model) | Calculation lives where the data does; reusable wherever the model is reused |
| **Single-model dimension transform** | Age group from `users.age` | [Model: `dimension`](#on-a-model) | Travels with the model |
| **Cross-model metric** | Revenue per user | [Dataset: `metric`](#on-a-dataset) | Needs the dataset's relationships to join |
| **Cross-model dimension** | Customer segment based on purchases | [Dataset: `dimension`](#on-a-dataset) | Same reason: needs the join graph |
| **Metric reused across multiple datasets** | GMV shared by Sales, Finance, and Marketing datasets | [Standalone `Metric`](#as-a-standalone-metric) | Defined once, attached to any dataset via `extend` |
| **One-off analysis** | Q4 sales spike investigation | [Ad-hoc in exploration](#ad-hoc-in-an-exploration) | Not worth persisting |

## How the four placements compare

| | Model `measure` / `dimension` | Dataset `metric` / `dimension` | Standalone `Metric` | Ad-hoc in exploration |
|---|---|---|---|---|
| **Scope** | One model | Multiple models in the dataset | Any dataset that includes it | Single exploration |
| **Reuses across datasets** | ✅ Wherever the model is used | ❌ Bound to one dataset | ✅ Attach to any dataset | ❌ Single exploration |
| **Visible to end users** | ✅ | ✅ | ✅ Once attached to a dataset | Only the exploration's viewers |
| **Persists** | ✅ In source-controlled AML | ✅ In source-controlled AML | ✅ In source-controlled AML | Only if saved as a report |
| **Who edits** | Data team (modeling layer) | Data team (modeling layer) | Data team (modeling layer) | Anyone with explore access |

## On a model

When the calculation only touches one model, put it on the model (as a `measure` for aggregation, or `dimension` for per-row transform). It then travels with the model wherever it's reused.

```aml
Model orders {
  data_source_name: 'main'

  dimension id { type: 'number', primary_key: true }
  dimension amount { type: 'number' }
  dimension status { type: 'text' }
  dimension created_at { type: 'datetime' }

  // Aggregation → measure
  measure total_revenue {
    type: 'number'
    definition: @aql sum(orders.amount) ;;
  }

  // Per-row transform → dimension
  dimension is_completed {
    type: 'truefalse'
    definition: @aql orders.status == 'completed' ;;
  }
}
```

## On a dataset

When the expression spans multiple models, define it at the dataset level. The dataset is where the relationships live, so it's the only place AQL can resolve cross-model joins.

```aml
Dataset ecommerce {
  models: [orders, order_items, products, users]
  relationships: [
    relationship(order_items.order_id  > orders.id, true),
    relationship(order_items.product_id > products.id, true),
    relationship(orders.user_id        > users.id, true),
  ]

  metric revenue_per_user {
    type: 'number'
    definition: @aql
      safe_divide(
        order_items | sum(order_items.quantity * products.price),
        count_distinct(users.id)
      )
    ;;
  }

  dimension customer_segment {
    model: users
    type: 'text'
    definition: @aql
      case(
        when: (sum(orders.amount) | dimensionalize(users.id)) > 10000, then: 'VIP',
        when: (sum(orders.amount) | dimensionalize(users.id)) > 1000,  then: 'Regular',
        else: 'New'
      )
    ;;
  }
}
```

<img alt="AQL metric defined inside a dataset" src="https://cdn.holistics.io/docs/v4/amql/aql_metrics_dataset.png" width="1876" height="1153" />

## As a standalone Metric

When the same metric is needed across multiple datasets, declare it as a top-level `Metric` object. The definition lives independently of any dataset, and each dataset attaches it via `extend`. Change the definition once, and every dataset that references it picks up the update.

```aml title="metrics.aml"
Metric gmv {
  label: "GMV (Gross Merchandise Value)"
  type: "number"
  definition: @aql order_items | sum(order_items.quantity * products.price) ;;
  format: "[\$\$]#,###0"
}

Metric total_orders {
  label: "Total Orders"
  type: "number"
  definition: @aql count(orders.id) ;;
}
```

Then attach the standalone metrics to any dataset that needs them:

```aml title="sales.dataset.aml"
Dataset sales_with_metrics = sales.extend({
  metric gmv: gmv
  metric total_orders: total_orders
})
```

The same `gmv` definition can be attached to a `finance` dataset, a `marketing` dataset, and so on. It's a single source of truth for the calculation. For organizing groups of related metrics (e.g. a thematic `PartialDataset` of finance metrics), see [Implement Reusable Metric Store](/as-code/guides/extend-metric-store).

## Ad-hoc in an exploration

For a one-off question, write the AQL directly in a dataset exploration. The expression persists only if you save the exploration as a report. Good for quick analysis or for users who don't have modeling-layer access.

<VideoPlayer src="https://cdn.holistics.io/docs/v4/amql/demo_aql_adhoc_metrics.mp4" />

:::tip
If you don't see the option to define AQL expressions and your account signed up before April 19, 2024, you may need to [enable AQL for your datasets](/as-code/aql/enabling-aql).
:::

## See also

- [Defining a Metric](/as-code/aql/learn/defining-a-metric): conceptual intro
- [Implement Reusable Metric Store](/as-code/guides/extend-metric-store): patterns for organizing standalone metrics
- [AML `Metric` object reference](/reference/aml/metric): full parameter list for standalone metrics
- [`metric` and `dimension` field reference](/reference/aml/field): full parameter list for in-model fields
- [AQL Best Practices](/as-code/aql/best-practices): guidance on metric and model design
