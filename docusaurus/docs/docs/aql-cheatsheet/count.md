# Name


count

## Type


Function

## Syntax


count(field)

## Description


Counts the total number of items in a group, not including NULL values.

## Tags

```js
[
  "Aggregation Function"
]
```

## Examples

```json
[
  {
    "code": "orders | count(orders.id)",
    "result": "Counts total items"
  },
  {
    "code": "orders | filter(orders.country == 'USA') | count(orders.id)",
    "result": "Counts total items where country is USA"
  },
  {
    "code": "customers | join(orders, customers.id == orders.customer_id) | count(orders.id)",
    "result": "Counts total items after joining tables"
  },
  {
    "code": "orders | group_by(orders.region) | count(orders.id)",
    "result": "Counts total items per region"
  },
  {
    "code": "orders | filter(orders.status == 'completed') | group_by(orders.customer_id) | count(orders.id)",
    "result": "Count completed orders per customer"
  }
]
```

## Inputs

```json
[
  {
    "name": "field",
    "required": true,
    "type": "field",
    "description": "Field to count non-null values."
  }
]
```

## Output

```json
{
  "type": "Whole number",
  "description": "Total count of items."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#count)
