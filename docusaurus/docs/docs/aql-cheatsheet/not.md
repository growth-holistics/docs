# Name


not

## Type


Function

## Syntax


not(field)

## Description


Takes a single Boolean as an argument and inverts it.

## Tags

```js
[
  "Logical Function"
]
```

## Examples

```json
[
  {
    "code": "orders | not(orders.completed)",
    "result": "Inverts the completed status of orders."
  },
  {
    "code": "customers | not(customers.vip)",
    "result": "Inverts the VIP status of customers."
  },
  {
    "code": "products | not(products.available)",
    "result": "Inverts the availability of products."
  },
  {
    "code": "employees | not(employees.active)",
    "result": "Inverts the active status of employees."
  },
  {
    "code": "sales | not(sales.valid)",
    "result": "Inverts the validity of sales."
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
    "description": "Boolean field to invert."
  }
]
```

## Output

```json
{
  "type": "Boolean",
  "description": "Inverted Boolean value."
}
```

## Learn more

[Learn more](/as-code/reference/logical-functions#not)
