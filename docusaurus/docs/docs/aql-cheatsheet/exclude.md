# Name


exclude

## Type


Function

## Syntax


exclude(measure, dimension)

## Description


Excludes specified dimensions from a measure to change the level of detail for metric calculations.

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
    "code": "revenue | sum(revenue.amount) | exclude(revenue.month)",
    "result": "Sums revenue amount excluding each month's contribution."
  },
  {
    "code": "orders | count(orders.id) | exclude(orders.category) | eval(orders.region, orders.active = true)",
    "result": "Counts orders excluding category dimension and evaluates active regions."
  },
  {
    "code": "expenses | avg(expenses.amount) | with_relationships(expenses.recorded_at > dim_dates.year) | exclude(expenses.department)",
    "result": "Calculates average expenses recorded each year excluding department data."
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
    "description": "The measure to exclude dimension from."
  },
  {
    "name": "dimension",
    "required": true,
    "type": "dimension",
    "description": "The dimension to be excluded from the measure."
  }
]
```

## Output

```json
{
  "type": "metric expression",
  "description": "A metric expression after excluding specified dimension(s)."
}
```

## Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/exclude)
