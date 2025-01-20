# Name


and

## Type


Function

## Syntax


and(condition1, condition2, [,...])

## Description


Compares between two or more Booleans as expression and returns true when all conditions are true.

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
    "code": "orders | and(orders.status == 'completed', orders.amount > 100)",
    "result": "Returns true if status is 'completed' and amount is greater than 100."
  },
  {
    "code": "customers | and(customers.age > 30, customers.country == 'USA')",
    "result": "Returns true if age is over 30 and country is USA."
  },
  {
    "code": "products | and(products.in_stock, products.category == 'Electronics')",
    "result": "Returns true if product is in stock and category is Electronics."
  },
  {
    "code": "employees | and(employees.salary > 50000, employees.years_of_service > 10)",
    "result": "Returns true if salary is more than 50000 and years of service is over 10."
  },
  {
    "code": "sales | and(sales.amount > 200, sales.region == 'East', sales.date > '2023-01-01')",
    "result": "Returns true for sales over 200 in East region after 2023-01-01."
  }
]
```

## Inputs

```json
[
  {
    "name": "condition1",
    "required": true,
    "type": "condition",
    "description": "First condition to evaluate."
  },
  {
    "name": "condition2",
    "required": true,
    "type": "condition",
    "description": "Additional condition(s) to evaluate."
  }
]
```

## Output

```json
{
  "type": "Boolean",
  "description": "True if all conditions are true."
}
```

## Learn more

[Learn more](/as-code/reference/logical-functions#and)
