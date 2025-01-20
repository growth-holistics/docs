# Name


select

## Type


Function

## Syntax


select(table, field1, [field2, ...])

## Description


Selects the specified fields to be included in the query result.

## Tags

```js
[
  "Table Function"
]
```

## Examples

```json
[
  {
    "code": "sales_data | select(sales_data.date)",
    "result": "Selects the 'date' field from the 'sales_data' model."
  },
  {
    "code": "sales_data | select(sales_data.date, sales_data.amount)",
    "result": "Selects 'date' and 'amount' fields from the 'sales_data' model."
  },
  {
    "code": "customer_data | filter(customer_data.age > 30) | select(customer_data.name, customer_data.email)",
    "result": "Filters customers older than 30, and selects 'name' and 'email' fields."
  },
  {
    "code": "order_data | group(order_data.product_id) | select(order_data.product_id, order_data.total_sales)",
    "result": "Groups by 'product_id' and selects 'product_id' and 'total_sales' fields."
  }
]
```

## Inputs

```json
[
  {
    "name": "table",
    "required": true,
    "type": "table",
    "description": "The input table expression to query from."
  },
  {
    "name": "field1",
    "required": true,
    "type": "field",
    "description": "The first field to select from the table."
  },
  {
    "name": "[field2, ...]",
    "required": false,
    "type": "field",
    "description": "Additional fields to select from the table."
  }
]
```

## Output

```json
{
  "type": "table",
  "description": "Returns a table with only the specified fields."
}
```

## Learn more

[Learn more](/as-code/reference/select)
