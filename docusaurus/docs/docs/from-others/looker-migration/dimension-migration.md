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

| LookML Parameter | Purpose | Support | Holistics Equivalent & Implementation |
|-----------------|---------|----------------------|-----------------------------------|
| **Structural Parameters** | | | |
| `dimension` | Creates a dimension field | ✅ | Holistics [dimension](/as-code/aml/field) |
| `dimension_group` | Creates several time-based dimensions at the same time | ✅ | Holistics has several equivalent options: <br/>- [Date Drill](/docs/date-drills) <br/>- [Date Part](/guides/extract-subfields-from-datetime-value) <br/>- [Time Intelligence Functions](/as-code/reference/time-intelligence-functions) | 
| **Action and Linking Parameters** | | | |
| `action` | Creates clickable actions on dimension values | ✔️ <br/> (patial) | Holistics [Actions](/docs/actions) <hr/> Note: Holistics Actions, for now, can only be defined in Dashboard layer, not yet in Model or Dataset |
| `drill_fields` | Specifies fields to show when drilling into dimension | 🛠️ <br/> (will support soon) | Holistics [Drill Down](/docs/drill-down) |
| `tags` | Adds text that can be passed to other applications | ❌ | No direct equivalent in Holistics |
| `link` | Creates links to other Looker content or external URLs | ✅ | Can be solved with Holistics [Actions](/docs/actions) |
| **Display Parameters** | | | |
| `alias` | Creates alternate names for backward compatibility | ❌ | No direct equivalent in Holistics |
| `alpha_sort` | Makes case parameter sort conditions alphabetically | ❌ | No direct equivalent in Holistics |
| `description` | Adds explanatory text for the dimension | ✅ | Uses `description` parameter. Example: `description: 'Field Description'` |
| `group_label` | Groups dimensions together under a heading | ❌ | No direct equivalent in Holistics |
| `group_item_label` | Specifies label for field under its group label | ❌ | No direct equivalent in Holistics |
| `hidden` | Controls visibility in the UI | ✅ | Uses `hidden` parameter with true/false. Example: `hidden: true` |
| `label` | Changes how the dimension appears in the UI | ✅ | Uses `label` parameter. Example: `label: 'User Friendly Name'` |
| `order_by_field` | Sorts dimension by values of another field | ❌ | No direct equivalent in Holistics |
| `style` | Changes how tiers appear in UI | ❌ | No direct equivalent in Holistics |
| `view_label` | Changes how dimension's view appears in field picker | ❌ | No direct equivalent in Holistics |
| **Filter Parameters** | | | |
| `can_filter` | Lets you prohibit a dimension from being used as a filter | ❌ | |
| `case_sensitive` | Controls case sensitivity in filters | ❌ | No direct equivalent in Holistics |
| `skip_drill_filter` | Stops dimension from being added to filters when drilling | ❌ | No direct equivalent in Holistics |
| **Filter Suggestion Parameters** | | | |
| `bypass_suggest_restrictions` | Shows suggestions when sql_always_where is in use | ❌ | No direct equivalent in Holistics |
| `full_suggestions` | Controls how database is queried for suggestions | ❌ | No direct equivalent in Holistics |
| `suggest_dimension` | Bases suggestions on values of different dimension | ❌ | No direct equivalent in Holistics |
| `suggest_explore` | Bases suggestions on values of different explore | ❌ | No direct equivalent in Holistics |
| `suggest_persist_for` | Changes cache settings for suggestions | ❌ | No direct equivalent in Holistics |
| `suggestable` | Enables or disables suggestions for a field | ❌ | No direct equivalent in Holistics |
| `suggestions` | Controls filter suggestions | ❌ | No direct equivalent in Holistics |
| **Query Parameters** | | | |
| `convert_tz` | Controls timezone conversion | ❌ | No direct equivalent in Holistics |
| `primary_key` | Indicates if the dimension is a primary key | ❌ | No direct equivalent in Holistics |
| `required_access_grants` | Controls access based on user attributes | ❌ | No direct equivalent in basic AMQL, but Holistics handles access control differently through its platform |
| `required_fields` | Requires additional fields when this field is chosen | ❌ | No direct equivalent in Holistics |
| **Value and Formatting Parameters** | | | |
| `html` | Modifies HTML output using Liquid templating | ❌ | No direct equivalent in Holistics |
| `sql` | Defines the SQL expression for the dimension | ✅ | Uses `definition` with either `@sql` or `@aql` tag. Example: `definition: @sql {{ #SOURCE.field_name }};;` |
| `sql_latitude` | Defines latitude for location type dimensions | ❌ | No direct equivalent in Holistics |
| `sql_longitude` | Defines longitude for location type dimensions | ❌ | No direct equivalent in Holistics |
| `type` | Specifies the data type of the dimension (number, string, date, etc.) | ✅ | Uses `type` with values: 'text', 'number', 'date', 'datetime', 'truefalse'. Example: `type: 'number'` |
| **Visualization Parameters** | | | |
| `map_layer_name` | Specifies custom map for geographic data | ❌ | No direct equivalent in Holistics |

(*) Looker Parameters that are not mentioned in this table are generally not supported
