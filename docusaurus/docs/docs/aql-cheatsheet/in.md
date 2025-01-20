# Name


in

## Type


Function

## Syntax


in(field, value1, value2, [,...])

## Description


Takes a field expression and a list of values. Returns true if that list of values contains the value of that field expression.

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
    "code": "orders | in(orders.status, 'pending', 'completed')",
    "result": "Returns true if status is 'pending' or 'completed'."
  },
  {
    "code": "customers | in(customers.city, 'New York', 'Los Angeles')",
    "result": "Returns true if city is New York or Los Angeles."
  },
  {
    "code": "products | in(products.category, 'Electronics', 'Furniture')",
    "result": "Returns true if category is Electronics or Furniture."
  },
  {
    "code": "employees | in(employees.role, 'Manager', 'Engineer')",
    "result": "Returns true if role is Manager or Engineer."
  },
  {
    "code": "sales | in(sales.region, 'East', 'West', 'North')",
    "result": "Returns true if region is East, West or North."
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
    "description": "Field for which values should be checked."
  },
  {
    "name": "value1",
    "required": true,
    "type": "value",
    "description": "First value to check against."
  },
  {
    "name": "value2",
    "required": false,
    "type": "value",
    "description": "Additional values to check against."
  }
]
```

## Output

```json
{
  "type": "Boolean",
  "description": "True if field value is in the list of values."
}
```

## Learn more

[Learn more](/as-code/reference/logical-functions#in)
