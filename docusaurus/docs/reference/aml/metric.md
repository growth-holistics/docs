---
title: "AML Metric"
sidebar_label: "AML Metric"
description: "Reference for the top-level AML Metric object, used to define standalone metrics that can be attached to multiple datasets."
---

A `Metric` is a top-level AML object that defines a reusable, aggregated business measure independently of any dataset. Once defined, the same metric can be attached to multiple datasets via [`extend`](/reference/aml/extend), giving you a single source of truth for the calculation.

For an in-model equivalent (a measure defined inside a `Model`), see [Measure](/reference/aml/field#measure). For organizing groups of metrics, see [Implement Reusable Metric Store](/as-code/guides/extend-metric-store).

## Parameter definition

Parameter name      | Required | Description
--------------      | -------- | ------------
label               | Yes      | How the metric appears in the Ready-to-explore Dataset.
type                | Yes      | Data type of the metric's result. Possible values: `'text'`, `'number'`, `'date'`, `'datetime'`, `'truefalse'`, `'json'`, `'unknown'`. Typically `'number'`.
definition          | Yes      | The metric expression, written in [AQL](/as-code/aql/). Must produce an aggregated value. **AQL only** — unlike a measure, a standalone `Metric` cannot use `@sql`.
description         | No       | Describes the semantic of the metric. Surfaced in tooltips in the exploration UI.
format              | No       | Display format for the metric's value. See [Number Format](/reference/aml/number-format) and [Date Format](/reference/aml/date-format).
hidden              | No       | Default `false`. Hides the metric from the Exploration interface when attached. Not a security feature ([reason](/reference/aml/field#should-i-use-the-hidden-property-in-dimensionmeasure-for-data-restriction-purposes)).

## Definition

A `Metric`'s `definition` is written in AQL (`@aql ... ;;`). Like a measure, it must produce an aggregated value (use `sum()`, `count()`, `avg()`, etc., or reference another metric that does). For the full list of aggregators, see [Aggregation Functions](/reference/aql/aggregator-functions).

Standalone metrics reference models and dimensions directly by name; they are not scoped to a single model.

```aml
Metric gmv {
  label: "GMV (Gross Merchandise Value)"
  type: "number"
  description: "Total value of all orders before discount"
  definition: @aql ecommerce_order_items | sum(ecommerce_order_items.quantity * ecommerce_products.price) ;;
  format: "[\$\$]#,###0"
}
```

A metric can reference another metric in its definition, letting you build derived metrics:

```aml
Metric total_orders {
  label: "Total Orders"
  type: "number"
  definition: @aql count(ecommerce_orders.id) ;;
}

Metric aov {
  label: "AOV (Average Order Value)"
  type: "number"
  definition: @aql gmv / total_orders ;;
  format: "[\$\$]#,###0"
}
```

## Attaching to a dataset

A standalone `Metric` becomes usable in exploration only after it's attached to a dataset via [`extend`](/reference/aml/extend):

```aml title="sales.dataset.aml"
Dataset sales_with_metrics = sales.extend({
  metric gmv: gmv
  metric total_orders: total_orders
})
```

The same metric can be attached to any number of datasets. Change the `Metric` definition once, and every dataset that references it picks up the update.

## Example

```aml title="metrics.aml"
Metric total_orders {
  label: "Total Orders"
  type: "number"
  description: "Total number of orders placed"
  definition: @aql count(ecommerce_orders.id) ;;
}

Metric gmv {
  label: "GMV (Gross Merchandise Value)"
  type: "number"
  description: "Total value of all orders before discount"
  definition: @aql ecommerce_order_items | sum(ecommerce_order_items.quantity * ecommerce_products.price) ;;
  format: "[\$\$]#,###0"
}

Metric aov {
  label: "AOV (Average Order Value)"
  type: "number"
  definition: @aql gmv / total_orders ;;
  format: "[\$\$]#,###0"
}
```

```aml title="company.dataset.aml"
Dataset company_with_metrics = company.extend({
  metric total_orders: total_orders
  metric gmv: gmv
  metric aov: aov
})
```

## See also

- [Where to define AQL](/as-code/aql/where-to-define-aql): all the places a metric can live (in a model, in a dataset, standalone, or ad-hoc)
- [Implement Reusable Metric Store](/as-code/guides/extend-metric-store): patterns for organizing standalone metrics, including `PartialDataset` groupings and parameterization with `Func`
- [AML Extend](/reference/aml/extend): the mechanism for attaching standalone metrics to datasets
- [Measure (`field` reference)](/reference/aml/field#measure): the in-model equivalent
