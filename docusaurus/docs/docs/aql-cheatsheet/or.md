# Name


or

## Type


Function

## Syntax


or(condition1, condition2, [,...])

## Description


Compares two or more Booleans as expression and returns true when at least one condition is true.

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
    "code": "orders | or(orders.status == 'pending', orders.amount > 200)",
    "result": "Returns true if status is 'pending' or amount is over 200."
  },
  {
    "code": "customers | or(customers.city == 'New York', customers.age < 25)",
    "result": "Returns true if city is New York or age is below 25."
  },
  {
    "code": "products | or(products.on_sale, products.category == 'Home')",
    "result": "Returns true if the product is on sale or in Home category."
  },
  {
    "code": "employees | or(employees.role == 'Intern', employees.years_of_service < 1)",
    "result": "Returns true if role is Intern or years of service is below 1."
  },
  {
    "code": "sales | or(sales.amount > 500, sales.region == 'West', sales.date < '2023-01-01')",
    "result": "Returns true for sales over 500, or in West region, or before 2023-01-01."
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
  "description": "True if at least one condition is true."
}
```

## Learn more

[Learn more](/as-code/reference/logical-functions#or)
