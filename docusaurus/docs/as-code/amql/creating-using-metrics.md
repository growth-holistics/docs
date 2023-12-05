---
title: 'Creating and Using AQL Metrics'
---

This document describes the general flow of how to create and define AQL metrics.

## Creating a metric
### 4-steps process  
- Step 1: Identify the business question
- Step 2: Identify the aggregation logic
- Step 3: Identify the source table
- Step 4: Identify the additional context

### Example
- **Step 1: Identify the business question**

  An executive would like to understand how customers are willing to pay across different countries in Asia. To address this, we'll calculate the `average customer value` metric, linked to the `country` dimension. Following discussions with business users, the Data team has defined this metric as `average(sum(sales) per customer)`
  
  <div style={{textAlign: 'center'}}>
    <img src="https://cdn.holistics.io/docs/as-code/create-metric-1.png" / >
  </div>

- **Step 2: Identify the aggregation logic**

  First, we need to calculate the `sum(sales) per customer` part first. Use `sum` to get total sales and use `group()` to group that calculation to each `customer`. Then apply `avg` to calculate average of`sum(sales) per customer` 
  <div style={{textAlign: 'center'}}>
    <img src="https://cdn.holistics.io/docs/as-code/create-metric-2.png" / >
  </div>

- **Step 3: Identify the source table**

  Since we aggregate the field `sales` from `orders`, we want to declare `orders` as [source model](/as-code/reference/metric-expression#source-table-expression)

  <div style={{textAlign: 'center'}}>
    <img src="https://cdn.holistics.io/docs/as-code/create-metric-3.png" / >
  </div>

- **Step 4: Identify the additional context**

  Since the executive only want to include the countries from Asia, we'll place a `where` function to include this condition in our expression.  This is called the [metric context](/as-code/reference/metric-expression#metric-context) of the metric and can be manipulated using [metric functions](/as-code/reference/metric-function).

  <div style={{textAlign: 'center'}}>
    <img src="https://cdn.holistics.io/docs/as-code/create-metric-4.png" / >
  </div>

## Using the metric
Once you have the metric defined, you can use it in a [table expression](/as-code/reference/metric-expression) or an [explore expression](/as-code/reference/explore-expression)