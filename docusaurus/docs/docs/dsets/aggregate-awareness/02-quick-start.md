---
title: "Quick Start"
description: "Set up Aggregate Awareness in Holistics"
slug: /docs/aggregate-awareness/quick-start
image: "https://cdn.holistics.io/product/performance-aggregate-awareness-thumbnail-20240823-200.png"
---

To set up Aggregate Awareness in Holistics, you can follow these two steps

- Defining pre-aggregate in the dataset
- Assigning the pre-aggregated tables by either:
    - Creating aggregated tables using Holistics Persistence, OR
    - Bringing in external pre-aggregated tables created in advance using data tools like dbt, Airflow, etc.

### Define the pre-aggregate

In the dataset file, add the `pre_aggregates` config to map model dimensions and measures to the respective pre-aggregated table fields.

```jsx
Dataset ecommerce {
  //... other dataset settings

  models: [transactions]

  // Add pre-aggregate
  pre_aggregates: {
    agg_transactions: PreAggregate {
      // This dimension is in the pre-aggregated table `agg_transactions`
      dimension created_at_day {
        // This reference is in the `transactions` model
        for: ref('transactions', 'created_at'),
        time_granularity: "day"
      }
      dimension status {
        for: ref('transactions', 'status')
      }
      dimension country {
        for: ref('transactions', 'country')
      }
      dimension city {
        for: ref('transactions', 'city')
      }
      measure count_transactions {
        for: ref('transactions', 'count_transactions')
        aggregation_type: 'count'
      }
      persistence: FullPersistence {
        schema: 'persisted'
      }
    },
  }
}
```

### Persisting the aggregated tables

The above setup assumes there are no physical tables created inside the data warehouse. In order for queries to use the aggregated table, an actual pre-aggregated table must be created.

Holistics supports the creation of this table through Holistics Persistence:

- You specify a writeable schema in the data warehouse.
- Holistics handles persisting and refreshing of tables behind the scenes.

```jsx
  pre_aggregates: {
    transactions_agg: PreAggregate {
      //... other pre-aggregate config
      
      // PERSISTENCE CONFIG
      persistence: FullPersistence {
        schema: 'persisted'
      }
    }
  }
```

:::info **NOTES**

Make sure that:

- The schema (e.g. `persisted`) exists in the data warehouse.
- Holistics connection has proper [permission to create a table and write data to this schema](/docs/connect/create-db-user#read-only-or-write-permission).
:::

### Creating table manually

To manually trigger the table creation (persistence process), go to Dataset’s Pre-aggregate section in the List tab to invoke the Run button and wait for it to finish.

<video src="https://cdn.holistics.io/performance/aggregate-awareness-persist-the-pre-aggregated-table-vnizveawytkruman.mp4" width="1920" height="1080" controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/performance/aggregate-awareness-persist-the-pre-aggregated-table-vnizveawytkruman.mp4">download it</a>
  and watch it with your favorite video player!
</video>

### Setting up scheduled refreshes

When the original tables change, the pre-aggregate could become outdated. Instead of just using UI to manually trigger the persistence, you can use a schedule trigger to define the pre-aggregate cadence.

In Holistics, you can create a `pre-aggregate-schedule.aml`  file **to run the scheduling**:

```jsx
// IMPORTANT: Putting this file in the root folder to run properly

const schedules = [
  Schedule {
    dataset: "ecommerce",
    // Leave the array empty to schedule all pre-aggregate in the ecommerce dataset
    pre_aggs: ['agg_transactions'],
    // Config your cron expression, e.g., Run at 20:15 every day
    cron: '15 20 * * *',
  },
]
```

### Trigger via API (coming soon)

Alternatively, you can also trigger to create and refresh pre-aggregated tables using API (coming soon).

### Working with externally-built tables

If you have a pipeline that builds the aggregated tables outside of Holistics (with tools like Airflow, dbt, etc.), you only need to map the table name to the pre-aggregate definition.

Use `ExternalPersistence` to let Holistics know you’re using an external table.

```jsx
Dataset ecommerce {
  // ... other settings
  pre_aggregates: {
    agg_transactions: PreAggregate {
      //... other settings
      dimension created_at_day
      measure count_transactions

      // Map external pre-aggregated table with this option
      persistence: ExternalPersistence {
        table_name: 'persisted.agg_transactions'
      }
    },
  }
}
```

## Tip: Leveraging AML Reusability

It is a common need to create different PreAggregates for different _time granularities_ so that you can configure more _efficient_ persistence pipelines.  

To conveniently generate multiple PreAggregates for different time granularities, you can leverage AML Reusability.  

[Build multiple PreAggregates using AML Extend](/as-code/aml/use-cases/build-multiple-pre-aggregates) is a great example for you to get started!