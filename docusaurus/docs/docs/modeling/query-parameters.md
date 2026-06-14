---
title: "Dynamic Query Model"
description: "Query Parameters allow passing user inputs directly into modeling layer (model's SQL) at runtime. This enables analysts to build more flexible and powerful reports."
slug: /docs/query-parameters
---

:::tip knowledge checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Query Model](/docs/query-models)
- [Parameter Fields](/docs/modeling/param-fields)
:::

## Introduction

<VideoPlayer src="https://cdn.holistics.io/docs/query-param/QueryParam-vid.mp4" />

By default, when you filter data when exploring a data model via the Exploration UI or via a Dashboard, what happens behind the scene is as follows:

1. Your model is compiled into a full SQL statement. 
2. The SQL is run against your database and returns a result set
3. The filtering condition is applied **on the result set**, and the final result is displayed to you.

However, there are cases in which you require the filtering condition to be **included in the model's SQL in step 1** instead of being applied only in step 3. 

## Example use cases

- To draw a histogram representing the revenue distribution of customers from city X, you will need to calculate revenues of customers from city X first, and then have a second aggregation to group their revenue values into various bins and calculate bin size. The filter condition `WHERE city = 'X'` needs to be included in the first aggregation.

- In an international company, to calculate and display monetary values (like revenue) in different currencies, it is intuitive to allow end-users to freely insert exchange rate into the calculation from the familiar dashboard interface. With only static SQL, you will need to aggregate the revenue into one currency and then cross-join the result with an exchange rates table to intentionally create a "fan-out" situation. This is often a computationally expensive operation.

These complex analytics use cases can now be solved efficiently with Holistics's **Query Parameters** feature.

## How it works

For example, you have an `order_items_aggr` model which counts how many orders have a certain number of items:

<Tabs defaultValue="queryparam"
values={[
  {label: "With Query Parameter", value: 'queryparam'},
  {label: "No Query Parameter", value: 'default'},
]}>

<TabItem value="default">

```aml title=order_items_aggr.model.aml
Model order_items_aggr {
  ...
  query: @sql
    with aggr as (
      select
        oi.order_id
        , count(*) as items_count
      from ecommerce.order_items  oi
      left join ecommerce.orders o on oi.order_id = o.id
      
      group by 1
    )

    select
      items_count
      , count(*) as orders_count
    from aggr
    group by 1
  ;;
}
```
</TabItem>

<TabItem value="queryparam">

```aml title=order_items_aggr.model.aml
Model order_items_aggr {
  ...
  query: @sql
    with aggr as (
      select
        oi.order_id
        , count(*) as items_count
      from ecommerce.order_items  oi
      left join ecommerce.orders o on oi.order_id = o.id
      // highlight-next-line
      where {% filter(order_date_param) %} o.created_at {% end %}
      group by 1
    )

    select
      items_count
      , count(*) as orders_count
    from aggr
    group by 1
  ;;

  // Query param declaration
  param order_date_param {
    label: 'Order Created At'
    type: 'datetime'
  }
}
```
</TabItem>
</Tabs>

If you only want to check orders created on the date `'2024-10-01'`, by default this is not possible because the final model does not have an "Order Created At" field to filter on. With Query Parameters, you can insert the filter condition inside the SQL:

<Tabs defaultValue="queryparam"
values={[
  {label: "With Query Parameter", value: 'queryparam'},
  {label: "No Query Parameter", value: 'default'},
]}>

<TabItem value="default">

```sql
# order_items_aggr model
with order_items_aggr as (
  with aggr as (
      select
        oi.order_id
        , count(*) as items_count
      from ecommerce.order_items  oi
      left join ecommerce.orders o on oi.order_id = o.id
      


      group by 1
    )

    select
      items_count
      , count(*) as orders_count
    from aggr
    group by 1 
)

select
  items_count,
  orders_count
from order_items_aggr 
# Not possible to filter orders by date
```

</TabItem>

<TabItem value="queryparam">

```sql
# order_items_aggr model
with order_items_aggr as (
  with aggr as (
      select
        oi.order_id
        , count(*) as items_count
      from ecommerce.order_items  oi
      left join ecommerce.orders o on oi.order_id = o.id
      
      # date filter from dashboard is applied INSIDE of the CTE
      // highlight-next-line
      where date(o.created_at) = '2024-10-01'
      group by 1
    )

    select
      items_count
      , count(*) as orders_count
    from aggr
    group by 1 
)

select
  items_count,
  orders_count
from order_items_aggr 

```

</TabItem>
</Tabs>

In the following section, we will walk you through the steps to set up and use query parameters.

## Set up 

To use Query Parameters in your analytics setup, you need to declare it in the Query Model first, and then (optionally) link your dashboard filters to the Query Parameters.

### 1. Declare Query Parameters in Query Model

To use Query Parameters in a Query Model, you will need to:
1. Declare the parameters in the model definition with `param` parameter
2. Incorporate the query parameter in the main SQL using the `{% filter(param) %} column_name {% end %}` expression as "placeholder" for the incoming filter.

In the example above, we have the following model definition:

```aml title=order_items_aggr.model.aml
Model order_items_aggr {
  ...
  // Query param declaration
  param order_date_param {
    label: 'Order Created At'
    type: 'datetime'
  }

  query: @sql
    with aggr as (
      select
        oi.order_id
        , count(*) as items_count
      from ecommerce.order_items  oi
      left join ecommerce.orders o on oi.order_id = o.id

      // Placeholder for end-user filter
      // highlight-next-line
      where {% filter(order_date_param) %} o.created_at {% end %}
      group by 1
    )

    select
      items_count
      , count(*) as orders_count
    from aggr
    group by 1
  ;;
}
```

When you include your model in a dataset, you will see the parameter appears under the **Fields** list. You can drag it into the **Conditions** area, and use it similarly to how you use a filter with normal fields.

<VideoPlayer src="https://cdn.holistics.io/docs/query-param/query-param-setup.mp4" />


:::tip
The full list of Query Model's parameters is documented in the [AML Models - Query Model](https://docs.holistics.io/reference/aml/query-model) reference page.
:::

### 2. Link Dashboard Filters to Query Parameters

If you need to interact with a Query Parameter from a dashboard, the process is similar to how you create a filter from a dataset field:

<VideoPlayer src="https://cdn.holistics.io/docs/query-param/query-param-dashboard-filter.mp4" />


<!-- TODO: By default users need to manually input query param values. If you want users to be able to select from some pre-defined values, you can map a filter to a Query Parameter as follows: -->


<!-- TODO: Rephrase these parts if necessary 

### Behavior of `{% filter %}` is currently optional

### Multiple filter values is automatically handled
-->

## Advanced use cases

### I. Access the direct value of a query parameter

Query Parameters in Holistics support two different syntaxes for accessing parameter values, each serving different use cases:

<div class="table-condensed" />

|        | Filter Syntax | Direct Value Syntax |
|--------|---------------|------------------|
| Syntax | `{% filter(param) %} column_name {% end %}`| `{{ param }}` |
| Use Cases | - Best for standard filtering operations<br/>- Handle multiple filter values automatically<br/>- Skip filtering when no value is provided | - Perform custom calculations with the parameter value<br/>- Create complex SQL conditions<br/>- Have full control over how the value is used |


#### Example: Date Range Filtering

Let's modify our previous example to use direct parameter values for a custom date range filter:

```aml title=order_items_aggr.model.aml
Model order_items_aggr {
  ...
  param order_start_date {
    label: 'Order Start Date'
    type: 'date'
  }

  param order_end_date {
    label: 'Order End Date'
    type: 'date'
  }

  query: @sql
    with aggr as (
      select
        oi.order_id
        , count(*) as items_count
      from ecommerce.order_items  oi
      left join ecommerce.orders o on oi.order_id = o.id

      // Using direct parameter values for custom date range logic
      // highlight-next-line
      where o.created_at > {{ order_start_date }}
      // highlight-next-line
        and o.created_at < {{ order_end_date }}
      group by 1
    )

    select
      items_count
      , count(*) as orders_count
    from aggr
    group by 1
  ;;
}
```

This generates the following SQL (omitted for brevity):

```sql
where o.created_at > '2024-01-01'
  and o.created_at < '2025-01-02'
```

:::caution Considerations
When using the Direct Value Syntax:
- You must provide default values in the dashboard filter to handle cases where no value is selected, otherwise the SQL will break.
- Only the first value will be used if multiple values are provided in the filter
:::


