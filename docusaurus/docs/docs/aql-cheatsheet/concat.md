# Name


concat

## Type


Function

## Syntax


concat(value1, [value2, ...])

## Description


Concatenates multiple strings into a single string.

## Tags

```js
[
  "Miscellaneous Function"
]
```

## Examples

```json
[
  {
    "code": "users | concat(users.first_name, users.last_name)",
    "result": "Concatenates first_name and last_name into a single string."
  },
  {
    "code": "users | concat(users.first_name, ' ', users.last_name)",
    "result": "Concatenates first_name and last_name with a space in between."
  },
  {
    "code": "orders | concat('Order: ', orders.order_id, ' Amount: ', orders.amount)",
    "result": "Creates a detailed string describing the order."
  },
  {
    "code": "orders | concat(cast(orders.order_id, 'text'), ' - ', orders.order_status)",
    "result": "Combines order_id and status into a single string."
  }
]
```

## Inputs

```json
[
  {
    "name": "value1",
    "required": true,
    "type": "string",
    "description": "The first string value to concatenate."
  },
  {
    "name": "[value2, ...]",
    "required": false,
    "type": "string",
    "description": "Additional string values to concatenate."
  }
]
```

## Output

```json
{
  "type": "text",
  "description": "The concatenated string."
}
```

## Learn more

[Learn more](https://docs.holistics.io/docs/expression/miscellaneous-functions#concat)
