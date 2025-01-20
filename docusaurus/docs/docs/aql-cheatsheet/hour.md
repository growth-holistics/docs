# Name


hour

## Type


Function

## Syntax


hour()

## Description


Truncates a datetime to the hour granularity.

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
    "code": "orders | mutate(hour_part = hour(orders.created_at))",
    "result": "Truncates created at datetime to hour."
  },
  {
    "code": "sales | mutate(hour_of_sale = hour(sales.sale_time))",
    "result": "Extract the hour part from sale time."
  },
  {
    "code": "logs | group_by(hour(logs.timestamp)) | summarize(count = count(logs.id))",
    "result": "Groups logs by hour of timestamp."
  },
  {
    "code": "events | filter(hour(events.event_date) == 12)",
    "result": "Filters events at noon."
  },
  {
    "code": "appointments | join(doctors, hour(appointments.booked_on) == hour(doctors.available_on))",
    "result": "Joins appointments on the hour they are booked with doctor availability."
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
  "description": "Truncated datetime to the hour part."
}
```

## Learn more

[Learn more](/as-code/reference/time-intelligence-functions#hour)
