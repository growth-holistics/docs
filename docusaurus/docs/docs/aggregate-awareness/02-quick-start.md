---
title: "Quick Start"
description: "Set up Aggregate Awareness in Holistics"
pagination_label: "Aggregate Awareness - Quick Start"
slug: /docs/aggregate-awareness/quick-start
image: "https://cdn.holistics.io/product/performance-aggregate-awareness-thumbnail-20240823-200.png"
---
<head>
  <title>Quick Start - Aggregate Awareness</title>
</head>

Setting up Aggregate Awareness is simple and requires just two steps:

1. **Define the pre-aggregate mapping** in your dataset
2. **Connect to your pre-aggregated table** (either existing tables from your warehouse or tables created by Holistics)

## Step 1: Define the pre-aggregate mapping {#define-the-pre-aggregate}

In your dataset file, add a `pre_aggregates` config that maps your model's dimensions and measures to the columns in your pre-aggregated table.

```aml
Dataset ecommerce {
  models: [transactions]

  pre_aggregates: {
    agg_transactions: PreAggregate {
      // Map each column in your pre-aggregated table to the corresponding model field
      
      dimension created_at_day {
        for: r(transactions.created_at),  // Maps to transactions.created_at
        time_granularity: "day"           // Aggregated at day level
      }
      
      dimension status {
        for: r(transactions.status)        // Maps to transactions.status
      }
      
      dimension country {
        for: r(transactions.country)       // Maps to transactions.country
      }
      
      dimension city {
        for: r(transactions.city)          // Maps to transactions.city
      }
      
      measure count_transactions {
        for: r(transactions.id)            // Count of transaction IDs
        aggregation_type: 'count'
      }
    }
  }
}
```

## Step 2: Connect to a pre-aggregated table {#connect-to-table}

Now you need to tell Holistics where to find the actual pre-aggregated table. You have two options:

### Option A: Use your existing pre-aggregated table {#using-externally-built-table}

If you already have pre-aggregated tables in your data warehouse (created by dbt, Airflow, or other tools), simply point to them using `ExternalPersistence`:

```aml
Dataset ecommerce {
  pre_aggregates: {
    agg_transactions: PreAggregate {
      // Your dimension/measure mappings (from Step 1)
      dimension created_at_day { 
        for: r(transactions.created_at),
        time_granularity: "day"
      }
      // ... other dimensions and measures
      
      // Point to your existing table
      persistence: ExternalPersistence {
        table_name: 'your_schema.your_aggregated_table'  // Replace with your actual table name
      }
    }
  }
}
```

:::important Key requirement
The dimension and measure names in your PreAggregate must **exactly match** the column names in your external table.
:::

### Option B: Let Holistics create the table {#using-holistics-persistence}

If you don't have a pre-aggregated table yet, Holistics can create and manage it for you:

```aml
Dataset ecommerce {
  pre_aggregates: {
    agg_transactions: PreAggregate {
      // Your dimension/measure mappings (from Step 1)
      dimension created_at_day { 
        for: r(transactions.created_at),
        time_granularity: "day"
      }
      // ... other dimensions and measures
      
      // Let Holistics create the table
      persistence: FullPersistence {
        schema: 'persisted'  // Schema where Holistics will create the table
      }
    }
  }
}
```

After adding this configuration, you'll need to trigger the table creation. See [Built-in Pre-aggregate Persistence](/docs/aggregate-awareness/persistence) for detailed instructions.

:::tip Quick tip
- **Have existing tables?** Use `ExternalPersistence` (Option A)
- **Need Holistics to create tables?** Use `FullPersistence` (Option B)
:::

## That's it! {#complete}

Once configured, Holistics will automatically use your pre-aggregated tables when users query the data, resulting in faster performance without any changes to their reports or explorations.

## Next steps {#next-steps}

- **Using Holistics persistence?** Learn how to [create and refresh tables](/docs/aggregate-awareness/persistence)
- **Multiple time granularities**: [Build multiple PreAggregates using AML Extend](/as-code/aml/use-cases/build-multiple-pre-aggregates)
- **Best practices**: Check out [Aggregate Awareness highlights and tips](/docs/aggregate-awareness/highlights)