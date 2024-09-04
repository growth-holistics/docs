---
title: 'Create and Use AQL Metrics'
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


<!-- TODO
Places to use Metrics:
- Dataset
- AMQL playground
- Adhoc fields
 -->

This document describes the general flow of how to create and define AQL metrics.

## Creating a metric
### 4-steps process  
- Step 1: Identify the business question
- Step 2: Identify the aggregation logic
- Step 3: Identify the source table
- Step 4: Identify the additional context

### Example
- **Step 1: Identify the business question**

  An executive would like to understand the distribution of revenue across all countries in Asia. To achieve this, we'll  define a `revenue` metric and include only sales from Asia. 
  
  Meanwhile, `country` is the dimension which we can select in exploration layer to break down the metric further, so we can exclude this component from the metric creation process.
  
  <div style={{textAlign: 'center'}}>
    <img src="https://cdn.holistics.io/docs/as-code/create-metric-1.png" width="1324" height="832" />
  </div>

- **Step 2: Identify the aggregation logic**

  The aggregation logic must be based on an agreed-upon metric definition. A simple revenue calculation can be defined as `total sales from orders`
  
  <div style={{textAlign: 'center'}}>
    <img src="https://cdn.holistics.io/docs/as-code/create-metric-2.png" width="892" height="342" />
  </div>

- **Step 3: Identify the source table**

  As default, aggregation function will infer the [source table](/as-code/reference/metric-expression#source-table-expression) as the model of the field being aggregated. In this case, since `sales` is aggregated from `orders` model, `orders` is the source table by default. 
  
  If the source table differs from the field model, we need to explicitly declare the source table at the beginning of the expression (*additional examples are provided in the next section*)

  <div style={{textAlign: 'center'}}>
    <img src="https://cdn.holistics.io/docs/as-code/create-metric-3.png" width="1062" height="570" />
  </div>

- **Step 4: Identify the additional context**

  Since the executive only want to include the countries from Asia, we'll place a `where` function to include this condition in our expression.  This is called the [metric context](/as-code/reference/metric-expression#metric-context) of the metric and can be manipulated using [metric functions](/as-code/reference/metric-function).

  <div style={{textAlign: 'center'}}>
    <img src="https://cdn.holistics.io/docs/as-code/create-metric-4.png" width="1000" height="162" />
  </div>

For more complex metrics, try to follow the guide [Single vs Multiple-aggregation metrics](/as-code/amql/single-vs-multiple-aggregation-metrics.md).

## Using the metric
Once you have the metric defined, you can use it in a [table expression](/as-code/reference/table-expression), in an [explore expression](/as-code/reference/explore-expression), or as part of another [metric expression](/as-code/reference/metric-expression).
