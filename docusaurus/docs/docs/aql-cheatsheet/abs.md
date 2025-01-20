# Name


abs

## Type


Function

## Syntax


abs(number)

## Description


Returns the absolute value of a number.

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
    "code": "model_a.value | abs()",
    "result": "Converts all values to their absolute equivalents."
  },
  {
    "code": "(-5.7) | abs()",
    "result": "5.7"
  },
  {
    "code": "model_a.value | abs() | model_b.value | abs()",
    "result": "Absolute values combined from two models."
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
    "description": "The number to find the absolute value of."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Absolute value of the input number."
}
```

## Learn more

[Learn more](/as-code/reference/abs)
