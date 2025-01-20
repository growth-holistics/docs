# Name


degrees

## Type


Function

## Syntax


degrees(radians)

## Description


Converts radians to degrees.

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
    "code": "pi() | degrees()",
    "result": "180"
  },
  {
    "code": "model_a.radian | degrees()",
    "result": "Converts radians to degrees."
  },
  {
    "code": "(model_b.radians * 2) | degrees()",
    "result": "Conversion of doubled radian values."
  }
]
```

## Inputs

```json
[
  {
    "name": "radians",
    "required": true,
    "type": "Number",
    "description": "The angle in radians to convert."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Angle in degrees."
}
```

## Learn more

[Learn more](/as-code/reference/degrees)
