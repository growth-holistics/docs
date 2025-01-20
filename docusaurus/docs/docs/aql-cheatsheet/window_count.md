# Name


window_count

## Type


Function

## Syntax


window_count(measure)

## Description


Counts the number of non-null input values within a window.

## Tags

```js
[
  "Metric Function",
  "Window Function"
]
```

## Examples

```json
[
  {
    "code": "customer_data | window_count(customer_data.purchase_id)",
    "result": "Counts the number of purchases per customer group."
  },
  {
    "code": "product_views | window_count(product_views.page_view)",
    "result": "Total page views for each product listed."
  },
  {
    "code": "sessions | summarize(count(sessions.user_id)) | window_count(sessions.user_id)",
    "result": "Total user sessions in summarized data."
  }
]
```

## Inputs

```json
[
  {
    "name": "measure",
    "required": true,
    "type": "measure",
    "description": "The measure to count over the window."
  }
]
```

## Output

```json
{
  "type": "number",
  "description": "The count of non-null values over the window."
}
```

## Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_count)
