---
title: "Built-in Pre-aggregate Persistence"
description: "Let Holistics create and manage pre-aggregated tables for you"
pagination_label: "Built-in Pre-aggregate Persistence"
slug: /docs/aggregate-awareness/persistence
image: "https://cdn.holistics.io/product/performance-aggregate-awareness-thumbnail-20240823-200.png"
---

## Overview

When you don't have existing pre-aggregated tables in your warehouse, Holistics can create and manage them for you. This is called **Built-in Persistence**.

:::info When to use this
Use Built-in Persistence when:
- You don't have existing pre-aggregated tables
- You want Holistics to automatically manage table creation and updates
- You have a writeable schema in your data warehouse

If you already have pre-aggregated tables (from dbt, Airflow, etc.), use [ExternalPersistence](/docs/aggregate-awareness/quick-start#using-externally-built-table) instead.
:::

## How it works

1. **You define the pre-aggregate** with dimensions and measures
2. **Holistics generates the SQL** to create the aggregated table
3. **Holistics creates the table** in your specified schema
4. **The table gets refreshed** manually or on a schedule

## Basic setup

### Step 1: Configure persistence in your pre-aggregate

Add a persistence configuration to your PreAggregate:

```aml
Dataset ecommerce {
  pre_aggregates: {
    agg_transactions: PreAggregate {
      // Your dimension and measure definitions
      dimension created_at_day {
        for: r(transactions.created_at),
        time_granularity: "day"
      }
      measure count_transactions {
        for: r(transactions.id)
        aggregation_type: 'count'
      }
      
      // Configure Holistics to create the table
      persistence: FullPersistence {
        schema: 'persisted'  // The schema where Holistics will create the table
      }
    }
  }
}
```

:::important Prerequisites
- The schema (e.g., `persisted`) must exist in your data warehouse
- Your Holistics connection needs [write permissions](/docs/connect/create-db-user#read-only-or-write-permission) to this schema
:::

### Step 2: Create the table

After adding the configuration, create the actual table:

1. Go to your Dataset in Holistics
2. Navigate to the Pre-aggregate section
3. Click the **Run** button to create the table
4. Wait for the process to complete

<VideoPlayer src="https://cdn.holistics.io/performance/aggregate-awareness-persist-the-pre-aggregated-table-vnizveawytkruman.mp4" />

## Refreshing your tables

Pre-aggregated tables need to be refreshed when your source data changes. You have three options:

### Manual refresh
Click the **Run** button in the Pre-aggregate section whenever you need to refresh.

### Scheduled refresh
Create a `schedules.aml` file at your project root:

```aml
const schedules = [
  // Refresh specific pre-aggregates daily at 8:15 PM
  PreAggregateSchedule {
    cron: '15 20 * * *'
    object: ecommerce_dataset
    pre_aggregates: ['agg_transactions']
  }
  
  // Or refresh all pre-aggregates in a dataset
  PreAggregateSchedule {
    cron: '0 2 * * *'  // 2 AM daily
    object: ecommerce_dataset
  }
]
```

### API refresh (coming soon)
Programmatically trigger refreshes via API.

## Persistence types

### FullPersistence
Recreates the entire table on each refresh:

```aml
persistence: FullPersistence {
  schema: 'persisted'
}
```

Best for:
- Smaller datasets
- Tables that need complete refresh
- Simple setup

### IncrementalPersistence
Updates only new or changed records:

```aml
persistence: IncrementalPersistence {
  schema: 'persisted'
  incremental_column: 'created_at_day'
}
```

Best for:
- Large datasets
- Tables with time-based data
- Faster refresh times

## Advanced configuration

### Table optimizations

Optimize query performance with database-specific features:

```aml
persistence: FullPersistence {
  schema: 'persisted'
  
  // BigQuery partitioning
  partition_by: 'created_at_day'
  
  // BigQuery clustering
  cluster_by: ['country', 'city']
  
  // Redshift distribution and sort keys
  dist_key: 'user_id'
  sort_key: ['created_at_day', 'user_id']
}
```

See [Persistence Table Optimizations](/docs/persistence#persistence-table-optimizations) for details.

## Table management

### Automatic cleanup
Unused tables are automatically deleted after 7 days (configurable):

1. Go to **Administration Settings**
2. Find **Pre-Aggregate Persistence TTL**
3. Adjust the time-to-live value

<img alt="performance-pre-aggregate-persistence-ttl" src="https://cdn.holistics.io/product/performance-pre-aggregate-persistence-ttl-20240730-171.png" width="1783" height="324" />

The TTL resets when:
- The table's data is updated
- The table is used in a query

### Table uniqueness
Holistics generates unique table names based on:
- Pre-aggregate name
- Dimension/measure definitions
- Dataset relationships
- Data source

If you change any of these, Holistics creates a new table (the old one will be cleaned up after the TTL).

## Troubleshooting

### "Schema not found" error
- Ensure the schema exists in your data warehouse
- Check that your connection has write permissions

### Tables not refreshing
- Verify your schedule syntax in `schedules.aml`
- Check the job logs in the Pre-aggregate section

### Performance issues
- Consider using IncrementalPersistence for large datasets
- Add partitioning/clustering for better query performance

## Learn more

- [AML Persistence Syntax Reference](/as-code/aml/persistence)
- [Query Model Persistence](/docs/persistence) (similar concepts apply)