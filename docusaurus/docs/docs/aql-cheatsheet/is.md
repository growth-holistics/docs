# Name


is

## Type


Function

## Syntax


is(field)

## Description


Evaluates the given statement and returns either True or False.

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
    "code": "orders | is(orders.shipped)",
    "result": "Returns true if orders are shipped."
  },
  {
    "code": "customers | is(customers.active)",
    "result": "Returns true if customers are active."
  },
  {
    "code": "products | is(products.featured)",
    "result": "Returns true if products are featured."
  },
  {
    "code": "employees | is(employees.permanent)",
    "result": "Returns true if employees are permanent."
  },
  {
    "code": "sales | is(sales.confirmed)",
    "result": "Returns true if sales are confirmed."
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
    "description": "Boolean field to evaluate."
  }
]
```

## Output

```json
{
  "type": "Boolean",
  "description": "True or False based on field evaluation."
}
```

## Learn more

[Learn more](/as-code/reference/logical-functions#is)
