# Name


month

## Type


Function

## Syntax


month()

## Description


Truncates a datetime to the month granularity.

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
    "code": "orders | mutate(month_part = month(orders.created_at))",
    "result": "Truncates created at datetime to month."
  },
  {
    "code": "sales | mutate(month_of_sale = month(sales.sale_time))",
    "result": "Extract the month part from sale time."
  },
  {
    "code": "logs | group_by(month(logs.timestamp)) | summarize(count = count(logs.id))",
    "result": "Groups logs by month of timestamp."
  },
  {
    "code": "events | filter(month(events.event_date) == '2023-01')",
    "result": "Filters events in a specific month."
  },
  {
    "code": "appointments | join(doctors, month(appointments.booked_on) == month(doctors.available_on))",
    "result": "Joins appointments on the month they are booked with doctor availability."
  }
]
```

## Inputs

```json
[]
```

## Output

```json
{
  "type": "Date",
  "description": "Truncated date to the month part."
}
```

## Learn more

[Learn more](/as-code/reference/time-intelligence-functions#month)
