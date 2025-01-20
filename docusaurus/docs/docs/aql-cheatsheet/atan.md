# Name


atan

## Type


Function

## Syntax


atan(number)

## Description


Returns the arctangent of a number.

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
    "code": "model_a.tan_value | atan()",
    "result": "Inverse tangent values."
  },
  {
    "code": "tan(pi() / 4) | atan()",
    "result": "0.7853981633974483"
  },
  {
    "code": "(1.5) | atan()",
    "result": "Arctangent of 1.5"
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
    "description": "The tangent value to find the arctangent of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Arctangent of the number."
}
```

## Learn more

[Learn more](/as-code/reference/atan)
