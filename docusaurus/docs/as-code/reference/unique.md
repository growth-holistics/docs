---
title: 'unique'
description: 'AQL Syntax: To return unique values'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
Remove data with duplicated values 

**Syntax**
```jsx
unique(table, field)
```


**Input**
- *table*: A model reference or the returned value from a previous expression
- *field* (repeated): Field to be retrieved from model reference or from previous expression

**Output**

New deduplicated table 

## Examples

De-duplicate records from a large transaction table before performing aggregation


```jsx
unique(order_items, id)
| select(order_items, quantity * price)
| sum()
```

Count unique combinations of product and country

```jsx
unique(order_items, country_id, product_id) | count()
```