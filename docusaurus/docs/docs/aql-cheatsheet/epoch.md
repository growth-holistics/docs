# Name


epoch

## Type


Function

## Syntax


epoch(dateOrDatetime)

## Description


Returns a Unix timestamp which is the number of seconds that have elapsed since ‘1970-01-01 00:00:00’ UTC.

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
    "code": "orders | mutate(epoch_created = epoch(orders.created_at))",
    "result": "Converts creation date to Unix timestamp."
  },
  {
    "code": "timestamps | mutate(epoch_time = epoch(timestamps.event_time))",
    "result": "Converts event time to Unix timestamp."
  },
  {
    "code": "users | join(profiles, users.signup_date == profiles.created_at) | mutate(epoch_signup = epoch(users.signup_date))",
    "result": "Converts signup date to Unix timestamp after join."
  },
  {
    "code": "orders | filter(epoch(orders.created_at) > 1609459200)",
    "result": "Filters orders created after 2021."
  },
  {
    "code": "products | group_by(products.category) | mutate(epoch_launch = epoch(products.launch_date))",
    "result": "Groups products by category and converts launch date to Unix timestamp."
  }
]
```

## Inputs

```json
[
  {
    "name": "dateOrDatetime",
    "required": true,
    "type": "date/datetime",
    "description": "Date or datetime value to convert to Unix timestamp."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Unix timestamp as number of seconds since 1970-01-01 00:00:00 UTC."
}
```

## Learn more

[Learn more](/as-code/reference/time-intelligence-functions#epoch)
