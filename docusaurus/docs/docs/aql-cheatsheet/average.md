# Name


average

## Type


Function

## Syntax


average(field)

## Description


Averages the values of items in a group, not including NULL values.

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
    "code": "orders | average(orders.amount)",
    "result": "Average order amount"
  },
  {
    "code": "products | average(products.price)",
    "result": "Average product price"
  },
  {
    "code": "orders | filter(orders.country == 'USA') | average(orders.quantity)",
    "result": "Average quantity of orders in USA"
  },
  {
    "code": "employees | join(salaries, employees.id == salaries.employee_id) | average(salaries.amount)",
    "result": "Average salary"
  },
  {
    "code": "orders | group_by(orders.region) | average(orders.amount)",
    "result": "Average order amount per region"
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
    "description": "Field to average values."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Average value of items."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#average)
