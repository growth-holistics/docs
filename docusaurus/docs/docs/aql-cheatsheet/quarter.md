# Name


quarter

## Type


Function

## Syntax


quarter()

## Description


Truncates a datetime to the quarter granularity.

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
    "code": "orders | mutate(quarter_part = quarter(orders.created_at))",
    "result": "Truncates created at datetime to quarter."
  },
  {
    "code": "sales | mutate(quarter_of_sale = quarter(sales.sale_time))",
    "result": "Extract the quarter part from sale time."
  },
  {
    "code": "logs | group_by(quarter(logs.timestamp)) | summarize(count = count(logs.id))",
    "result": "Groups logs by quarter of timestamp."
  },
  {
    "code": "events | filter(quarter(events.event_date) == 1)",
    "result": "Filters events in the first quarter."
  },
  {
    "code": "appointments | join(doctors, quarter(appointments.booked_on) == quarter(doctors.available_on))",
    "result": "Joins appointments on the quarter they are booked with doctor availability."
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
  "description": "Truncated date to the quarter part."
}
```

## Learn more

[Learn more](/as-code/reference/time-intelligence-functions#quarter)
