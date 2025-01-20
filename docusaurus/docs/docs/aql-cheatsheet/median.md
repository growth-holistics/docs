# Name


median

## Type


Function

## Syntax


median(field)

## Description


Computes the median of an expression, which is the value that the values in the expression are below 50% of the time.

## Tags

```js
[
  "Aggregation Function"
]
```

## Examples

```json
[
  {
    "code": "orders | median(orders.amount)",
    "result": "Median order amount"
  },
  {
    "code": "products | median(products.price)",
    "result": "Median product price"
  },
  {
    "code": "orders | filter(orders.country == 'USA') | median(orders.quantity)",
    "result": "Median order quantity in USA"
  },
  {
    "code": "employees | join(salaries, employees.id == salaries.employee_id) | median(salaries.amount)",
    "result": "Median salary"
  },
  {
    "code": "orders | group_by(orders.region) | median(orders.amount)",
    "result": "Median order amount per region"
  }
]
```

## Inputs

```json
[
  {
    "name": "field",
    "required": true,
    "type": "field",
    "description": "Field to compute median value."
  }
]
```

## Output

```json
{
  "type": "Vary",
  "description": "Median value."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#median)
