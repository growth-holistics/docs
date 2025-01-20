# Name


trailing_period

## Type


Function

## Syntax


trailing_period(measure, date_dimension, periods)

## Description


Calculates a measure in trailing periods.

## Tags

```js
[
  "Metric Function",
  "Time-based Function"
]
```

## Examples

```json
[
  {
    "code": "profits | trailing_period(profits.margin, profits.day, 7)",
    "result": "Calculates profit margin over the trailing 7 days."
  },
  {
    "code": "production | trailing_period(production.units, production.production_date, 12)",
    "result": "Sum of units produced in the trailing 12 months."
  },
  {
    "code": "inventory | filter(category == \"electronics\") | trailing_period(inventory.stock, inventory.update_date, 4)",
    "result": "Stock level of electronics over the last 4 periods."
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
    "description": "The measure to calculate over the trailing periods."
  },
  {
    "name": "date_dimension",
    "required": true,
    "type": "dimension",
    "description": "The date dimension for the trailing period calculation."
  },
  {
    "name": "periods",
    "required": true,
    "type": "number",
    "description": "The number of periods to look back."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The measure calculated over the last specified number of periods."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/trailing_period)
