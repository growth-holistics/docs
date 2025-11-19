---
title: "AQL Condition: Apply Complex Filters to All Metrics at Once"
description: "Define filtering criteria once at the exploration level and apply it to all metrics automatically with AQL Condition."
sidebar_label: "AQL Condition"
slug: 2024-11-aql-condition-expression
date: 2024-11-21
---

# ⬇️ AQL Condition: Apply complex filters to all metrics at once

Stop duplicating the same filter logic across every metric in your exploration. AQL Condition lets you define filtering criteria once and apply it to all your metrics automatically.

## Why this feature?

When building explorations, you often need to apply the same complex filter to multiple metrics. Previously, you had to add `where()` clauses to every single metric, leading to repetitive code and maintenance headaches. If you needed to change the filter logic, you'd have to update it in multiple places.

Now you can define your filtering logic once in the explore's `filters` block, and it automatically applies to all metrics.

## How it works

AQL Condition uses the same expression syntax as the `where()` function's condition parameter, but you define it at the exploration level instead of repeating it for each metric.

### Before vs After

**Before (Repetitive filtering)**

```aml
explore {
  dimensions {
      // your_dimensions
  }
  measures {
    orders: total_orders | where(users.gender == 'female' or countries.name == 'Vietnam'),
    revenue: revenue | where(users.gender == 'female' or countries.name == 'Vietnam'),
    users: total_users | where(users.gender == 'female' or countries.name == 'Vietnam')
  }
  filters {
    // your_condition
  }
}
```

**After (Single filter definition)**

```aml
explore {
  dimensions {
      // your_dimensions
  }
  measures {
    orders: total_orders,
    revenue: revenue,
    users: total_users
  }
  filters {
    users.gender == 'female' or countries.name == 'Vietnam'
  }
}
```

This approach makes your code cleaner and easier to maintain, while ensuring consistent filtering across all metrics.

## Learn more

See the full documentation: [AQL Condition reference](/as-code/reference/aql-condition)

For making conditions dynamic with dashboard filters, see: [Dynamic Conditions](/docs/modeling/dynamic-conditions)
