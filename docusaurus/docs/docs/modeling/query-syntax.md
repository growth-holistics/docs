---
title: "Model Field Expression"
---
<!-- Deprecated -->

<head>
  <meta name="robots" content="noindex, nofollow" />
</head>

<!-- Merged content into Query Models, AML Query Models and AML Fields docs -->

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Holistics Expression](/docs/expression/intro.md)
:::

## Syntaxes

While Holistics uses SQL as our underlying, final query language, we extend SQL to add our own little language on top. This page talks about the different syntax we put on top of SQL, and how they will be translated back to SQL.


### Querying Models & Fields

In SQL queries (mostly [Query Models](/docs/query-models.md)), instead of querying physical tables, you can query the model instead using this syntax.

<table>
  <thead>
    <th>Action</th>
    <th>Syntax</th>
  </thead>
  <tbody>
    <tr>
      <td><p>Refer to a model</p></td>
      <td><p><code>&#123;&#123; #model_name }}</code></p></td>
    </tr>
    <tr>
      <td><p>Refer to a model (with alias)</p></td>
      <td>
        <p>
          <code>\{\{ #model_name alias \}\}</code>
          <br/>
          (place alias inside the curly brackets)
        </p>
      </td>
    </tr>
    <tr>
      <td>
        <p>Refer to a field (dimension or measure)</p>
      </td>
      <td>
        <p>
          <code>\{\{ #model_name.field_name \}\}</code><br/>
          <code>\{\{ #alias.field_name \}\}</code>
        </p>
      </td>
    </tr>
    <tr>
      <td>
        Get all fields
      </td>
      <td>
        <p>
          <code>\{\{ #model_name.* \}\}</code><br/>
          <code>\{\{ #alias.* \}\}</code>
        </p>
      </td>
    </tr>
  </tbody>
</table>

```sql
with val as (
  select
    {{ #oi.order_id }}
    , {{ #oi.quantity }} * {{ #p.price }} as total_value
  from {{#ecommerce_order_items oi}}
  left join {{#ecommerce_products p}} on {{ #oi.product_id }} = {{ #p.id }}
)

select
  {{ #o.* }}
  , val.total_value
from {{#ecommerce_orders o}}
left join val on {{ #o.id }} = val.order_id
```

Behind the scenes, our query engine will parse the syntaxes into a full, valid SQL query to run against your database. Referred models will be turned into CTEs or a persisted table (if persistence is turned on). Referred custom fields/measures will be turned into the full formula.

It is **recommended** that you use models all the time for consistency and ensure dependency between SQL models.


### `{{#THIS.field}}` syntax usage

:::info
This syntax is only available in Holistics 3.0.
:::

When defining custom dimensions or measures, to refer to a dimension or measure in the same model, the syntax is: `{{ #THIS.field_name }}` or `{{ #THIS.measure_name }}`.

`THIS` keyword is an alias to refer to the current model.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/modeling/syntax/model-field.png" width="912" height="591" />

### `{{#SOURCE.column_name}}` syntax usage

:::info
This syntax is mostly used to create [4.0 Field definitions](/reference/aml/field).
:::

`{{ #SOURCE.column_name }}` references a column in the table that is connected to the table model you’re working on.

`SOURCE` keyword is an alias to refer to the current table underlying the model.

```json
// AML Syntax
dimension email {
  label: 'email
  type: 'text'
  // refer to the email column in your underlying table
  definition: @sql {{#SOURCE.email}};;
}
```

## Using model syntax for better query performance

When you are selecting from a [Table Model](/docs/table-models.md), or a persisted [Query Model](/docs/query-models.md), if you use Holistics's field reference syntax, Holistics will be able to select only the necessary fields to be inserted into the CTE.
If normal SQL syntax is used, the engine will need to insert **all the fields in the base table** into the CTE.

For example, selecting from a Table Model created from a table with more than 20 fields, using normal SQL syntax:

```sql
select
  id
  , name
  , property_type
  , room_type
from {{#homestay_listings}}
```

The resulting query will include all the fields:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/944fc06-Selection_248.png" width="928" height="676" />

If you use Holistics's syntax:

```sql
select
  {{#l.id}}
  , {{#l.name}}
  , {{#l.property_type}}
  , {{#l.room_type}}
from {{#homestay_listings l}}
```

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/205ede4-Selection_249.png" width="875" height="358" />

This is particularly important when you query from "fat tables" with large number of columns (like Snowplow event tables).
