---
title: "Measures (LookML to AMQL)"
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

| LookML Parameter | Purpose | Supported in Holistics | Holistics Equivalent & Implementation |
|-----------------|---------|----------------------|-----------------------------------|
| sql | Determines how the measure will be defined or calculated based on SQL queries | ✅ Yes | Via SQL `definition: @sql {{ user_id }};;` <br/> <br/> Or [AQL](/as-code/reference/aggregator-functions) `definition: @aql count(users.id)` |
|type| The aggregate function of Measure | ✅ Yes | If using **SQL**, Holistics supports: count, count distinct, sum, avg, max, min, median, stdev (sample standard deviation), stdevp (population standard deviation), var (sample variance), varp (population variance), custom (custom sql aggregation) <br/> <br/> Leave this empty if using [AQL](/as-code/reference/aggregator-functions). 
| hidden | Hide a measure in the Explore page | ✅ Yes | Via `hidden: true` |
| html | Format the value using HTML | ✔️ Partially | See [Holistics Actions](/docs/actions#defining-the-url-example), for example: `@aql concat('https://organization.zendesk.com/api/v2/tickets/', ticket.id);;` |
| value_format | Format the value of the measure | ✅ Yes | Via [Data Format](/as-code/data-format) |
| value_format_name | Reuse a format by defining a name for it | ✅ Yes | Via [AML Constant](/as-code/aml/constant) |
| alias | | ❌ No | No direct equivalent in Holistics |
| convert_tz | | ❌ No | Holistics supporots timezone at organization-level or dashboard-level but not at field-level, see [Timezone](/docs/datetimes/timezones) |
| drill_fields || ❌ No | No direct equivalent in Holistics |
| filters__all | | ❌ No | No direct equivalent in Holistics |
| group_label | | ❌ No | No direct equivalent in Holistics |
| label_from_parameter | | ❌ No | No direct equivalent in Holistics |
| list_field | | ❌ No | No direct equivalent in Holistics |
| links | | ❌ No | No direct equivalent in Holistics |
| group_item_label | | ❌ No | No direct equivalent in Holistics |
| percentile | | ❌ No | No direct equivalent in Holistics |
| required_access_grants | | ❌ No | No direct equivalent in Holistics |
| sql_distinct_key | | ❌ No | No direct equivalent in Holistics |
| view_label | | ❌ No | No direct equivalent in Holistics |
