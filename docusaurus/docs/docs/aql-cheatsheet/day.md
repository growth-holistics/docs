# Name


day

## Type


Function

## Syntax


day()

## Description


Truncates a datetime to the day granularity.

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
    "code": "orders | mutate(day_part = day(orders.created_at))",
    "result": "Truncates created at datetime to day."
  },
  {
    "code": "sales | mutate(day_of_sale = day(sales.sale_time))",
    "result": "Extract the day part from sale time."
  },
  {
    "code": "logs | group_by(day(logs.timestamp)) | summarize(count = count(logs.id))",
    "result": "Groups logs by day of timestamp."
  },
  {
    "code": "events | filter(day(events.event_date) == '2023-01-01')",
    "result": "Filters events on a specific day."
  },
  {
    "code": "appointments | join(doctors, day(appointments.booked_on) == day(doctors.available_on))",
    "result": "Joins appointments on the day they are booked with doctor availability."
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
  "description": "Truncated date to the day part."
}
```

## Learn more

[Learn more](/as-code/reference/time-intelligence-functions#day)
