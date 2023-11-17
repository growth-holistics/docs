---
title: 'Datetime Expressions'
---

Datetime expressions represents a single timestamp or a range of time. They are typically used with [datetime comparison operators](/as-code/reference/operator#datetime).

## Structure
Datetime expressions start with `@` token. Datetimes can be expressed in a fully supported format as @YYYY-MM-DD HH:MM:SS, in shorter variations like @YYYY-MM, or relative datetime.

## Examples
Fixed date
```jsx
@2023
@2023-04
@2023-04-01
```

Relative date
```jsx
@(yesterday)
@(last 7 days)
@(last 3 months)
```
