---
title: "Looker Dimension vs Holistics Dimension"
description: "Learn how Looker Dimension and Holistics Dimension are different on each other, and how to convert from Looker dimension to Holistics dimnesion"
---

## LookML vs Holistics AMQL Dimension Parameters Comparison

| LookML Parameter | Purpose | Supported in Holistics | Holistics Equivalent & Implementation |
|-----------------|---------|----------------------|-----------------------------------|
| `type` | Specifies the data type of the dimension (number, string, date, etc.) | ✅ Yes | Uses `type` with values: 'text', 'number', 'date', 'datetime', 'truefalse'. Example: `type: 'number'` |
| `sql` | Defines the SQL expression for the dimension | ✅ Yes | Uses `definition` with either `@sql` or `@aql` tag. Example: `definition: @sql {{ #SOURCE.field_name }};;` |
| `label` | Changes how the dimension appears in the UI | ✅ Yes | Uses `label` parameter. Example: `label: 'User Friendly Name'` |
| `primary_key` | Indicates if the dimension is a primary key | ❌ No | No direct equivalent in Holistics |
| `hidden` | Controls visibility in the UI | ✅ Yes | Uses `hidden` parameter with true/false. Example: `hidden: true` |
| `description` | Adds explanatory text for the dimension | ✅ Yes | Uses `description` parameter. Example: `description: 'Field Description'` |
| `group_label` | Groups dimensions together under a heading | ❌ No | No direct equivalent in Holistics |
| `view_label` | Changes how dimension's view appears in field picker | ❌ No | No direct equivalent in Holistics |
| `drill_fields` | Specifies fields to show when drilling into dimension | ❌ No | No direct equivalent in Holistics |
| `action` | Creates clickable actions on dimension values | ❌ No | No direct equivalent in Holistics |
| `tags` | Adds metadata tags to the dimension | ❌ No | No direct equivalent in Holistics |
| `required_access_grants` | Controls access based on user attributes | ❌ No | No direct equivalent in basic AMQL, but Holistics handles access control differently through its platform |
| `case_sensitive` | Controls case sensitivity in filters | ❌ No | No direct equivalent in Holistics |
| `alias` | Creates alternate names for backward compatibility | ❌ No | No direct equivalent in Holistics |
| `convert_tz` | Controls timezone conversion | ❌ No | No direct equivalent in Holistics |
| `suggestions` | Controls filter suggestions | ❌ No | No direct equivalent in Holistics |
| `intervals` | For dimension groups: defines the set of duration dimensions for duration type | ✅ Yes | Used in dimension group to define time intervals. Example: `timeframe: ['raw', 'hour', 'date', 'week', 'month', 'quarter', 'year']` |
| `timeframes` | For dimension groups: defines the set of timeframe dimensions for time type | ✅ Yes | Used in dimension group via the timeframe parameter. Works similarly to LookML |
| `tags` | Adds text that can be passed to other applications | ❌ No | No direct equivalent in Holistics |
| `link` | Creates links to other Looker content or external URLs | ❌ No | No direct equivalent in Holistics |
| `group_label` | Creates a group label to use as a heading | ❌ No | No direct equivalent in Holistics |
| `group_item_label` | Specifies label for field under its group label | ❌ No | No direct equivalent in Holistics |
| `case_sensitive` | Determines if filters are case-sensitive | ❌ No | No direct equivalent in Holistics |
| `skip_drill_filter` | Stops dimension from being added to filters when drilling | ❌ No | No direct equivalent in Holistics |
| `bypass_suggest_restrictions` | Shows suggestions when sql_always_where is in use | ❌ No | No direct equivalent in Holistics |
| `full_suggestions` | Controls how database is queried for suggestions | ❌ No | No direct equivalent in Holistics |
| `suggest_dimension` | Bases suggestions on values of different dimension | ❌ No | No direct equivalent in Holistics |
| `suggest_explore` | Bases suggestions on values of different explore | ❌ No | No direct equivalent in Holistics |
| `suggest_persist_for` | Changes cache settings for suggestions | ❌ No | No direct equivalent in Holistics |
| `alpha_sort` | Makes case parameter sort conditions alphabetically | ❌ No | No direct equivalent in Holistics |
| `order_by_field` | Sorts dimension by values of another field | ❌ No | No direct equivalent in Holistics |
| `style` | Changes how tiers appear in UI | ❌ No | No direct equivalent in Holistics |
| `sql_latitude` | Defines latitude for location type dimensions | ❌ No | No direct equivalent in Holistics |
| `sql_longitude` | Defines longitude for location type dimensions | ❌ No | No direct equivalent in Holistics |
| `map_layer_name` | Specifies custom map for geographic data | ❌ No | No direct equivalent in Holistics |
| `html` | Modifies HTML output using Liquid templating | ❌ No | No direct equivalent in Holistics |
| `required_fields` | Requires additional fields when this field is chosen | ❌ No | No direct equivalent in Holistics |

## Special Notes for Time-Based Dimensions:
1. In LookML, time-based dimensions often use dimension groups with timeframes
2. Holistics handles time dimensions through standard dimensions with specific timeframe configurations
3. LookML's timeframe options are more extensive than Holistics
4. Example of Holistics time dimension:
```sql
dimension order_date {
  type: 'date'
  timeframe: ['raw', 'date', 'week', 'month', 'quarter', 'year']
  definition: @sql {{ #SOURCE.created_at }};;
}
```

## Holistics Time Dimension Specific Features:
- Supports basic time intervals (raw, hour, date, week, month, quarter, year)
- Time conversion is handled at the database level rather than the semantic layer
- Does not support as many specialized time functions as LookML
- Time formatting is generally handled through standard SQL date functions

## Key Differences in Syntax:

### LookML Basic Dimension:
```lookml
dimension: field_name {
  type: number
  sql: ${TABLE}.field_name ;;
  label: "User Friendly Name"
}
```

### Holistics AMQL Basic Dimension:
```sql
dimension field_name {
  type: 'number'
  definition: @sql {{ #SOURCE.field_name }};;
  label: 'User Friendly Name'
}
```

## Notable Differences:
1. Holistics uses `definition` instead of `sql` for defining the field expression
2. Holistics requires string values to be in quotes
3. Holistics uses `@sql` or `@aql` tags to specify the query language
4. Holistics doesn't support many of LookML's advanced features like drill_fields and actions
5. LookML uses `${TABLE}` reference while Holistics uses `{{ #SOURCE }}`
6. Holistics focuses on simpler, more streamlined dimension definitions
7. LookML has more built-in features for enterprise BI functionality

## Syntax Differences:
- LookML uses `;;` at the end of SQL statements
- Holistics uses `;;` at the end of definitions
- LookML uses `${TABLE}` for table references
- Holistics uses `{{ #SOURCE }}` for source references
- LookML type values don't require quotes
- Holistics type values must be quoted ('text', 'number', etc.)
