# Name


pow

## Type


Function

## Syntax


pow(base, [exponent])

## Description


Raises a base number to the power of an exponent.

## Tags

```js
[
  "Mathematical Function"
]
```

## Examples

```json
[
  {
    "code": "3 | pow(2)",
    "result": "9"
  },
  {
    "code": "model_a.base | pow(3)",
    "result": "Cubic values of the base."
  },
  {
    "code": "(model_b.value + 1) | pow(2)",
    "result": "Squares the incremented value."
  }
]
```

## Inputs

```json
[
  {
    "name": "base",
    "required": true,
    "type": "Number",
    "description": "The base number."
  },
  {
    "name": "exponent",
    "required": false,
    "type": "Number",
    "description": "The exponent to raise the base to."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Result of base raised to the exponent."
}
```

## Learn more

[Learn more](/as-code/reference/pow)
