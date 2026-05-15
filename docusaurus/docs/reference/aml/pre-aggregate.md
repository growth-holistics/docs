---
title: "AML PreAggregate"
sidebar_label: "AML PreAggregate"
description: "Reference for the PreAggregate object -- maps model fields to pre-aggregated tables for Aggregate Awareness."
---

`PreAggregate` maps your model's fields to columns in a pre-aggregated table, enabling Holistics to automatically use that table for matching queries instead of scanning the raw data.

`PreAggregate` objects live inside the `pre_aggregates` block of a `Dataset`. They can also be declared standalone (outside the dataset) for reuse with [AML Extend](/reference/aml/extend).

For a conceptual introduction, see [Aggregate Awareness](/docs/aggregate-awareness).

## Syntax

```aml
Dataset ecommerce {
  // ...

  pre_aggregates: {
    <name>: PreAggregate {
      dimension <dim_name> {
        for: r(model.field)
        time_granularity: 'day' // optional, for date/datetime fields
      }
      measure <measure_name> {
        for: r(model.field)
        aggregation_type: 'count'
      }
      persistence: FullPersistence { schema: 'persisted' } // or ExternalPersistence
    }
  }
}
```

## Dimension mapping

Each `dimension` block maps a model field to a column in the pre-aggregated table. The dimension name must match the column name in the pre-aggregated table.

Parameter | Requirement | Description
--- | --- | ---
`for` | required | Reference to the source model field using `r(model.field)` syntax.
`time_granularity` | optional | For date/datetime fields, the granularity this pre-aggregate was built at. Holistics uses this table for queries at that granularity or coarser. Accepted values: `'year'`, `'quarter'`, `'month'`, `'week'`, `'day'`, `'hour'`, `'minute'`.

## Measure mapping

Each `measure` block maps an aggregation to a column in the pre-aggregated table. The measure name must match the column name in the pre-aggregated table.

Parameter | Requirement | Description
--- | --- | ---
`for` | required | Reference to the source model field using `r(model.field)` syntax.
`aggregation_type` | required | The aggregation function used when building the pre-aggregated table. Accepted values: `'count'`, `'count_distinct'`, `'sum'`, `'avg'`, `'max'`, `'min'`.

## Persistence

The `persistence` parameter tells Holistics where the pre-aggregated table lives.

### ExternalPersistence

Use this when the table already exists in your warehouse (built by dbt, Airflow, or any external process).

```aml
persistence: ExternalPersistence {
  table_name: 'your_schema.your_aggregated_table'
}
```

Parameter | Description
--- | ---
`table_name` | Fully qualified table name in your data warehouse.

:::important
Dimension and measure names in your `PreAggregate` config must exactly match the column names in your external table.
:::

### FullPersistence and IncrementalPersistence

Use these to let Holistics create and refresh the table automatically. They accept the same parameters as [model persistence](/reference/aml/persistence).

```aml
persistence: FullPersistence {
  schema: 'persisted'
}

// or for incremental refresh:
persistence: IncrementalPersistence {
  schema: 'persisted'
  incremental_column: 'created_at'
}
```

See [Pre-aggregate Persistence](/docs/aggregate-awareness/persistence) for setup instructions and scheduling.

## Example

```aml
Dataset ecommerce {
  models: [transactions]

  pre_aggregates: {
    agg_transactions_daily: PreAggregate {
      dimension created_at {
        for: r(transactions.created_at)
        time_granularity: 'day'
      }
      dimension status {
        for: r(transactions.status)
      }
      dimension country {
        for: r(transactions.country)
      }
      measure count_transactions {
        for: r(transactions.id)
        aggregation_type: 'count'
      }
      measure total_revenue {
        for: r(transactions.revenue)
        aggregation_type: 'sum'
      }
      persistence: FullPersistence {
        schema: 'persisted'
      }
    }
  }
}
```

## Standalone declaration with Extend

`PreAggregate` can be declared outside of a `Dataset` as a named object, then extended to create variants. This avoids repeating shared measures and persistence across multiple granularities.

```aml
PreAggregate agg_base {
  measure count_transactions {
    for: r(transactions.id)
    aggregation_type: 'count'
  }
  persistence: IncrementalPersistence {
    schema: 'persisted'
    incremental_column: 'created_at'
  }
}

Dataset ecommerce {
  pre_aggregates: {
    agg_daily: agg_base.extend({
      dimension created_at { for: r(transactions.created_at), time_granularity: 'day' }
    }),
    agg_monthly: agg_base.extend({
      dimension created_at { for: r(transactions.created_at), time_granularity: 'month' }
    })
  }
}
```

See [Build multiple pre-aggregates](/as-code/aml/use-cases/build-multiple-pre-aggregates) for a full walkthrough.

## See also

- [Aggregate Awareness](/docs/aggregate-awareness) -- concept guide and how the query rewriting works
- [Quick Start](/docs/aggregate-awareness/quick-start) -- step-by-step setup guide
- [Pre-aggregate Persistence](/docs/aggregate-awareness/persistence) -- built-in vs external persistence
- [AML Persistence](/reference/aml/persistence) -- `FullPersistence` and `IncrementalPersistence` parameter reference
- [AML Dataset](/reference/aml/dataset) -- the `pre_aggregates` block lives here
- [Build multiple pre-aggregates](/as-code/aml/use-cases/build-multiple-pre-aggregates) -- using Extend to reduce repetition
