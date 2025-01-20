# Name


count_if

## Type


Function

## Syntax


count_if(condition)

## Description


Counts total rows from one table that satisfy the given condition.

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
    "code": "orders | count_if(orders.country == 'Vietnam')",
    "result": "Counts orders where country is Vietnam"
  },
  {
    "code": "customers | count_if(customers.age > 30)",
    "result": "Counts customers older than 30"
  },
  {
    "code": "employees | join(departments, employees.dept_id == departments.id) | count_if(departments.name == 'Sales')",
    "result": "Counts employees in Sales department"
  },
  {
    "code": "orders | filter(orders.status == 'completed') | count_if(orders.amount > 100)",
    "result": "Counts completed orders with amount greater than 100"
  },
  {
    "code": "orders | group_by(orders.region) | count_if(orders.amount < 50 && orders.country == 'USA')",
    "result": "Counts small orders in USA per region"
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
    "description": "Condition to filter rows."
  }
]
```

## Output

```json
{
  "type": "Whole number",
  "description": "Total count of rows satisfying condition."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#count)
