---
title: "Show all dimension values (including empty)"
description: "Learn how to display all users, dates, or categories in your reports, even when they have no associated data"
---

## The Problem

Ever created a report showing orders by user, only to realize some users are missing? Or built a daily sales chart where some dates just... vanish?

![report with missing users/dates](https://media.holistics.io/6738cd66-show-no-data-dim.png)

This happens because when there's no data (like users with no orders yet), those rows disappear from your results. But sometimes you need to see those empty/null values - maybe to identify inactive users or spot days with no sales.

## Why This Happens

When Holistics joins tables, it starts from the table containing your metrics (like orders) and joins outward. If a user has no orders, there's nothing to join, so they don't appear.

<img alt="" title="" src="https://media.holistics.io/41870f43-no-data-join-path.png" width="500" height="250" />

Here's what's happening under the hood:

![Highlighting missing users](https://media.holistics.io/2555e6a1-generated-sql-no-data-dim.png)

```aml
Dataset ecommerce {
    models: [users, orders, date_dim]
    
    relationships: [
        relationship(orders.user_id > users.id, true),
        relationship(orders.created_date > date_dim.date_key)
    ]
}
```

When you count orders by user:

```sql
-- Holistics generates something like this
SELECT u.full_name, COUNT(o.id) as total_orders
FROM orders o
LEFT JOIN users u ON o.user_id = u.id
GROUP BY u.full_name
```

Users without orders? They're not in the orders table, so they're gone.

For more details, please visit our doc about [**How JOINS are constructed**](/docs/datasets/dataset-relationships#how-joins-are-constructed)

## The Solution

Force Holistics to include all dimension rows by adding a metric from that dimension table. When a table has a metric, Holistics ensures all its rows appear in results.

<VideoPlayer src="https://media.holistics.io/36730f7b-add-metric-from-1-end-model.mp4" />

```aml
explore {
    dimensions {
        users.full_name
    }
    measures {
        count_orders: count(orders.id),    // Your original metric
        total_users: count(users.id)       // Forces all users to appear
    }
}
```

## Hiding the Helper Metric

Since you probably don't want to show "Total Users" in every report, here are three ways to hide it:

### Option 1: Hide columns (Table visualization)
Right-click the column header → Hide Column

[demo image here: Screenshot of hiding column in table]

### Option 2: Use tooltips (Charts)
Add the metric to tooltips instead of the main visualization

[demo image here: Chart configuration showing metric in tooltip]

### Option 3: The clever trick
Combine it with your main metric so it's invisible:

```aml
measure orders_with_zeros {
  type: "number" 
  definition: @aql 
    count(orders.id) + count(users.id) - count(users.id)
  ;;
}
```

This adds and subtracts the same value, forcing inclusion without changing results.

### Option 4: Use conditions
Add the helper metric to your visualization conditions instead of displaying it:

[demo image here: Screenshot showing how to add condition in visualization settings]

Set the condition: `count(users.id) > -1`

Since count is null, 0, or positive, this condition is always true. It forces all users to appear without showing the metric in your visualization.

## Common Use Cases

### Show all dates in a time series
Perfect for identifying days with no activity:

[demo image here: Time series chart showing all dates including zeros]

### Display all categories
Even empty categories appear in your product reports:

[demo image here: Bar chart showing all product categories]


## When NOT to Use This

- **Large dimension tables**: Showing all 1 million users might not efficient. If you are in this situation, consider applying filter to limit your user list down first (like users signup in the last 3 months)
- **Irrelevant dimensions**: Not every report needs every possible value
- **Performance concerns**: Each additional metric adds processing time

## Related Concepts
- [Understanding Dataset Relationships](/docs/datasets/dataset-relationships)
- [Customizing Table Visualizations](/docs/charts/table)
- [Working with Tooltips](/docs/charts/customizing-chart-tooltip)