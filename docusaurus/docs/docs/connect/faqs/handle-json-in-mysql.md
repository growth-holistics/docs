---
title: 'Handle JSON type in MySQL'
description: "How to extract nested fields and flatten JSON arrays from MySQL into Holistics models and datasets"
---

## Question

I've connected my MySQL data source, and some tables have a JSON column with nested objects or arrays. Holistics picks up the column, but the nested fields don't show up as dimensions I can use.

## Answer

Holistics sees a JSON column as a single field, so the nested fields inside it don't show up as dimensions on their own. What you do next depends on the shape of the value:

- **Object or scalar** (e.g. `{"id": 101, "name": "Alice"}`) - one value per row, so you can pull each field out as its own dimension using a JSON path.
- **Array** (e.g. `[{"product_id": "P001"}, {"product_id": "P002"}]`) - many values per row, so you have to flatten the array into its own table first, one row per element.

### Objects: extract as dimensions

For a value like `{"id": 101, "address": {"city": "Hanoi"}}`, use MySQL's JSON path operators to pull fields out:

- `->>` returns the value as unquoted text - use this for string fields.
- `->` returns the value in JSON form - use this for booleans and numbers, or when you want to chain further paths (e.g. `customer -> '$.address' ->> '$.city'`).

You can either add dimensions in your model definition:

```aml
dimension customer_id {
  label: 'Customer ID'
  type: 'number'
  // highlight-next-line
  definition: @sql {{ #SOURCE.customer }} -> '$.id' ;;
}

dimension customer_name {
  label: 'Customer Name'
  type: 'text'
  // highlight-next-line
  definition: @sql {{ #SOURCE.customer }} ->> '$.name' ;;
}

dimension is_vip {
  label: 'Is VIP'
  type: 'truefalse'
  // highlight-next-line
  definition: @sql {{ #SOURCE.customer }} -> '$.vip' ;;
}
```

Or extract ad-hoc in a dataset using a [SQL passthrough function](/as-code/reference/sql-passthrough-functions) with `JSON_VALUE`:

```aml
sql_number('JSON_VALUE', customer_orders.customer, '$.id')
sql_text('JSON_VALUE', customer_orders.customer, '$.name')
sql_truefalse('JSON_VALUE', customer_orders.customer, '$.vip')
```

The video below walks through the workflow of adding a SQL passthrough field inside a dataset:

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/26KXoCWKtUQ" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

:::note Syntax in the video
The demo uses PostgreSQL syntax (`jsonb_extract_path_text`). On MySQL, swap that for `JSON_VALUE` as shown above.
:::

### Arrays: flatten first

For a value like `items: [{"product_id": "P001", "quantity": 1}, {"product_id": "P002", "quantity": 2}, ...]`, a single row can't hold the array as a dimension. Unnest it into one row per element with `JSON_TABLE`:

```sql
SELECT
  co.id AS order_id,
  co.order_date,
  i.product_id,
  i.product_name,
  i.quantity,
  i.price
FROM customer_orders co
CROSS JOIN JSON_TABLE(
  co.items,
  '$[*]' COLUMNS (
    product_id   VARCHAR(20)    PATH '$.product_id',
    product_name VARCHAR(100)   PATH '$.name',
    quantity     INT            PATH '$.quantity',
    price        DECIMAL(10, 2) PATH '$.price'
  )
) AS i;
```

Run this either as a view on the MySQL side or as the [query model](/docs/query-models) inside a Holistics. Either way the flattened output can be modeled and joined back to `customer_orders` on `order_id`.

:::info MySQL version notes
- **`JSON_VALUE`** requires MySQL 8.0.21+. On older versions, use `JSON_EXTRACT` instead — but note it returns values in JSON form, so string values come back with their surrounding quotes (e.g. `"Alice"` instead of `Alice`). Wrap it in `JSON_UNQUOTE` to strip them: `sql_text('JSON_UNQUOTE', sql_text('JSON_EXTRACT', customer_orders.customer, '$.name'))`.
- **`JSON_TABLE`** requires MySQL 8.0+. On older versions, flatten arrays manually using `JSON_EXTRACT` + `JSON_LENGTH`.
:::
