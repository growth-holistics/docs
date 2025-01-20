# Name


week

## Type


Function

## Syntax


week()

## Description


Truncates a datetime to the week granularity.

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
    "code": "orders | mutate(week_part = week(orders.created_at))",
    "result": "Truncates created at datetime to week."
  },
  {
    "code": "sales | mutate(week_of_sale = week(sales.sale_time))",
    "result": "Extract the week part from sale time."
  },
  {
    "code": "logs | group_by(week(logs.timestamp)) | summarize(count = count(logs.id))",
    "result": "Groups logs by week of timestamp."
  },
  {
    "code": "events | filter(week(events.event_date) == 35)",
    "result": "Filters events in the 35th week."
  },
  {
    "code": "appointments | join(doctors, week(appointments.booked_on) == week(doctors.available_on))",
    "result": "Joins appointments on the week they are booked with doctor availability."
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
  "description": "Truncated date to the week part."
}
```

## Learn more

[Learn more](/as-code/reference/time-intelligence-functions#week)
