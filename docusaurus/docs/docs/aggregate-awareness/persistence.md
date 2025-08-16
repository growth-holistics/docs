---
title: "Pre-aggregate Persistence"
description: "Let Holistics create and manage pre-aggregated tables for you"
image: "https://cdn.holistics.io/product/performance-aggregate-awareness-thumbnail-20240823-200.png"
---

## Introduction

When setting up aggregate awareness, you are required to specify an underlying table in your data warehouse for Holistics to pick up. These are called **pre-aggregated tables**.

If you don't have existing pre-aggregated tables, Holistics can create and manage them for you right in your data warehouse. We call this **Built-in Persistence**. Use this when:
- You don't have existing pre-aggregated tables
- You want Holistics to automatically manage table creation and updates
- You have a writeable schema in your data warehouse

## How it works

1. **You define the pre-aggregate** with dimensions and measures
2. **Holistics generates the SQL** to create the aggregated table
3. **Holistics creates the table** in your specified schema
4. **The table gets refreshed** manually or on a schedule

### Step 1: Configure the persistence setting in your pre-aggregate

Just add a persistence config to your pre-aggregate:

```aml
Dataset ecommerce {
  ...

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

// highlight-start
      // Configure Holistics to create the table
      persistence: FullPersistence {
        // The schema where Holistics will create the table.
        // Make sure you grant database write-permission to Holistics
        schema: 'persisted'  
        // For table names, Holistics will handle this automatically
      }
// highlight-end
    }
  }
}
```

:::important Prerequisites
- The schema (e.g., `persisted`) must exist in your data warehouse
- Your Holistics connection needs [write permissions](/docs/connect/create-db-user#read-only-or-write-permission) to this schema
:::

### Step 2: Manual trigger to create the pre-aggregated table

Head to your Dataset in Holistics, find the Pre-aggregate section. Locate the relevant pre-aggregate, and click on **Run** button.

<VideoPlayer src="https://cdn.holistics.io/performance/aggregate-awareness-persist-the-pre-aggregated-table-vnizveawytkruman.mp4" />

### Step 3: You're all set!

Now it's all set up. This pre-aggregated table will be considered by Aggregate Awareness when a right combination of queried fields happens.


## Rerunning your preaggregated tables

Pre-aggregated tables need to be refreshed when your source data changes. This ca ben triggered in a few ways.

### Manual refresh

Analysts can manually persist tables by clicking a button in the UI, making it easy to refresh data on demand.

### Scheduled refresh

You can configure the preaggregated tables to refresh based on Holistics' built-in scheduling system.

Modify the `schedules.aml` file in your project root (if it's not there, you can go ahead and create it) to add `PreAggregateSchedule` configs.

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

### API refresh (to be implemented)

For more advanced workflows, integrate persistence with your existing orchestration tools via our API trigger. This is currently not supported but it is to be implemented.

## Persistence Syntax

Learn more about persistence syntax at [AML Persistence](/docs/as-code/aml/persistence.md).

## Persistence types

### FullPersistence
This one's straightforward - it rebuilds the whole table from scratch each time:

```aml
persistence: FullPersistence {
  schema: 'persisted'
}
```

Perfect when you have:
- Smaller datasets that refresh quickly
- Data that needs a clean slate each time
- No time for complex setups

### IncrementalPersistence
This only updates what's changed:

```aml
persistence: IncrementalPersistence {
  schema: 'persisted'
  incremental_column: 'created_at_day'
}
```

Great for:
- Big datasets where full refreshes take forever
- Time-series data that grows daily
- When you need speedy updates


## Table management

### Automatic cleanup
We'll clean up unused tables after 7 days (but you can change that):

1. Pop into **Administration Settings**
2. Look for **Pre-Aggregate Persistence TTL**
3. Set it to whatever works for you

<img alt="performance-pre-aggregate-persistence-ttl" src="https://cdn.holistics.io/product/performance-pre-aggregate-persistence-ttl-20240730-171.png" width="1783" height="324" />

The countdown resets whenever:
- You update the table's data
- Someone queries the table

### How we name your tables
We create unique names using:
- Your pre-aggregate name
- The dimensions and measures you picked
- How your datasets connect
- Which data source you're using

Change any of these? You'll get a fresh table (don't worry, we'll clean up the old one later).

## Learn more

- [AML Persistence Syntax Reference](/as-code/aml/persistence)
- [Query Model Persistence](/docs/persistence) (similar concepts apply)