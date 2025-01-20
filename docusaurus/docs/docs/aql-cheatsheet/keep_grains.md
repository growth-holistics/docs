# Name


keep_grains

## Type


Function

## Syntax


keep_grains(measure, dimension, [dimension, ...])

## Description


Keeps only the specified grain dimensions in measure calculations, altering the output granularity accordingly.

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
    "code": "marketing | avg(marketing.spent) | keep_grains(marketing.campaign)",
    "result": "Averages marketing spent per campaign."
  },
  {
    "code": "visits | count(visits.id) | keep_grains(visits.browser, visits.country)",
    "result": "Counts website visits, keeping browser and country detail."
  },
  {
    "code": "production | total(production.output) | exclude_grains(production.hour) | keep_grains(production.machine)",
    "result": "Totals production output, excluding hourly granularity, keeping machine detail."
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
    "description": "The measure to keep specific grain dimensions in."
  },
  {
    "name": "dimension",
    "required": true,
    "type": "dimension",
    "description": "The grain dimension to retain in measure calculations."
  },
  {
    "name": "[dimension, ...]",
    "required": false,
    "type": "dimension list",
    "description": "Additional grain dimensions to retain."
  }
]
```

## Output

```json
{
  "type": "metric expression",
  "description": "A metric expression with specified grain dimensions retained."
}
```

## Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/keep-grains)
