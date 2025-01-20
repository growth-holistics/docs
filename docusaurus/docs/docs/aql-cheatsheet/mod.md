# Name


mod

## Type


Function

## Syntax


mod(dividend, divisor)

## Description


Calculates the remainder after division of one number by another.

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
    "code": "10 | mod(3)",
    "result": "1"
  },
  {
    "code": "model_a.value | mod(5)",
    "result": "Modulus of the values by 5."
  },
  {
    "code": "(model_b.value + 7) | mod(2)",
    "result": "Remainder of incremented values."
  }
]
```

## Inputs

```json
[
  {
    "name": "dividend",
    "required": true,
    "type": "Number",
    "description": "The number to be divided."
  },
  {
    "name": "divisor",
    "required": true,
    "type": "Number",
    "description": "The number to divide by."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Remainder after division."
}
```

## Learn more

[Learn more](/as-code/reference/mod)
