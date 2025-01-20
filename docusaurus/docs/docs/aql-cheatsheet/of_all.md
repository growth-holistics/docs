# Name


of_all

## Type


Function

## Syntax


of_all(measure, dimension, [dimension, ...])

## Description


Aggregates a measure across all values of specified dimensions, effectively ignoring them in the final output.

## Tags

```js
[
  "Metric Function",
  "Level of Detail"
]
```

## Examples

```json
[
  {
    "code": "customers | sum(customers.revenue) | of_all(customers.city)",
    "result": "Aggregates customer revenue across all cities."
  },
  {
    "code": "product_reviews | count(product_reviews.id) | of_all(product_reviews.product, product_reviews.season)",
    "result": "Counts product reviews disregarding individual product and season."
  },
  {
    "code": "student_scores | max(student_scores.score) | with_relationships(student_scores.test_date > dim_dates.semester) | of_all(student_scores.class)",
    "result": "Finds max scores per semester across all classes."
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
    "description": "The measure to aggregate across all dimension values."
  },
  {
    "name": "dimension",
    "required": true,
    "type": "dimension",
    "description": "The dimension whose individual values will be ignored."
  },
  {
    "name": "[dimension, ...]",
    "required": false,
    "type": "dimension list",
    "description": "Additional dimensions whose values will be ignored."
  }
]
```

## Output

```json
{
  "type": "metric expression",
  "description": "A metric expression aggregating over all values of specified dimensions."
}
```

## Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/of-all)
