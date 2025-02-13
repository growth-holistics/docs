---
title: "Dimension (LookML to AMQL)"
description: "Learn how Looker Dimension and Holistics Dimension are different on each other, and how to convert from Looker dimension to Holistics dimnesion"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## High-level Comparison

<Tabs defaultValue="looker"
values={[
  {label: "Looker Dimension", value: 'looker'},
  {label: "Holistics Dimension", value: 'holistics'}
]}>

<TabItem value = "looker">

```tsx
view: users {

  dimension: first_name {
    label: "First Name"
    description: "First Name of User"
    type: string  // can be number, string, time, yesno, etc.
    hidden: no 
    sql: ${TABLE}.first_name ;;
  }

  dimension: last_name {
    label: "Last Name"
    description: "Last Name of User"
    type: string  // can be number, string, time, yesno, etc.
    hidden: no 
    sql: ${TABLE}.last_name ;;
  }

  dimension: full_name {
    label: "User Full Name"
    description: "Full Name of User"
    type: string  // can be number, string, time, yesno, etc.
    hidden: no 
    sql: CONCAT(${first_name}, ' ', ${last_name}) ;;
  }

}
```

</TabItem>

<TabItem value = "holistics">

```tsx
Model users {
  // Other properties of a model

  dimension first_name {
    label: 'First Name'
    description: 'First Name of User'
    type: 'text'      // string in LookML converts to 'text' in Holistics
    hidden: false
    definition: @sql {{ #SOURCE.first_name }};;   // ${TABLE} becomes #SOURCE in Holistics
  }

  dimension last_name {
    label: 'Last Name'
    description: 'Last Name of User'
    type: 'text'      // string in LookML converts to 'text' in Holistics
    hidden: false
    definition: @sql {{ #SOURCE.last_name }};;   // ${TABLE} becomes #SOURCE in Holistics
  }

  // using SQL in the definition of dimension
  dimension full_name {
    label: 'Full Name'
    description: 'Full Name of User'
    type: 'text'      
    hidden: false
    definition: @sql CONCAT( {{ first_name }}, ' ', {{ last_name }} );;  // ${dimension_name} becomes {{ dimension_name }} in Holistics
  }

  // using AQL in the definition of dimension
  dimension full_name {
    label: 'Full Name'
    description: 'Full Name of User'
    type: 'text'      
    hidden: false
    definition: @aql concat(users.first_name , ' ', users.first_name);; 
  }
}

```

</TabItem>


</Tabs>


## Detailed Comparison

<div class="table-condensed" />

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
