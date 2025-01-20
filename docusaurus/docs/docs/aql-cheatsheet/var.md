# Name


var

## Type


Function

## Syntax


var(field)

## Description


Returns the variance (sample) of the column created by expression unless expression defines a column of lists, in which case returns the variance (sample) of each list.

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
    "code": "orders | var(orders.amount)",
    "result": "Sample variance of order amounts"
  },
  {
    "code": "products | var(products.price)",
    "result": "Sample variance of product prices"
  },
  {
    "code": "orders | filter(orders.country == 'USA') | var(orders.quantity)",
    "result": "Sample variance of order quantities in USA"
  },
  {
    "code": "employees | join(salaries, employees.id == salaries.employee_id) | var(salaries.amount)",
    "result": "Sample variance of salaries"
  },
  {
    "code": "orders | group_by(orders.region) | var(orders.amount)",
    "result": "Sample variance of order amounts per region"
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
    "description": "Field to compute sample variance."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Variance (sample)."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#var)
