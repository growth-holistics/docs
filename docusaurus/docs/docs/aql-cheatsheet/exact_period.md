# Name


exact_period

## Type


Function

## Syntax


exact_period(measure, time_dimension, time_range)

## Description


Calculates a measure in a custom time period.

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
    "code": "expenses | exact_period(expenses.cost, expenses.date, [\"2023-01-01\", \"2023-06-30\"])",
    "result": "Calculates total expenses in the given date range."
  },
  {
    "code": "sales | exact_period(sales.quantity, sales.sale_date, [\"2023-04-01\", \"2023-04-30\"])",
    "result": "Sum of quantities sold in April 2023."
  },
  {
    "code": "finance | filter(region == \"APAC\") | exact_period(finance.profit, finance.time, [\"2022-01-01\", \"2022-12-31\"])",
    "result": "Profit for the APAC region for the year 2022."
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
    "description": "The measure to calculate the exact period for."
  },
  {
    "name": "time_dimension",
    "required": true,
    "type": "dimension",
    "description": "The time dimension to filter across the time range."
  },
  {
    "name": "time_range",
    "required": true,
    "type": "array of dates",
    "description": "Two-element array specifying the start and end date of the range."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The measure calculated within the defined time range."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/exact-period)
