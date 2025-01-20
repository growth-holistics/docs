# Name


stdev

## Type


Function

## Syntax


stdev(field)

## Description


Returns the standard deviation (sample) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (sample) of each list.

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
    "code": "orders | stdev(orders.amount)",
    "result": "Standard deviation of order amounts"
  },
  {
    "code": "products | stdev(products.price)",
    "result": "Standard deviation of product prices"
  },
  {
    "code": "orders | filter(orders.country == 'USA') | stdev(orders.quantity)",
    "result": "Standard deviation of order quantities in USA"
  },
  {
    "code": "employees | join(salaries, employees.id == salaries.employee_id) | stdev(salaries.amount)",
    "result": "Standard deviation of salaries"
  },
  {
    "code": "orders | group_by(orders.region) | stdev(orders.amount)",
    "result": "Standard deviation of order amounts per region"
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
    "description": "Field to compute sample standard deviation."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Standard deviation (sample)."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#stdev)
