---
title: "Explore (LookML to AMQL)"
description: "Learn how Looker Explore and Holistics Dataset are different on each other, and how to convert from Looker Explore to Holistics Dataset"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## High-level Comparison



## Detailed Comparison

| LookML Parameter | Purpose | Support | Holistics Equivalent & Implementation |
|-----------------|---------|----------------------|-----------------------------------|
| access_filter | apply user-specific data restrictions | ✅ | Holistics [Row-level Permission](/docs/access-control/row-level-permission) |
| always_filter | require users to include a certain set of filters that you define | ❌ | | 
| aggregate_table | create aggregate tables that will minimize the number of queries required for the large tables in your database | ✅ | Aggregated Awareness ([Pre-aggregate](/docs/aggregate-awareness/persistence)) |
| description | add information about the Explore to the UI, so users can get additional information while creating Explore queries | ✅ | Dataset description: `description: "your_description"` |
| always_join: [field-ref] | forces one or more joins to be included in the SQL that Looker generates, even if the user has not selected a field from that joined view | ❌ | | 
| cancel_grouping_fields: [field-ref] | stop Looker from adding a `GROUP BY` clause to the SQL that it generates. | ❌ | |
| case_sensitive | determines whether or not filters will be treated as case-sensitive on a given Explore | ❌ | |
| group_label | change the default organization of the [Explore menu](https://cloud.google.com/looker/docs/changing-explore-menu-and-field-picker). | ❌ | |
| extends | The extends parameter lets you build upon the content and settings from another Explore, using the other Explore as a starting point. | ✅ | Holistics [AML Extend](/as-code/aml/extend) |
| extension: required | flags an Explore as requiring extension, which means that the Explore cannot be used on its own. | ❌ | |
| from: view-ref | Determines the view that will define the fields of an Explore. <br/> <br/> If `from` is omitted, Looker will assume that the underlying view name is the same as the Explore name. | ❌ | Holistics doesn't have root model concept |
| fields: [field-ref] | specify which fields from an Explore are exposed in the Explore UI | ✅ | Holistics [Dataset Custom View](/docs/dataset-view) |
| final: yes or no | | | |
| hidden: yes or no | | | |
| join: identifier | define the join relationship between an Explore and a view | | |
| label | | | |
| query | | | |
| persist_for | modify the amount of time that cached query results are used for a given Explore | ❌ | |
| persist_with | Use `persist_with` under the `explore` parameter to specify a `datagroup` caching policy to use for that specific Explore. | ❌ | |
| required_access_grants: [access-grant-ref] | | | |
| sql_always_where: `sql-block ;;` | | | |
| sql_always_having: `sql-block ;;` | | | |
| sql_table_name: `sql-block ;;` | | | |
| tags: ["string"] | | | |
| view_label | | | |
| view_name: view-ref | | | |