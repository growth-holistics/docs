---
title: "Explore (LookML to AMQL)"
description: "Learn how Looker Explore and Holistics Dataset are different on each other, and how to convert from Looker Explore to Holistics Dataset"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## High-level Comparison

<Tabs defaultValue="looker"
values={[
  {label: "Looker Explore", value: 'looker'},
  {label: "Holistics Dataset", value: 'holistics'}
]}>

<TabItem value = "looker">

```tsx
connection: "demodb"

# include all the views
include: "*.view"


explore: ecommerce {

  view_name:  order_items

  join: products {
    type: left_outer
    sql_on: ${order_items.product_id} = ${products.id} ;;
    relationship: many_to_one
  }

  join: orders {
    type: left_outer
    sql_on: ${order_items.order_id} = ${orders.id} ;;
    relationship: many_to_one
  }

  join: merchants {
    type: left_outer
    sql_on: ${products.merchant_id} = ${merchants.id} ;;
    relationship: many_to_one
  }

  join: users {
    type: left_outer
    sql_on: ${orders.user_id} = ${users.id} ;;
    relationship: many_to_one
  }

}
```

</TabItem>

<TabItem value = "holistics">

```tsx
Dataset ecommerce {
  label: 'Ecommerce'
  description: "This is Dataset for AQL testing"

  data_source_name: "demodb"
  
  models: [
    orders,
    users,
    order_items,
    merchants,
    products,
  ]

  relationships: [
    relationship(orders.user_id > users.id, true),
    relationship(order_items.order_id > orders.id, true),
    relationship(order_items.product_id > products.id, true),
    relationship(products.merchant_id > merchants.id, true),
  ]

  owner: 'khai.to+demo4@holistics.io'
```

</TabItem>


</Tabs>

## Detailed Comparison

<div class="table-condensed" />

| LookML Parameter | Purpose | Support | Holistics Equivalent & Implementation |
|-----------------|---------|----------------------|-----------------------------------|
| **Structural Parameters** | | | |
| extends | The extends parameter lets you build upon the content and settings from another Explore, using the other Explore as a starting point. | ✅ | Holistics [AML Extend](/as-code/aml/extend) |
| extension: required | flags an Explore as requiring extension, which means that the Explore cannot be used on its own. | ✔️ <br/> (partial) | Holistics doesn't support this exact concept but we can rebuild this via [Function](/as-code/aml/func) |
| fields: [field-ref] | specify which fields from an Explore are exposed in the Explore UI | ✅ | Holistics [Dataset Custom View](/docs/dataset-view) |
| tags: ["string"] | Specifies text that can be passed to other applications | 🕑 <br/> Coming Soon | |
| **Display Parameters** | | | |
| description | add information about the Explore to the UI, so users can get additional information while creating Explore queries | ✅ | Dataset description: `description: "your_description"` |
| group_label | change the default organization of the [Explore menu](https://cloud.google.com/looker/docs/changing-explore-menu-and-field-picker). | ✔️ <br/> (partially) | Holistics doesn't have the exact concept, but users can manually organize the Dataset to appropriate folders in Reporting layer |
| hidden: yes or no | Hides an Explore from the Explore menu | ❌ | |
| label | Changes the way an Explore appears in the Explore menu | ✅ | Holistics Dataset Label: `label: "Your Dataset"` |
| query | Creates a predefined query for users to select in an Explore's Quick Start menu | ❌ | |
| view_label | Specifies how a group of fields from the Explore's base view will be labeled in the field picker | ❌ | |
| **Filter Parameters** | | | |
| access_filter | Adds user-specific filters to an Explore | ✅ | Holistics [Row-level Permission](/docs/access-control/row-level-permission) |
| always_filter | Adds filters a user can change, but not remove, to an Explore | ❌ | |
| case_sensitive | Specifies whether filters are case-sensitive for an Explore | ❌ | |
| sql_always_where: `sql-block ;;` | Inserts conditions into the query's **WHERE** clause that a user cannot change or remove for this Explore | ❌ | |
| sql_always_having: `sql-block ;;` | Inserts conditions into the query's **HAVING** clause that a user cannot change or remove for this Explore | ❌ | |
| **Join Parameters** | | | |
| always_join: [field-ref] | forces one or more joins to be included in the SQL that Looker generates, even if the user has not selected a field from that joined view | ❌ | |
| join: identifier | define the join relationship between an Explore and a view | ❌ | Holistics uses [relationship](/docs/relationships) instead of pre-defined joins |
| **Query Parameters** | | | |
| cancel_grouping_fields: [field-ref] | stop Looker from adding a `GROUP BY` clause to the SQL that it generates. | ❌ | |
| from: view-ref | Determines the view that will define the fields of an Explore. <br/> <br/> If `from` is omitted, Looker will assume that the underlying view name is the same as the Explore name. | ❌ | Holistics doesn't have root model concept |
| persist_for | modify the amount of time that cached query results are used for a given Explore | ❌ | |
| persist_with | Use `persist_with` under the `explore` parameter to specify a `datagroup` caching policy to use for that specific Explore. | ❌ | |
| required_access_grants: [access-grant-ref] | Limits access to the Explore to only users whose user attribute values match the access grants | ✔️ <br/> (partially) | Share Dataset with Explorers and Viewers to explore. <br/> Check our ["Dataset Sharing" document](/docs/datasets#share-dataset) |
| sql_table_name: `sql-block ;;` | Specifies the database table on which an Explore will be based | ❌ | |
| view_name: view-ref | Specifies the view on which an Explore will be based, and references the fields of that view by the view's name | ❌ | Holistics doesn't have root model concept |
| **Aggregate Table Parameters** | | | |
| aggregate_table | create aggregate tables that will minimize the number of queries required for the large tables in your database | ✅ | Aggregated Awareness ([Pre-aggregate](/docs/aggregate-awareness/quick-start#define-the-pre-aggregate)) |
| **Refinement Parameters** | | | |  
| final: yes or no | Indicates that the current refinement is the final refinement allowed for the Explore. | ❌ | |