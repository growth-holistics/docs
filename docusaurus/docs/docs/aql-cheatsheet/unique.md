# Name


unique

## Type


Function

## Syntax


unique(table, field1, [field2, ...])

## Description


Returns the unique values of the specified field(s).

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
    "code": "customer_data | unique(customer_data.country)",
    "result": "Returns unique countries from the 'customer_data' model."
  },
  {
    "code": "product_catalog | unique(product_catalog.category, product_catalog.brand)",
    "result": "Returns unique combinations of 'category' and 'brand'."
  },
  {
    "code": "order_data | filter(order_data.status == 'shipped') | unique(order_data.product_id)",
    "result": "Filters shipped orders, then retrieves unique product IDs."
  },
  {
    "code": "sales_data | group(sales_data.year) | unique(sales_data.year)",
    "result": "Groups by 'year', then retrieves unique years."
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
    "description": "The input table expression to retrieve unique values from."
  },
  {
    "name": "field1",
    "required": true,
    "type": "field",
    "description": "The field to get unique values from."
  },
  {
    "name": "[field2, ...]",
    "required": false,
    "type": "field",
    "description": "Additional fields to get unique values from."
  }
]
```

## Output

```json
{
  "type": "table",
  "description": "Returns a table with unique values of the specified fields."
}
```

## Learn more

[Learn more](/as-code/reference/unique)
