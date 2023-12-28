---
title: 'rank'
---


:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
A window function that assgin a rank to each row based on order and parititon fields

**Syntax**
```jsx
rank(order, partition)
```


**Input**
- *order* (repeated): A field that is used for ordering. The order is default to ascending. The order can be set explicitly with `asc()` or `desc()`. E.g. `rank(order: 
count(orders.id) | desc())`
- *partition* (repeated, optional): A field that is used to create partition in the query result

**Output**

A measure

## Examples
Rank based on count orders in desceding order

```jsx
rank(order: count(orders.id) | desc())
```

Rank based on multiple order arguments 

```jsx
rank(order: count(orders.id), order: average(users.age) )
```


