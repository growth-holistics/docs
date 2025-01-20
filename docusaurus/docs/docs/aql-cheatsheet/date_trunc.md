# Name


date_trunc

## Type


Function

## Syntax


date_trunc(datetime, datetimePart)

## Description


Truncates a datetime value to the granularity of datetime_part.

## Tags

```js
[
  "Time Intelligence Function"
]
```

## Examples

```json
[
  {
    "code": "orders | mutate(day_start = date_trunc(orders.created_at, 'day'))",
    "result": "Truncates datetime to start of the day."
  },
  {
    "code": "sales | mutate(month_start = date_trunc(sales.sale_date, 'month'))",
    "result": "Truncates sale date to start of the month."
  },
  {
    "code": "appointments | filter(date_trunc(appointments.start_time, 'hour') >= '2023-01-01 00:00:00')",
    "result": "Filters appointments starting from the beginning of the hour after 2023."
  },
  {
    "code": "events | mutate(week_start = date_trunc(events.timestamp, 'week'))",
    "result": "Truncates event timestamp to start of the week."
  },
  {
    "code": "logs | group_by(logs.category) | mutate(year_start = date_trunc(logs.entry_time, 'year'))",
    "result": "Groups logs by category and truncates entry time to start of the year."
  }
]
```

## Inputs

```json
[
  {
    "name": "datetime",
    "required": true,
    "type": "datetime",
    "description": "Datetime value to truncate."
  },
  {
    "name": "datetimePart",
    "required": true,
    "type": "string",
    "description": "Defines which part to truncate, like 'day', 'month', 'year'."
  }
]
```

## Output

```json
{
  "type": "Datetime",
  "description": "Datetime truncated to the specified part granularity."
}
```

## Learn more

[Learn more](/as-code/reference/time-intelligence-functions#date_trunc)
