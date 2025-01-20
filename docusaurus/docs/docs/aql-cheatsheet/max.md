# Name


max

## Type


Function

## Syntax


max(field)

## Description


Computes the item in the group with the largest numeric value.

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
    "code": "orders | max(orders.amount)",
    "result": "Maximum order amount"
  },
  {
    "code": "products | max(products.price)",
    "result": "Maximum product price"
  },
  {
    "code": "orders | filter(orders.country == 'USA') | max(orders.quantity)",
    "result": "Maximum order quantity in USA"
  },
  {
    "code": "employees | join(salaries, employees.id == salaries.employee_id) | max(salaries.amount)",
    "result": "Maximum salary"
  },
  {
    "code": "orders | group_by(orders.region) | max(orders.amount)",
    "result": "Maximum order amount per region"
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
    "description": "Field to determine maximum value."
  }
]
```

## Output

```json
{
  "type": "Vary",
  "description": "Largest numeric value."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#max)
