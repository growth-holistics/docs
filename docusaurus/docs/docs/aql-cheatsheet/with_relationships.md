# Name


with_relationships

## Type


Function

## Syntax


with_relationships(measure, relationship)

## Description


Specifies what existing relationship(s) to use for a measure calculation, changing the default relationships defined at the dataset level for a specific metric.

## Tags

```js
[
  "Metric Function",
  "Relationship"
]
```

## Examples

```json
[
  {
    "code": "orders | count(orders.id) | with_relationships(orders.delivered_at > dim_dates.date)",
    "result": "Counts orders that have been delivered according to the specified relationship."
  },
  {
    "code": "orders | sum(orders.amount) | with_relationships(orders.created_at > dim_dates.date)",
    "result": "Sums the order amounts based on the creation date relationship."
  },
  {
    "code": "sales | avg(sales.revenue) | with_relationships(sales.closed_at > dim_dates.date) | exclude(sales.region)",
    "result": "Calculates average revenue for sales closed at a certain date, excluding the region dimension."
  },
  {
    "code": "invoices | max(invoices.total) | with_relationships(invoices.issued_at > dim_dates.date) | dimensionalize(invoices, dim_products, product_type)",
    "result": "Finds the max total invoices issued at a certain date, focusing on product type dimension."
  },
  {
    "code": "payments | min(payments.amount) | with_relationships(payments.paid_at > dim_dates.date) | keep_grains(payments.amount, dim_customers, customer_id, customer_segment)",
    "result": "Finds the minimum payment amount based on the paid date relationship, keeping specific customer dimensions."
  }
]
```

## Inputs

```json
[
  {
    "name": "measure",
    "required": true,
    "type": "measure",
    "description": "The original measure to which the specified relationship(s) will apply."
  },
  {
    "name": "relationship",
    "required": true,
    "type": "relationship",
    "description": "The pre-defined relationship(s) to apply to the measure calculation."
  }
]
```

## Output

```json
{
  "type": "metric expression",
  "description": "A metric expression with specified relationships applied for measure calculations."
}
```

## Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/with-relationships)
