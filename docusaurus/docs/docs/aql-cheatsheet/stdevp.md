# Name


stdevp

## Type


Function

## Syntax


stdevp(field)

## Description


Returns the standard deviation (population) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (population) of each list.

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
    "code": "orders | stdevp(orders.amount)",
    "result": "Population standard deviation of order amounts"
  },
  {
    "code": "products | stdevp(products.price)",
    "result": "Population standard deviation of product prices"
  },
  {
    "code": "orders | filter(orders.country == 'USA') | stdevp(orders.quantity)",
    "result": "Population standard deviation of order quantities in USA"
  },
  {
    "code": "employees | join(salaries, employees.id == salaries.employee_id) | stdevp(salaries.amount)",
    "result": "Population standard deviation of salaries"
  },
  {
    "code": "orders | group_by(orders.region) | stdevp(orders.amount)",
    "result": "Population standard deviation of order amounts per region"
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
    "description": "Field to compute population standard deviation."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Standard deviation (population)."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#stdevp)
