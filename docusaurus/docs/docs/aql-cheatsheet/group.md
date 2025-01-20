# Name


group

## Type


Function

## Syntax


group(table, field1, [field2, ...])

## Description


Groups the result set by the specified field(s).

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
    "code": "sales_data | group(sales_data.region)",
    "result": "Groups the sales data by the 'region' field."
  },
  {
    "code": "sales_data | group(sales_data.region, sales_data.category)",
    "result": "Groups the sales data by 'region' and 'category' fields."
  },
  {
    "code": "sales_summary | select(sales_summary.month, sales_summary.sales) | group(sales_summary.month)",
    "result": "Selects 'month' and 'sales', then groups by 'month'."
  },
  {
    "code": "customer_orders | filter(customer_orders.amount > 500) | group(customer_orders.customer_id)",
    "result": "Filters orders greater than 500, and groups by 'customer_id'."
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
    "description": "The input table expression to group."
  },
  {
    "name": "field1",
    "required": true,
    "type": "field",
    "description": "The first field to group by."
  },
  {
    "name": "[field2, ...]",
    "required": false,
    "type": "field",
    "description": "Additional fields to group by."
  }
]
```

## Output

```json
{
  "type": "table",
  "description": "Returns a table grouped by the specified fields."
}
```

## Learn more

[Learn more](/as-code/reference/group)
