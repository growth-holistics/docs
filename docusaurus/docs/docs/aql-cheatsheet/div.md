# Name


div

## Type


Function

## Syntax


div(dividend, divisor)

## Description


Performs integer division of two numbers.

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
    "code": "10 | div(3)",
    "result": "3"
  },
  {
    "code": "model_a.value | div(5)",
    "result": "Integer division by 5."
  },
  {
    "code": "(model_b.value + 14) | div(3)",
    "result": "Integer division of incremented values."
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
  "description": "Result of the integer division."
}
```

## Learn more

[Learn more](/as-code/reference/div)
