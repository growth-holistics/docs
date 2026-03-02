---
title: "Compare metrics across multiple time periods"
description: "Build a pivot report to compare key business metrics (like GMV, AOV, and Total Orders) across multiple time windows like Week, MTD, and YTD."
sidebar_label: "Metric Time Comparison"
slug: "/as-code/guides/aql-metric-time-comparison"
---

:::tip Knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:

- [Logical Functions (case)](/as-code/reference/logical-functions)
- [where](/as-code/reference/where)
- [relative_period](/as-code/reference/relative_period)
- [Natural Time Expressions](/docs/datetimes/relative-dates)
- [Query Model](/docs/query-models)
:::

## Introduction

Stakeholders often want a single summary view showing key **business metrics side-by-side across several time windows**, much like an executive scorecard or a KPI summary sheet in a spreadsheet. 

For example, you might want to see GMV, NMV, AOV, total orders, delivered orders, cancelled orders, and cancellation rate for the current week, month-to-date (MTD), MTD last year, year-to-date (YTD), and YTD last year, all in one compact table.

<img src="https://media.holistics.io/c9cc1c63-time-compare-demo.png" alt="Final pivot table showing metrics across time periods" />

This pattern works for any type of metric, whether it's a monetary sum like GMV, a count like Total Orders, a ratio like AOV, or a percentage like Cancelled Order Ratio.


In this guide, we will walk you through how to build this kind of report in Holistics by combining a standalone query model, conditional metrics, and a [Pivot Table](/docs/charts/pivot-table).

## High-level flow

Here is how the pieces fit together:

1. **Create a Time Type query model.** We build a standalone [query model](/docs/query-models) that generates one row per time period label (for e.g., `Week`, `MTD`, `MTD LY`, `YTD`, `YTD LY`). This model doesn't need any relationships to your fact tables.

2. **Define conditional metrics using `case()`.** For each metric (e.g., GMV), we write a `case()` expression that branches on the Time Type value. Each branch applies `where()` with a [natural time expression](/docs/datetimes/relative-dates) like `@(this week)` or `@(this year to today)`. For "last year" variants, we also apply `relative_period()` to shift the time window back by one year.

3. **Visualize in a Pivot Table.** We place the Time Type dimension in the **Columns** shelf and the metrics as **Values** (displayed as rows). This gives us the familiar spreadsheet-style layout.

## Setup

For this guide, we use an `ecommerce` dataset with `orders`, `order_items`, `products`, `users`, and a `date_dim`. We also define several base metrics that we will later wrap with time-period logic.

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  models: [
    orders, users, order_items, products, date_dim
  ]

  relationships: [
    relationship(orders.user_id > users.id, true),
    relationship(order_items.order_id > orders.id, true),
    relationship(order_items.product_id > products.id, true),
    relationship(orders.created_date > date_dim.date_key, true)
    // No relationship for time_type — it's intentionally standalone
  ]

  // --- Base metrics (these are what we'll wrap with time-period logic) ---

  metric gmv {  }

  metric nmv {  }

  metric total_orders {  }

  metric aov {  }

  metric total_delivered_orders {  }

  metric total_cancelled_orders {  }

  metric cancelled_order_ratio {  }

}
```

With these base metrics in place, we are ready to create the time-period variants.

## Implementation

### Step 1: Create the Time Type query model

The first step is to create a standalone query model **that generates the time period labels**. This model uses a simple SQL `VALUES` clause to produce one row per period. It doesn't need a relationship to your fact tables, as it serves as a virtual dimension table that provides column headers for the pivot.

We prefix each label with a number (e.g., `1. Week`, `2. MTD`) to control the sort order of columns in the final pivot table.

```aml title="time_type.model.aml"
Model time_type {
  type: 'query'
  label: 'Time Type'
  data_source_name: 'your_data_source'

  query: @sql
    SELECT time_type FROM (VALUES
      ('1. Week'),
      ('2. MTD'),
      ('3. MTD LY'),
      ('4. YTD'),
      ('5. YTD LY')
    ) AS t(time_type) ;;

  dimension time_type {
    label: 'Time Type'
    type: 'text'
    definition: @sql {{ #SOURCE.time_type }} ;;
  }
}
```

:::info
The `VALUES` syntax works on most modern databases (PostgreSQL, BigQuery, Snowflake, etc.). If your database doesn't support it, you can use `UNION ALL` instead:

```sql
SELECT '1. Week' AS time_type
UNION ALL SELECT '2. MTD'
UNION ALL SELECT '3. MTD LY'
UNION ALL SELECT '4. YTD'
UNION ALL SELECT '5. YTD LY'
```
:::

### Step 2: Add the Time Type model to the dataset

Once the model is created, add `time_type` to the `models` list of your dataset. You don't need to define any relationship for it

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  models: [
    orders, users, order_items, products, date_dim,
    // highlight-next-line
    time_type  // standalone — no relationship needed
  ]

  relationships: [
    // your existing relationships stay the same
    relationship(orders.user_id > users.id, true),
    relationship(order_items.order_id > orders.id, true),
    ...
  ]
}
```

### Step 3: Define conditional metrics

Now we define metrics that compute different values depending on which time period is active. The `case()` function branches on `time_type.time_type`, and each branch uses `where()` with a [natural time expression](/docs/datetimes/relative-dates) to filter the date range. For "last year" variants, we pipe through `relative_period()` to shift the window back by one year.

Here is what each branch does:

| Branch | Time Expression | Meaning |
|--------|----------------|---------|
| `1. Week` | `@(this week)` | Current calendar week |
| `2. MTD` | `@(this month to today)` | Start of current month through today |
| `3. MTD LY` | `relative_period` + `@(this month to today)` | Same month-to-date window, shifted 1 year back |
| `4. YTD` | `@(this year to today)` | Start of current year through today |
| `5. YTD LY` | `relative_period` + `@(this year to today)` | Same year-to-date window, shifted 1 year back |

#### GMV (sum-based monetary metric)

Let's start with GMV. This is the most straightforward example. We take the base `gmv` metric and wrap it with the time-period `case()` logic:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  metric gmv_time_compare {
      label: 'GMV (time compare)'
      type: 'number'
      definition: @aql case(
          when: time_type.time_type == "1. Week"
          , then: gmv | where(date_dim.date_key match @(this week))
          , when: time_type.time_type == "2. MTD"
          , then: gmv | where(date_dim.date_key match @(this month to today))
          , when: time_type.time_type == "3. MTD LY"
          , then: gmv | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this month to today))
          , when: time_type.time_type == "4. YTD"
          , then: gmv | where(date_dim.date_key match @(this year to today))
          , when: time_type.time_type == "5. YTD LY"
          , then: gmv | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this year to today))
      ) ;;
      format: "[$]#,###0"
  }

}
```

Notice the pattern for "last year" branches: we apply `relative_period(date_dim.date_key, interval(-1 year))` first to shift the time window, then `where()` to filter the date range.

#### More metric examples

The same pattern applies to every other metric. Just swap the base metric reference — whether it's a count, a ratio, or a derived metric:

```aml title="ecommerce.dataset.aml"
Dataset ecommerce {
  ...

  // NMV — net merchandise value (sum-based, with a pre-filter on order status)
  metric nmv_time_compare {
    label: 'NMV (time compare)'
    type: 'number'
    definition: @aql case(
      when: time_type.time_type == "1. Week"
      , then: nmv | where(date_dim.date_key match @(this week))
      , when: time_type.time_type == "2. MTD"
      , then: nmv | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "3. MTD LY"
      , then: nmv | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "4. YTD"
      , then: nmv | where(date_dim.date_key match @(this year to today))
      , when: time_type.time_type == "5. YTD LY"
      , then: nmv | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this year to today))
    ) ;;
    format: "[$]#,###0"
  }

  // AOV — average order value (ratio metric: gmv / total_orders)
  metric aov_time_compare {
    label: 'AOV (time compare)'
    type: 'number'
    definition: @aql case(
      when: time_type.time_type == "1. Week"
      , then: aov | where(date_dim.date_key match @(this week))
      , when: time_type.time_type == "2. MTD"
      , then: aov | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "3. MTD LY"
      , then: aov | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "4. YTD"
      , then: aov | where(date_dim.date_key match @(this year to today))
      , when: time_type.time_type == "5. YTD LY"
      , then: aov | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this year to today))
    ) ;;
    format: "[$]#,###0"
  }

  // Total Orders — count metric
  metric total_orders_time_compare {
    label: 'Total Orders (time compare)'
    type: 'number'
    definition: @aql case(
      when: time_type.time_type == "1. Week"
      , then: total_orders | where(date_dim.date_key match @(this week))
      , when: time_type.time_type == "2. MTD"
      , then: total_orders | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "3. MTD LY"
      , then: total_orders | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "4. YTD"
      , then: total_orders | where(date_dim.date_key match @(this year to today))
      , when: time_type.time_type == "5. YTD LY"
      , then: total_orders | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this year to today))
    ) ;;
    format: "#,###"
  }

  // Total Delivered Orders — count metric with a pre-filter
  metric total_delivered_orders_time_compare {
    label: 'Total Delivered Orders (time compare)'
    type: 'number'
    definition: @aql case(
      when: time_type.time_type == "1. Week"
      , then: total_delivered_orders | where(date_dim.date_key match @(this week))
      , when: time_type.time_type == "2. MTD"
      , then: total_delivered_orders | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "3. MTD LY"
      , then: total_delivered_orders | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "4. YTD"
      , then: total_delivered_orders | where(date_dim.date_key match @(this year to today))
      , when: time_type.time_type == "5. YTD LY"
      , then: total_delivered_orders | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this year to today))
    ) ;;
    format: "#,###"
  }

  // Cancelled Order Ratio — percentage metric
  metric cancelled_order_ratio_time_compare {
    label: 'Cancelled Order Ratio (time compare)'
    type: 'number'
    definition: @aql case(
      when: time_type.time_type == "1. Week"
      , then: cancelled_order_ratio | where(date_dim.date_key match @(this week))
      , when: time_type.time_type == "2. MTD"
      , then: cancelled_order_ratio | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "3. MTD LY"
      , then: cancelled_order_ratio | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this month to today))
      , when: time_type.time_type == "4. YTD"
      , then: cancelled_order_ratio | where(date_dim.date_key match @(this year to today))
      , when: time_type.time_type == "5. YTD LY"
      , then: cancelled_order_ratio | relative_period(date_dim.date_key, interval(-1 year)) | where(date_dim.date_key match @(this year to today))
    ) ;;
    format: "#,###0.00%"
  }

}
```

:::tip
As you can see, the `case()` structure is identical across all metrics, only the base metric reference and `format` change. This makes it easy to add new metrics to your scorecard: just duplicate the pattern and swap the base metric.
:::

### Step 4: Build the pivot table

With the model and metrics in place, create an exploration and set up the visualization:

1. Add `time_type.time_type` to the **Columns** shelf.
2. Add your time-compare metrics (e.g., `gmv_time_compare`, `nmv_time_compare`, `aov_time_compare`, `total_orders_time_compare`, `cancelled_order_ratio_time_compare`) as **Values**.
3. Set the chart type to **Pivot Table**.
4. In the Values section, switch to **Show as rows** so each metric becomes its own row.

<img src="https://media.holistics.io/67662f2c-explore-ui-metric-time-compare.png" alt="explore-ui-metric-time-compare.png" />


## Customization ideas

This pattern is flexible. Here are some ways you can adapt it:

- **Different time periods.** Add or replace `case()` branches for windows like `QTD`, `QTD LY`, `Last Week`, or `Last Month`. Just add corresponding rows in the `time_type` query model and matching `when:` branches in each metric.

- **More metrics.** Apply the same `case()` pattern to any base measure (revenue per active customer, refund rate, etc). Each new metric follows the identical structure.

- **Custom sort order.** The number prefixes (`1.`, `2.`, etc.) control column ordering in the pivot. Adjust or remove them depending on how you want the columns arranged.
