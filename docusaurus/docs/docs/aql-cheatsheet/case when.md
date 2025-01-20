# Name


case when

## Type


Function

## Syntax


case(when: condition, then: value, else: value)

## Description


Goes through conditions and returns a value when the first condition is met (like an IF-THEN-ELSE statement).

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
    "code": "orders | case(when: orders.status == 'completed', then: 'Complete', else: 'Incomplete')",
    "result": "Returns 'Complete' if status is 'completed'."
  },
  {
    "code": "orders | case(when: orders.amount > 100, then: 'High', else: 'Low')",
    "result": "Returns 'High' if amount is greater than 100."
  },
  {
    "code": "customers | case(when: customers.age >= 18, then: 'Adult', else: 'Minor')",
    "result": "Categorizes customers as 'Adult' or 'Minor'."
  },
  {
    "code": "sales | case(when: sales.region == 'North' && sales.amount > 500, then: 'Top', else: 'Standard')",
    "result": "Categorizes sales as 'Top' based on region and amount."
  },
  {
    "code": "employees | case(when: employees.role == 'Manager', then: employees.salary * 1.1, else: employees.salary)",
    "result": "Gives a 10% raise to Managers."
  }
]
```

## Inputs

```json
[
  {
    "name": "condition",
    "required": true,
    "type": "condition",
    "description": "Condition to evaluate."
  },
  {
    "name": "value",
    "required": true,
    "type": "value",
    "description": "Value if condition is met."
  },
  {
    "name": "value",
    "required": false,
    "type": "value",
    "description": "Value if condition is not met."
  }
]
```

## Output

```json
{
  "type": "Vary",
  "description": "Returns value based on condition."
}
```

## Learn more

[Learn more](/as-code/reference/logical-functions#case-when)
