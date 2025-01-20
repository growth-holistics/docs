# Name


keep

## Type


Function

## Syntax


keep(measure, dimension)

## Description


Keeps specified dimensions in the measure calculations, altering the final level of detail to include only these dimensions.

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
    "code": "inventory | total(inventory.stock) | keep(inventory.warehouse)",
    "result": "Totals inventory stock while keeping the warehouse dimension."
  },
  {
    "code": "salaries | median(salaries.amount) | keep(salaries.role, salaries.years_experience)",
    "result": "Calculates median salaries, keeping role and years of experience details."
  },
  {
    "code": "shipments | count(shipments.order_id) | exclude_grains(shipments.day) | keep(shipments.destination)",
    "result": "Counts shipments per order, excluding daily granularity but keeping destinations."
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
    "description": "The measure to keep specific dimensions in."
  },
  {
    "name": "dimension",
    "required": true,
    "type": "dimension",
    "description": "The dimension to retain in measure calculations."
  }
]
```

## Output

```json
{
  "type": "metric expression",
  "description": "A metric expression focused on retaining specified dimensions."
}
```

## Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/keep)
