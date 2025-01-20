# Name


filter

## Type


Function

## Syntax


filter(table, condition1, [condition2, ...])

## Description


Filters the result set to include only rows that satisfy the specified conditions.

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
    "code": "sales_data | filter(sales_data.amount > 1000)",
    "result": "Filters the sales data to include only records where the amount is greater than 1000."
  },
  {
    "code": "employee_data | filter(employee_data.department == 'HR', employee_data.age > 30)",
    "result": "Filters employees who are in HR department and older than 30 years."
  },
  {
    "code": "product_data | select(product_data.product_id, product_data.price) | filter(product_data.price < 50)",
    "result": "Selects 'product_id' and 'price', then filters products with price less than 50."
  },
  {
    "code": "visit_data | group(visit_data.date) | filter(visit_data.count > 100)",
    "result": "Groups by 'date', then filters for dates with more than 100 visits."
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
    "description": "The input table expression to filter."
  },
  {
    "name": "condition1",
    "required": true,
    "type": "condition",
    "description": "The first condition to apply in the filter."
  },
  {
    "name": "[condition2, ...]",
    "required": false,
    "type": "condition",
    "description": "Additional filter conditions."
  }
]
```

## Output

```json
{
  "type": "table",
  "description": "Returns a table with rows that satisfy the filter conditions."
}
```

## Learn more

[Learn more](/as-code/reference/filter)
