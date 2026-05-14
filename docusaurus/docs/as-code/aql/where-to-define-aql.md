---
title: 'Where to define AQL expressions'
description: 'Decide whether an AQL metric or dimension belongs at the model level, dataset level, or in an ad-hoc exploration.'
---

You can write AQL in three places: inside a model, inside a dataset, or ad-hoc during a dataset exploration. Each has a different blast radius — pick based on who needs the expression and how reusable it should be.

:::tip
Don't see where to define AQL expressions? If you signed up before April 19, 2024, you may need to [enable AQL for your datasets](/as-code/aql/enabling-aql).
:::

## Where AQL metrics go

| Metric type | Example | Best defined at | Why |
| --- | --- | --- | --- |
| **Cross-model KPIs** | Revenue per user | [Dataset level](#inside-dataset-definition) | Requires joining orders and users |
| **Simple aggregations** | Total orders | [Model level (measure)](#inside-model-definition) | Single-table calculation |
| **One-off analysis** | Q4 sales spike | [Dataset exploration](#ad-hoc-via-dataset-exploration) | Temporary, not worth saving |

## Where AQL dimensions go

| Dimension type | Example | Best defined at | Why |
| --- | --- | --- | --- |
| **Simple transformations** | Age group | [Model level](#inside-model-definition) | Direct field calculation |
| **Cross-model logic** | Customer segment | [Dataset level](#inside-dataset-definition) | Based on purchase history |
| **Quick groupings** | Test categories | [Dataset exploration](#ad-hoc-via-dataset-exploration) | Experimental |

## Inside dataset definition

AQL expressions defined inside a Dataset are visible to all end-users with access to that dataset. Use this when the expression spans multiple models.

```aml
Dataset ecommerce_aql {
  __engine__: 'aql'
  models: [ ]
  relationships: [ ]

  dimension aql_dimension {
    model: model_of_dimension
    type: 'text'
    definition: @aql
      // AQL definition here
    ;;
  }

  metric aql_metrics {
    type: 'number'
    definition: @aql
      // AQL definition here
    ;;
  }
}
```

<img alt="AQL Metrics in Dataset" title="" src="https://cdn.holistics.io/docs/v4/amql/aql_metrics_dataset.png" width="1876" height="1153" />

## Inside model definition

When the expression only touches one model, define it on that model as a `dimension` or `measure`. It travels with the model wherever it's reused.

```aml
Model model_name {
  data_source_name: 'your datasource name'

  dimension dim_name {
    type: 'text'
    definition: @aql
      // AQL expression here
    ;;
  }

  measure measure_name {
    type: 'number'
    definition: @aql
      // AQL expression here
    ;;
  }
}
```

## Ad-hoc via dataset exploration

For one-off calculations, write AQL directly in a dataset exploration. The expression only persists if the exploration is saved as a report.

Useful for quick analysis or when users without modeling-layer access need to compute something on the fly.

<VideoPlayer src="https://cdn.holistics.io/docs/v4/amql/demo_aql_adhoc_metrics.mp4" />

## See also

- [Defining a metric](/as-code/aql/learn/defining-a-metric) — the conceptual intro
- [`metric` and `dimension` field reference](/as-code/aml/field) — full parameter list
