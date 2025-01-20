# Name


min

## Type


Function

## Syntax


min(field)

## Description


Computes the item in the group with the smallest numeric value.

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
    "code": "orders | min(orders.amount)",
    "result": "Minimum order amount"
  },
  {
    "code": "products | min(products.price)",
    "result": "Minimum product price"
  },
  {
    "code": "orders | filter(orders.country == 'USA') | min(orders.quantity)",
    "result": "Minimum order quantity in USA"
  },
  {
    "code": "employees | join(salaries, employees.id == salaries.employee_id) | min(salaries.amount)",
    "result": "Minimum salary"
  },
  {
    "code": "orders | group_by(orders.region) | min(orders.amount)",
    "result": "Minimum order amount per region"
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
    "description": "Field to determine minimum value."
  }
]
```

## Output

```json
{
  "type": "Vary",
  "description": "Smallest numeric value."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#min)
