---
title: "Measures (Looker to Holistics)"
description: "Learn how Looker Measure and Holistics Measure are different on each other, and how to convert from Looker measure to Holistics measure"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## High-level Comparison

<Tabs defaultValue="looker"
values={[
  {label: "Looker Measure", value: 'looker'},
  {label: "Holistics Measure", value: 'holistics'}
]}>

<TabItem value = "looker">

```tsx
view: users {

  dimension: id {
    primary_key: yes
    sql: ${TABLE}.id ;;
  }

  dimension: gender {
    type: string
    sql: ${TABLE}.gender ;;
  }

  // highlight-start
  measure: user_count {
    type: count // perform table counts that are based on the table's primary key
  }
  // highlight-end

  // highlight-start
  measure: total_female {
    type: number
    sql: COUNT(CASE WHEN ${is_large_total} = 'female' THEN 1 ELSE 0 END) ;;
  }
  // highlight-end

}
```

</TabItem>

<TabItem value = "holistics">

```tsx
Model users {
  // Other properties of a model

  dimension id {
    label: 'ID'
    type: 'number'
    definition: @sql {{ #SOURCE.id }} ;;
  }

  dimension gender {
    label: 'Gender'
    type: 'text'
    definition: @sql {{ #SOURCE.id }} ;;
  }

  // using SQL in the definition of measure
  // highlight-start
  measure total_users {
    label: 'Total Users'
    type: 'number'
    definition: @sql COUNT( {{ id }} ) ;;
  }
  // highlight-end

  // using SQL in the definition of measure
  // highlight-start
  measure female_users {
    label: 'Female Users'
    type: 'number'
    definition: @sql COUNT(CASE WHEN {{ gender }} = 'female' THEN 1 ELSE 0 END) ;;
  }
  // highlight-end

  // using AQL in the definition of measure
  // highlight-start
  measure female_users {
    label: 'Female Users'
    type: 'number'
    definition: @aql count(users.id) | where(users.gender == 'female') ;;
  }
  // highlight-end

}

```

</TabItem>


</Tabs>

## Detailed Comparison

<div class="table-condensed" />

| LookML Parameter | Purpose | Support | Holistics Equivalent & Implementation |
|-----------------|---------|----------|-----------------------------------|
| **Structural Parameters** | | | |
| `measure` | Creates a measure field | ✅ | Holistics [measure](/as-code/reference/type-measure) and [metric](/as-code/aml/dataset-field#metric) |
| **Action and Linking Parameters** | | | |
| `action` | Creates clickable actions on measure values | ✔️ (partial) | Holistics [Actions](/docs/actions) <hr/> Note: Holistics Actions can only be defined in Dashboard layer |
| `drill_fields` | Specifies fields to show when drilling into measure | 🛠️ (will support soon) | Holistics [Drill Down](/docs/drill-down) |
| `tags` | Adds text that can be passed to other applications | ❌ | No direct equivalent |
| `link` | Creates links to other Looker content or external URLs | ✅ | Can be solved with Holistics [Actions](/docs/actions) |
| **Display Parameters** | | | |
| `alias` | Creates alternate names for backward compatibility | ❌ | No direct equivalent |
| `description` | Adds explanatory text for the measure | ✅ | Uses `description` parameter |
| `group_label` | Groups measures together under a heading | ❌ | No direct equivalent |
| `group_item_label` | Specifies label for field under its group label | ❌ | No direct equivalent |
| `hidden` | Controls visibility in the UI | ✅ | Uses `hidden` parameter with true/false |
| `label` | Changes how the measure appears in the UI | ✅ | Uses `label` parameter |
| `order_by_field` | Sorts measure by values of another field | ❌ | No direct equivalent |
| `view_label` | Changes how measure's view appears in field picker | ❌ | No direct equivalent |
| **Filter Parameters** | | | |
| `can_filter` | Lets you prohibit a measure from being used as a filter | ❌ | No direct equivalent |
| `filters` (for measure) | Restricts a measure's calculation based on dimension limitations | ❌ | No direct equivalent |
| **Filter Suggestion Parameters** | | | |
| `suggest_dimension` | Bases suggestions on values of different dimension | ❌ | No direct equivalent |
| `suggest_explore` | Bases suggestions on values of different explore | ❌ | No direct equivalent |
| `suggestable` | Enables or disables suggestions for a field | ❌ | No direct equivalent |
| **Query Parameters** | | | |
| `convert_tz` | Controls timezone conversion | ❌ | No direct equivalent |
| `datatype` | Specifies the type of time data you are providing to a field | | | 
| `required_access_grants` | Controls access based on user attributes | ❌ | No direct equivalent in basic AMQL, but Holistics handles access control differently |
| `required_fields` | Requires additional fields when this field is chosen | ❌ | No direct equivalent |
| `sql_distinct_key` | Defines the unique entities over which a measure of `type: sum_distinct` or `type: average_distinct` will be calculated | ✅ | Check how Holistics handles [Fanout issue](/docs/faqs/fan-out-issue) | 
| **Value and Formatting Parameters** | | | |
| `direction` | Determines the direction that a measure of `type: percent_of_total` or `type: running_total` is calculated when pivots are used | ✅ | Holistics supports native [Percent of Total calculation](/docs/percent-of-total) | 
| `html` | Modifies HTML output using Liquid templating | ✅ | Holistics supports [HTML Format](/docs/data-format#1-text) |
| `list_field` | Declares the dimension from which a measure of `type: list` will be calculated | ✅ | Using AQL [unique](/as-code/reference/unique) function |
| `percentile` | Specifies the fractional value (the Nth percentile) for a measure of `type: percentile` or `type: percentile_distinct` | ❌ | Not supported yet. |
| `type` (for measure) | Specifies the type of measure <br/> <br/> Measure type categories: <br/>- **Aggregate measures** (average, count, sum, etc.) <br/>- **Non-aggregate measures** (date, number, string, etc.) <br/>- **Post-SQL measures** (Percent of Total, Running Total, etc.) | ✅ | In Holistics, type for: <br/><br/>- **Aggregate Meaasure** is supported via [SQL definition](/as-code/reference/type-measure#sql-definition-of-measure) or [AQL definition](/as-code/reference/expression) <br/><br/>- **Non-aggregate measures** are supported via `type` in measure/metric <br/><br/>- **Post-SQL Measures** are supported via AQL Expression (e.g., [Percent of Total](/as-code/guides/aql-percent-of-total)), but we will perform the calculation in the query, instead of after generating the query like Looker |
| `value_format` | Formats the output of a field using Excel style options | ✅ | Holistics supports [Data Format](/as-code/data-format) |
| `value_format_name` | Formats the output of a field using a built-in or custom format | ❌ | Not supported custom format yet. |