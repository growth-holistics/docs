---
title: "Percent of Total"
description: "A detailed walkthrough on how to calculate the distribution of a measure using AQL."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info
This is part of our beta expression language AQL. [Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533). [Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Introduction
The Percent of Total analysis is a commonly used reporting technique that helps understand the contribution of each row value to the overall populatiion.

In SQL, you have to divide your calculation into multiple CTEs (Common Table Expressions) and then cross-join those together to perform Percent of Total. Whereas with AQL, you can achieve this calculation in a more concise and reusable way by focusing on the business logic rather than the technical semantics.

## Example

Suppose we want to see how each product’s sales contribute to global sales.

![](https://cdn.holistics.io/guides/aql-pot/sample-diagram.png)

To illustrate the calculation using AQL, we’ll explore two different ways of performing it. First, we will break down the calculation into manageable steps or components. Then, we'll demonstrate how to write it as a single-line query.

---

First, we calculate the total sales value for each product by defining the measure **`total_sales`**
<Tabs defaultValue="1.0"
values={[
{label: "AQL", value: '1.0'},
{label: "Result", value: '2.0'},
]}>

  <TabItem value = "1.0">

```jsx
measure total_sales {
  label: 'Total Sales each Product'
  definition: @aql sum(amount) ;;
}
```
  </TabItem>
  <TabItem value = "2.0">

<img src="https://cdn.holistics.io/guides/aql-pot/step1.png" width="700" height="700"></img>
  </TabItem>
</Tabs>

Next, we calculate the total sales of all line items by using **`of_all()`** function
<Tabs defaultValue="1.0"
values={[
{label: "AQL", value: '1.0'},
{label: "Result", value: '2.0'},
]}>

  <TabItem value = "1.0">

```jsx
measure total_sales {
  label: 'Total Sales each Product'
  definition: @aql sum(amount) ;;
}
measure total_line_items_amount {
  label: 'Total Line Items Amount'
  definition: @aql sum(value) | of_all(line_items) ;;
}
```
  </TabItem>

  <TabItem value = "2.0">

<img src="https://cdn.holistics.io/guides/aql-pot/step2.png" width="700" height="700"></img>

  </TabItem>
</Tabs>

Then, to determine the percent of total sales for each product, we divide the **`total_sales`** value of each product by **`total_line_items_amount`**
<Tabs defaultValue="1.0"
values={[
{label: "AQL", value: '1.0'},
{label: "Result", value: '2.0'},
]}>

  <TabItem value = "1.0">

```jsx
measure total_sales {
  label: 'Total Sales each Product'
  definition: @aql sum(amount) ;;
}

measure total_sales_of_all {
  label: 'Total Sales of All'
  definition: @aql sum(amount) | of_all(line_items) ;;
}
measure percent_per_total {
  label: "Percent per Total"
  definition: @aql products.product_charge / products.total_charge ;;
}
```
  </TabItem>
  <TabItem value = "2.0">

<img src="https://cdn.holistics.io/guides/aql-pot/step3.png" width="800" height="800"></img>

  </TabItem>
</Tabs>

If you need something concise and straightforward solution for percent of total calculation, with AQL, you can also achieve this easily with just **one line** of query.

<Tabs defaultValue="1.0"
values={[
{label: "AQL", value: '1.0'},
{label: "SQL", value: '2.0'},
]}>

  <TabItem value = "1.0">

```jsx
Model line_items {
  measure pct {
    definition: @aql (sum(amount) * 1.0 / (sum(amount) | of_all(line_items));;
  }
}
```
  </TabItem>
  <TabItem value = "2.0">

```jsx
WITH
total AS (
  SELECT
	  SUM(value) AS total
  FROM line_items
),
product AS (
  SELECT
	product,
	SUM(value) AS value
	FROM line_items
)
SELECT
  product.product,
  product.value,
  product.value/total AS percent_per_total
FROM product
CROSS JOIN total
```

  </TabItem>
</Tabs>
