# Name


sin

## Type


Function

## Syntax


sin(number)

## Description


Returns the sine of a number.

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
    "code": "model_a.angle | radians() | sin()",
    "result": "Sine of angle in radians."
  },
  {
    "code": "pi() / 2 | sin()",
    "result": "1"
  },
  {
    "code": "(model_b.value / 4) | sin()",
    "result": "Sine of quarter value."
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
    "description": "The angle in radians to find the sine of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Sine of the input angle."
}
```

## Learn more

[Learn more](/as-code/reference/sin)
