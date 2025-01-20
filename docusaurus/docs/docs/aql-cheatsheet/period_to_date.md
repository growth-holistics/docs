# Name


period_to_date

## Type


Function

## Syntax


period_to_date(measure, date_part, date_dimension)

## Description


Calculates a cumulative period to date measure.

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
    "code": "financials | period_to_date(financials.revenue, 'month', financials.revenue_date)",
    "result": "Cumulative revenue calculated from the beginning of the month to the specified date."
  },
  {
    "code": "transactions | period_to_date(transactions.amount, 'quarter', transactions.transaction_date)",
    "result": "Cumulative transaction amount from the start of the quarter."
  },
  {
    "code": "income_data | filter(status == \"completed\") | period_to_date(income_data.total, 'year', income_data.date)",
    "result": "Period to date total of completed transactions within the year."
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
    "description": "The measure to aggregate up to the current period date."
  },
  {
    "name": "date_part",
    "required": true,
    "type": "string",
    "description": "The granularity of time to calculate ('day', 'month', 'quarter', 'year')."
  },
  {
    "name": "date_dimension",
    "required": true,
    "type": "dimension",
    "description": "The date dimension to calculate the period to date for."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "A cumulative period to date measure."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/period-to-date)
