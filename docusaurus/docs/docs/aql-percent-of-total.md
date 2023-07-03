---
title: "How to Calculate Percent of Total using AQL"
description: "A detailed walkthrough on how to calculate the distribution of a measure using AQL, broken down by single-model and cross-model scenarios."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Introduction
Percent of Total allows you to calculate the distribution percentage of a measure, disaggregated by one or multiple dimensions. In this guide, I will provide a detailed walkthrough on how to calculate the percentage of a value in relation to the total.

## Context
Suppose you want to analyze the products sold by Company A and determine the percentage of total sales attributed to each individual product. This use case involves calculating the percent of the total for each product based on the total sales of all products.

![](https://cdn.holistics.io/docs/guides/percent-of-total/intro.png)

## Use Case 1: Single-Model
:memo: **Goal**: Say we have this single-model called `line_items`. Let's calculate the percentage of total sales for each product.
```jsx
Model line_items {
  dimension id
  dimension value
  dimension product
  dimension quantity
  dimension unit_price
}
```
### Method 1: Using Single-line Query
#### Basic Syntax
```jsx
(sum(value) * 1.0) / ( sum(value) | exclude(line_items) )
```
**exclude** - definition here

**value**   - definition here

**line_items** - definition here

By leveraging AQL's concise syntax, you can find the percent of total in a single line:

```jsx
measure percent_per_total {
	label: 'Percent of Total'
	definition: @aql (sum(value) * 1.0) / ( sum(value) | exclude(line_items) ) ;;
}
```
### Method 2: Query Composition (Step-by-Step Breakdown)

##### Step 1: Calculate the total sales value for each product
First, we want to calculate the total sales value for each product by defining a measure called `total_sales_each_product`
<Tabs defaultValue="2.0"
values={[
{label: "AQL", value: '1.0'},
{label: "SQL", value: '2.0'},
]}>

  <TabItem value = "1.0">

```jsx
measure total_sales_each_product {
  label: 'Total Value'
  type: 'number'
  definition: @aql sum(value) ;;
  }
```
  </TabItem>
  <TabItem value = "2.0">

```jsx
SELECT
  product,
  sum(value) as total_sales_each_product
FROM lines_item
GROUP BY 1
```
  </TabItem>

</Tabs>

**Result Visualization:**
<img src="https://cdn.holistics.io/guides/aql-pot/step1-result.png" width="600" height="400"></img>

##### Step 2: Calculate the combined total sales of all products
Next, we aim to calculate the combined total sales of all products. This can be achieved easily in AQL by using `of_all()`. Let's create a second measure called `total_sales_all_products`.
<Tabs defaultValue="2.0"
values={[
{label: "AQL", value: '1.0'},
{label: "SQL", value: '2.0'},
]}>

  <TabItem value = "1.0">

```jsx
measure total_sales_each_product {
  label: 'Total Sales for each Product'
  type: 'number'
  definition: @aql sum(value) ;;
}

measure total_sales_all_products {
  label: 'Total Sales of all Products'
  type: 'number'
  definition: @aql sum(value) | of_all(products) ;;
}
```
  </TabItem>
  <TabItem value = "2.0">

```jsx
WITH
products AS (
	SELECT
		product
		, sum(value) as value
	FROM line_items
GROUP BY products
),

total AS (
	SELECT
		sum(orders_iems.quantity*products.price) as total
	FROM line_items
),

SELECT
	products.product
	, value
	, total
FROM products
CROSS JOIN total

```
  </TabItem>
</Tabs>

**Result Visualization:**
<img src="https://cdn.holistics.io/guides/aql-pot/step2-result.png" width="600" height="400"></img>

##### Step 3: Determine the percent of total sales for each product

Then, we can calculate the percent of total sales for each product that has been sold.

<Tabs defaultValue="2.0"
values={[
{label: "AQL", value: '1.0'},
{label: "SQL", value: '2.0'},
]}>
  <TabItem value = "1.0">

```jsx
measure percent_of_total {
    label: "Percent of Total Sales for each Product"
    type: 'number'
    definition: @aql products.product_charge / products.total_charge ;;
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
	product.value/total AS percent_of_total
FROM product
CROSS JOIN total
```
  </TabItem>

</Tabs>

**Result Visualization:**

<img src="https://cdn.holistics.io/guides/aql-pot/end-result.png" width="600" height="400"></img>


## Use Case 2: Cross-Model
Now, let's dive into the next example where AQL can effectively address a more complex use-case.

:memo: **Goal**: In this example, we will illustrate how you can utilize AQL to determine the percent of total across the three models: `Orders`, `Order Items`, and `Products`.

![](https://cdn.holistics.io/guides/aql-pot/cross-model-diagram.png)

### Method 1: Query Composition (Full Code)
Presenting the complete code composing a query in the cross-model scenario
```jsx
measure total_value {
  label: 'Total Value'
  type: 'number'
  definition: @aql sum(line_items.value) ;;
}
measure total_value_of_all {
  label: 'Total Value of All'
  type: 'number'
  definition: @aql line_items | sum(line_items.value) | of_all(products) ;;
}
measure percent_per_total {
  label: "Percent per Total"
  type: 'number'
  definition: @aql products.product_charge / products.total_charge ;;
}
```
### Method 2: Using Single-line Query
Calculate the percent of total using a single-line query in the cross-model scenario:
<Tabs defaultValue="2.0"
values={[
{label: "AQL", value: '1.0'},
{label: "SQL", value: '2.0'},
]}>

  <TabItem value = "1.0">

```jsx
measure percent_per_total {
  label: "Percent per Total"
  type: 'number'
  definition: @aql
	  line_items |
		  sum(line_items.value) / exclude((sum(line_items.value), products) ;;
}
```
  </TabItem>
  <TabItem value = "2.0">

```jsx
WITH

per_product AS (
	SELECT
		products.name
		, sum(orders_iems.quantity*products.price) as total_per_product
	FROM orders_items
	LEFT JOIN products ON
GROUP BY products.name
),

total AS (
	SELECT
		sum(orders_iems.quantity*products.price) as total_charge
	FROM orders_items
	LEFT JOIN products ON
),

SELECT
	products.name,
	(per_product.total_per_product / total.total_charge) as percent_per_total
FROM per_product
CROSS JOIN total
```
  </TabItem>
</Tabs>

**Result Visualization:**

<img src="https://cdn.holistics.io/guides/aql-pot/end-result.png" width="600" height="400"></img>
