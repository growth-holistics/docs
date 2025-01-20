# Name


sum

## Type


Function

## Syntax


sum(field)

## Description


Sums the total number of items in a group, not including NULL values.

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
    "code": "orders | sum(orders.amount)",
    "result": "Total order amount"
  },
  {
    "code": "products | sum(products.price)",
    "result": "Total product prices"
  },
  {
    "code": "orders | filter(orders.country == 'USA') | sum(orders.quantity)",
    "result": "Total quantity of orders in USA"
  },
  {
    "code": "employees | join(salaries, employees.id == salaries.employee_id) | sum(salaries.amount)",
    "result": "Total salary amount"
  },
  {
    "code": "orders | group_by(orders.region) | sum(orders.amount)",
    "result": "Total order amount per region"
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
    "description": "Field to sum values."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Sum of values."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#sum)
