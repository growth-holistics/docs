---
title: "Acquisition Cohort"
description: "This step-by-step tutorial helps you understand and apply AQL for solving the Acquisition Cohort use case"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info
This is part of our beta expression language AQL. [Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533). [Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

:::note

This type of analysis often requires aggregating data from a transaction table, which is typically at a different **level of detail (granularity)** than the underlying table. As a result, we have to create additional models to store the aggregated data. In the long run, using this approach can lead to an increase in the number of data models, making it challenging to manage them effectively.

Fortunately, AQL offers a solution to this migraine, allowing you to store your aggregated data as a regular dimension in a single model without creating another one. You can achieve that in just a few simple steps like below

:::

## Introduction
**Acquisition Cohort** refers to a group of users who signed up or made their first purchase during a specific time period. This type of analysis is a powerful tool to help businesses gain insights into their customer revenue distribution, retention, and lifetime value.

In this tutorial, let’s build a report to show revenue and acquired customers for each yearly acquisition cohort
![](https://cdn.holistics.io/guides/aql-acquisition-cohort/introduction-preview-chart.png)

## Context

We will be using  `Orders` and `Users` table, and calculating how much of the total users as well as total sales revenue each acquisition cohort generated for each year.

![](https://cdn.holistics.io/guides/aql-acquisition-cohort/context-erd.png)

![](https://cdn.holistics.io/guides/aql-acquisition-cohort/context-data-preview.png)

## High-level flow

1. **Define Acquisition Cohort:** Determine the period and timeframe when each customer was acquired. This period could be daily, monthly, yearly, or any other suitable duration based on your business needs.
2. **Define the Measures:** Define the measures you want to achieve for each cohort. In this tutorial, we will calculate the *total users* and *total sales revenue*.
3. **Bring it together:** Render acquisition cohorts with the measures you’ve just defined in step 2 by either drag-and-drop or writing your own exploration as-code
![](https://cdn.holistics.io/guides/aql-acquisition-cohort/high-level-flow.png)

## Implementation

### 1. Define Acquisition Cohort

First, let’s find the earliest order date for each user and decide the time frame for the period. In this example, we’ll choose to analyze the cohort on a **yearly basis**

Since  `created_at` field in `orders` model is involved to determine the earliest order date, we will need to declare `orders` before performing any further calculations in order to join `users`. `exact_grains()` is also applied to fix the minimum year of the first order for each `user_id`.

```jsx
Model users {
  dimension ...

	dimension acquisition_year_cohort {
	  type: 'datetime'
		label: 'Acquisition Year Cohort'
	  definition: @aql
		  orders
		    | min(orders.created_at | year())
		    | exact_grains(users.id)
		 ;;
	}
}
```

![](https://cdn.holistics.io/guides/aql-acquisition-cohort/implementation-step1.png)

### 2. **Define the Measures**

Then we create measures for *total users* and *total sales revenue*. Note that these measures can also be defined directly on the reporting layer

```jsx
Model users {
	dimension ...
	dimension acquisition_year_cohort {
    label: 'Acquisition Year Cohort'
	  type: 'datetime'
	  definition: @aql
			orders |  min(orders.created_at | month) | exact_grains(users.id)
		 ;;
	}
}

Model orders {
  dimension ...

	measure sum_sales {
		label: 'Total Sales Revenue'
	  definition: @aql sum(amount);;
	}

	measure count_users {
		label: 'Total Users'
		definition: @aql count(user_id);;
	}
}
```

![](https://cdn.holistics.io/guides/aql-acquisition-cohort/implementation-step2.png)

### 3. **Bring it together**

Let’s create a time series to show how our acquisitions change over years

1. Select Line Chart
2. Drag `Acquisition Year Cohort` to X-Axis
3. Drag `Total Users` to Y-Axis
<img src="https://cdn.holistics.io/guides/aql-acquisition-cohort/implementation-step3-line-chart.png" width="700" height="700"></img>

To demonstrate how much each acquisition cohort generates revenue for each year, we will create a stacked Bar Chart

1. Select Bar Chart
2. Drag `Created At` to X-Axis, and change the granularity to `Year`
3. Drag `Acquisition Year Cohort` to Legend
4. Drag `Total Sales Revenue` to Y-Axis, and relabel as `Cohort` for a more meaningful label in this context

<img src="https://cdn.holistics.io/guides/aql-acquisition-cohort/implementation-step3-bar-chart.png" width="700" height="700"></img>

---

We have covered all the foundational concepts required to calculate measures for the acquisition cohort, and you are now equipped to create even more powerful acquisition cohort reports to present to your stakeholders in Holistics.