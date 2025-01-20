# Name


exp

## Type


Function

## Syntax


exp(number)

## Description


Returns e raised to the power of a number.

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
    "code": "model_a.value | exp()",
    "result": "Exponential values of the column."
  },
  {
    "code": "1 | exp()",
    "result": "2.718281828"
  },
  {
    "code": "(model_b.value - 1) | exp()",
    "result": "Applies exp to the differences."
  }
]
```

## Inputs

```json
[
  {
    "name": "number",
    "required": true,
    "type": "Number",
    "description": "The exponent to raise e to."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Exponential of the input number."
}
```

## Learn more

[Learn more](/as-code/reference/exp)
