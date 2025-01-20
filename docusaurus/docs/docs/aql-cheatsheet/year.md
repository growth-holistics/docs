# Name


year

## Type


Function

## Syntax


year()

## Description


Truncates a datetime to the year granularity.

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
    "code": "orders | mutate(year_part = year(orders.created_at))",
    "result": "Truncates created at datetime to year."
  },
  {
    "code": "sales | mutate(year_of_sale = year(sales.sale_time))",
    "result": "Extract the year part from sale time."
  },
  {
    "code": "logs | group_by(year(logs.timestamp)) | summarize(count = count(logs.id))",
    "result": "Groups logs by year of timestamp."
  },
  {
    "code": "events | filter(year(events.event_date) == 2023)",
    "result": "Filters events in a specific year."
  },
  {
    "code": "appointments | join(doctors, year(appointments.booked_on) == year(doctors.available_on))",
    "result": "Joins appointments on the year they are booked with doctor availability."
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
  "description": "Truncated date to the year part."
}
```

## Learn more

[Learn more](/as-code/reference/time-intelligence-functions#year)
