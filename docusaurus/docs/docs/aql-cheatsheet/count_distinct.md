# Name


count_distinct

## Type


Function

## Syntax


count_distinct(field)

## Description


Counts the total number of distinct items in a group, not including NULL values.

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
    "code": "orders | count_distinct(orders.customer_id)",
    "result": "Counts unique customers"
  },
  {
    "code": "products | count_distinct(products.category)",
    "result": "Counts unique product categories"
  },
  {
    "code": "customers | filter(customers.country == 'USA') | count_distinct(customers.id)",
    "result": "Counts distinct customers in USA"
  },
  {
    "code": "employees | join(departments, employees.dept_id == departments.id) | count_distinct(departments.name)",
    "result": "Counts distinct departments"
  },
  {
    "code": "orders | group_by(orders.region) | count_distinct(orders.product_id)",
    "result": "Counts distinct products per region"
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
    "description": "Field to count distinct non-null values."
  }
]
```

## Output

```json
{
  "type": "Whole number",
  "description": "Total count of distinct items."
}
```

## Learn more

[Learn more](/as-code/reference/aggregator-functions#countdistinct)
