# Name


eval

## Type


Function

## Syntax


eval(measure, condition)

## Description


Evaluates a measure with specific conditions applied, often to modify or filter the scope of the calculations.

## Tags

```js
[
  "Metric Function",
  "Level of Detail"
]
```

## Examples

```json
[
  {
    "code": "sales | eval(sales.amount, sales.region = 'West')",
    "result": "Evaluates sales amount only for the West region."
  },
  {
    "code": "employees | eval(employees.bonus, employees.department = 'HR') | exclude(employees.budget)",
    "result": "Evaluates employees' bonuses in HR department while excluding budget dimension."
  },
  {
    "code": "tickets | eval(tickets.resolved, tickets.priority = 'High') | of_all(tickets.region)",
    "result": "Filters tickets resolved with high priority across all regions."
  }
]
```

## Inputs

```json
[
  {
    "name": "measure",
    "required": true,
    "type": "measure",
    "description": "The measure to evaluate based on condition."
  },
  {
    "name": "condition",
    "required": true,
    "type": "condition",
    "description": "The condition that limits or specifies the scope of measure evaluation."
  }
]
```

## Output

```json
{
  "type": "metric expression",
  "description": "A metric expression with a condition applied for specific measure evaluation."
}
```

## Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/eval)
