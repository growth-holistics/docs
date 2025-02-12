---
title: "Looker Measure vs Holistics Measure"
description: "Learn how Looker Measure and Holistics Measure are different on each other, and how to convert from Looker measure to Holistics measure"
---

## LookML Measure vs Holistics Measure

| LookML Parameter | Purpose | Supported in Holistics | Holistics Equivalent & Implementation |
|-----------------|---------|----------------------|-----------------------------------|
| sql | Determines how the measure will be defined or calculated based on SQL queries | ✅ Yes | Via SQL `definition: @sql {{ user_id }};;` <br/> <br/> Or [AQL](https://docs.holistics.io/as-code/reference/aggregator-functions) `definition: @aql count(users.id)` |
|type| The aggregate function of Measure | ✅ Yes | If using **SQL**, Holistics supports: count, count distinct, sum, avg, max, min, median, stdev (sample standard deviation), stdevp (population standard deviation), var (sample variance), varp (population variance), custom (custom sql aggregation) <br/> <br/> Leave this empty if using [AQL](https://docs.holistics.io/as-code/reference/aggregator-functions). 
| hidden | Hide a measure in the Explore page | ✅ Yes | Via `hidden: true` |
| html | Format the value using HTML | ✔️ Partially | See [Holistics Actions](https://docs.holistics.io/docs/actions#defining-the-url-example), for example: `@aql concat('https://organization.zendesk.com/api/v2/tickets/', ticket.id);;` |
| value_format | Format the value of the measure | ✅ Yes | Via [Data Format](https://docs.holistics.io/as-code/data-format) |
| value_format_name | Reuse a format by defining a name for it | ✅ Yes | Via [AML Constant](https://docs.holistics.io/as-code/aml/constant) |
| alias | | ❌ No | No direct equivalent in Holistics |
| convert_tz | | ❌ No | Holistics supporots timezone at organization-level or dashboard-level but not at field-level, see [Timezone](https://docs.holistics.io/docs/datetimes/timezones) |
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
