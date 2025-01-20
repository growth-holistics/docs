# Name


atan2

## Type


Function

## Syntax


atan2(y, x)

## Description


Returns the 2-argument arctangent of the point (y, x).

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
    "code": "model_a.y_value | conv(model_a.x_value) | atan2()",
    "result": "Two-argument arctangent of point (y, x)."
  },
  {
    "code": "atan2(2, pi())",
    "result": "0.6366197723675814"
  },
  {
    "code": "atan2(0, -1)",
    "result": "3.141592653589793"
  }
]
```

## Inputs

```json
[
  {
    "name": "y",
    "required": true,
    "type": "Number",
    "description": "The y-coordinate of the point."
  },
  {
    "name": "x",
    "required": true,
    "type": "Number",
    "description": "The x-coordinate of the point."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "2-argument arctangent of the point."
}
```

## Learn more

[Learn more](/as-code/reference/atan2)
