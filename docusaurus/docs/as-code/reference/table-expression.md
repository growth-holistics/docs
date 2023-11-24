---
title: 'Table Expressions'
---

Table expressions are expressions that represent a query that returns a table output, similar to SQL. They are typically [Table Functions](/as-code/reference/function#table-functions) combined using the [AQL pipe operator](/as-code/reference/pipe).

### Structure
```jsx
model_name 
| table_function1 (optional)
| table_function2 (optional)
| ...
```

### Examples

This table expresion is equivalent to `select * from users` in SQL:
```jsx
users
```

Selecting a subset of fields:
```jsx
users | select(users.id, users.gender)
```

Filtering data with [filter function](/as-code/reference/filter):
```jsx
users
| filter(gender == 'Female')
| select(id, name)
```
There is no need for explicitly joins like in SQL for **cross-model select**:
```jsx
users
| select(users.name, country.name)
```
