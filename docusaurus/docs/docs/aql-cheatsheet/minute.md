# Name


minute

## Type


Function

## Syntax


minute()

## Description


Truncates a datetime to the minute granularity.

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
    "code": "orders | mutate(minute_part = minute(orders.created_at))",
    "result": "Truncates created at datetime to minute."
  },
  {
    "code": "sales | mutate(minute_of_sale = minute(sales.sale_time))",
    "result": "Extract the minute part from sale time."
  },
  {
    "code": "logs | group_by(minute(logs.timestamp)) | summarize(count = count(logs.id))",
    "result": "Groups logs by minute of timestamp."
  },
  {
    "code": "events | filter(minute(events.event_date) == 30)",
    "result": "Filters events happening at minute 30."
  },
  {
    "code": "appointments | join(doctors, minute(appointments.booked_on) == minute(doctors.available_on))",
    "result": "Joins appointments on the minute they are booked with doctor availability."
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
  "type": "Datetime",
  "description": "Truncated datetime to the minute part."
}
```

## Learn more

[Learn more](/as-code/reference/time-intelligence-functions#minute)
