# Name


ceil

## Type


Function

## Syntax


ceil(number)

## Description


Rounds a number up to the nearest integer.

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
    "code": "model_a.value | ceil()",
    "result": "Ceiled values of the column."
  },
  {
    "code": "2.3 | ceil()",
    "result": "3"
  },
  {
    "code": "model_a.value | floor() | ceil()",
    "result": "Ceiling values of floored numbers."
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
    "description": "The number to round up."
  }
]
```

## Output

```json
{
  "type": "Number",
  "description": "Ceiling of the input number."
}
```

## Learn more

[Learn more](/as-code/reference/ceil)
