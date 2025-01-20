# Name


cast

## Type


Function

## Syntax


cast(value, type)

## Description


Converts a value to a specified data type.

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
    "code": "orders | cast(orders.order_date, 'date')",
    "result": "Converts order_date to a date format."
  },
  {
    "code": "orders | cast(orders.order_amount, 'number')",
    "result": "Converts order_amount to a number format."
  },
  {
    "code": "orders | cast(cast(orders.order_amount, 'text'), 'number')",
    "result": "Converts order_amount to text and then back to number."
  }
]
```

## Inputs

```json
[
  {
    "name": "value",
    "required": true,
    "type": "vary",
    "description": "The value to be casted."
  },
  {
    "name": "type",
    "required": true,
    "type": "string",
    "description": "The target data type. Supported types include 'date', 'datetime', 'number', 'text', 'truefalse', 'int', or 'integer'."
  }
]
```

## Output

```json
{
  "type": "vary",
  "description": "The value casted to the specified type."
}
```

## Learn more

[Learn more](https://docs.holistics.io/docs/expression/miscellaneous-functions#cast)
