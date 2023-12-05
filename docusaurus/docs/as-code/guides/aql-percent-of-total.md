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

## High-level Flow

Suppose we want to see how each product’s sales contribute to global sales.

![](https://cdn.holistics.io/guides/aql-pot/sample-diagram.png)

To illustrate the calculation using AQL, we’ll explore two different ways of performing it. First, we will break down the calculation into manageable steps or components. Then, we'll demonstrate how to write it as a single-line query.

## Setup
To make it simple, we'll be working on the `order_items` modeling definition only with the following fields.

<Tabs defaultValue="1.0"
values={[
{label: "Initial Setup", value: '1.0'},
{label: "Final Setup (Resuable Components)", value: '2.0'},
{label: "Final Setup (Single Line)", value: '3.0'},
]}>
  
  <TabItem value = "1.0">

```jsx
Model order_items {
  ...
  
  dimension id {...}
  dimension product {...}
  dimension amount {...}

}
```

  </TabItem>

  <TabItem value = "2.0">

```jsx
Model order_items {
  ...

  dimension id {...}
  dimension product {...}
  dimension amount {...}

  measure total_sales {
    label: 'Total Sales'
    type: 'number'
    definition: @aql sum(order_items.amount) ;;
  }

  measure _total_sales_of_all {
    label: 'Total Sales of All'
    definition: @aql sum(order_items.amount) | of_all(order_items.id) ;;
    hidden: true
  }

  measure percent_of_total {
    label: "Percent of Total"
    type: 'number'
    definition: @aql (order_items.total_sales*1.0) / order_items._total_sales_of_all ;;
  }
}
```

  </TabItem>

  <TabItem value = "3.0">

```jsx
Model order_items {
  ...
  
  dimension id {...}
  dimension product {...}
  dimension amount {...}

  measure percent_of_total {
    label: "Percent of Total"
    type: 'number'
    definition: @aql (sum(order_items.amount) * 1.0) / (sum(order_items.amount) | of_all(order_items));;
  }
}
```

  </TabItem>

</Tabs>


## Implementation
1. Calculate the total sales value for each product by defining the measure `total_sales`

  ```jsx
  Model order_items {
    ...
    
    measure total_sales {
      label: 'Total Sales'
      type: 'number'
      definition: @aql sum(order_items.amount) ;;
    }
  }
  ```
  <img src="https://cdn.holistics.io/guides/aql-pot/step1.png" width="700" height="700"></img>


2. Total sales of all order items is also needed to be used as denominator for the percent of total. This measure can be definied by using [`of_all()`](/docs/as-code/reference/macros/exclude.md) macro. 

  This macro calculates `sum(amount)` on all order items while remainaining constant when this measure is reused for further calculations. We'll get into how "_remain constant_" looks like at the very next step
  ```jsx
  Model order_items {
    ...
    measure total_sales {...}

    measure _total_sales_of_all {
      label: 'Total Sales of All'
      type: 'number'
      definition: @aql sum(order_items.amount) | of_all(order_items.id) ;;
    }
  }
  ```

  <img src="https://cdn.holistics.io/guides/aql-pot/step2.png" width="700" height="700"></img>
  

3. Finally, the Percent of Total is determined by dividing the `total_sales` by `_total_sales_of_all`. Since `_total_sales_of_all` remains constant, the percent of total will adjust according to `total_sales` measure and its corresponding dimension 
  ```jsx
  Model order_items {
    measure total_sales {...}
    measure _total_sales_of_all {...}

    measure percent_of_total {
      label: "Percent of Total"
      type: 'number'
      definition: @aql (order_items.total_sales*1.0) / order_items._total_sales_of_all ;;
    }
  }
  ```
  The final result will look like below
  <img src="https://cdn.holistics.io/guides/aql-pot/step3.png" width="800" height="800"></img>

---

The entire steps described above can also be straightforwardly condensed into one single-line expression.

<Tabs defaultValue="1.0"
values={[
{label: "AQL", value: '1.0'},
{label: "SQL", value: '2.0'},
]}>

  <TabItem value = "1.0">

```jsx
Model order_items {
  measure percent_of_total {
    label: "Percent of Total"
    type: 'number'
    definition: @aql (sum(order_items.amount) * 1.0) / (sum(order_items.amount) | of_all(order_items));;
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
  FROM order_items
),
product AS (
  SELECT
	product,
	SUM(value) AS value
	FROM order_items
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

_To maintain the decimal format for the percent of total measure, multiplying by 1.0 explicitly casts the left side to decimal._
