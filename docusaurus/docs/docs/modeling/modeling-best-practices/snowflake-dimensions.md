---
title: "Snowflake Dimensions Pattern"
description: "Learn how to implement snowflake dimensions with normalized dimension hierarchies"
sidebar_label: "Snowflake Dimensions"
---

## What are Snowflake Dimensions?

Snowflake dimensions are when dimensions connect to other dimensions, creating normalized hierarchies. Instead of denormalizing all attributes into one dimension, you create chains of related dimensions.

**Visual Structure:**
```
[fct_orders] → [dim_users] → [dim_cities] → [dim_countries]
   (Fact)       (Dim)          (Dim)           (Dim)
```

## When to Use Snowflake Dimensions

**Ideal for:**
- ✅ Natural dimension hierarchies exist (User → City → Country → Continent)
- ✅ Same dimension reused across multiple facts
- ✅ Data normalization is important (avoid duplication)
- ✅ Dimension attributes change independently

**Not ideal for:**
- ❌ Only one fact uses this dimension
- ❌ Simplicity matters more than normalization

## Implementation Example

```aml title="dim_users.model.aml"
Model dim_users {
  dimension id { type: 'number', primary_key: true, hidden: true }
  dimension name { type: 'text' }
  dimension city_id { type: 'number', hidden: true }  // FK to cities
}
```

```aml title="dim_cities.model.aml"
Model dim_cities {
  dimension id { type: 'number', primary_key: true, hidden: true }
  dimension name { type: 'text', label: 'City' }
  dimension country_code { type: 'text', hidden: true }  // FK to countries
}
```

```aml title="dim_countries.model.aml"
Model dim_countries {
  dimension code { type: 'text', primary_key: true, hidden: true }
  dimension name { type: 'text', label: 'Country' }
  dimension continent { type: 'text' }
}
```

```aml title="snowflake_example.dataset.aml"
// Dataset with snowflake dimensions
Dataset snowflake_example {
  models: [fct_orders, dim_users, dim_cities, dim_countries]

  relationships: [
    // Fact to first dimension
    relationship(fct_orders.user_id > dim_users.id, true),

    // Dimension chain (snowflake)
    relationship(dim_users.city_id > dim_cities.id, true),
    relationship(dim_cities.country_code > dim_countries.code, true)
  ]
}
```

**Result:** Users can analyze orders by country and continent, even though orders don't directly link to countries.


## When to Flatten Instead

Consider denormalizing when:
- Only one fact uses the dimension
- Query speed is more important than storage
- Users need simpler, faster queries

```aml title="dim_users.model.aml"
// Flattened dim_users (denormalized)
Model dim_users {
  dimension id { type: 'number', primary_key: true, hidden: true }
  dimension name { type: 'text' }
  dimension city { type: 'text' }
  dimension country { type: 'text' }
  dimension continent { type: 'text' }
}
```

## Additional Resources

- [Back to Overview](/docs/modeling-best-practices)
- [Star Schema](/docs/modeling/modeling-best-practices/star-schema)
- [Galaxy Schema](/docs/modeling/modeling-best-practices/galaxy-schema)
