---
title: 'AQL Metrics'
---

## Introduction

## Creating a metric

* Step 0: Identify the business question that you want to answer with the metric. For example, you want to see the average order value of each user over time and across different countries.
* Step 1: Identify the aggregation logic that you want to represent in the metric. For example, you want to create a metric that represents the average order value of a user, which is the average of the total value of all orders placed by that user. This means you need to use the `avg` aggregation function.
* Step 2: Identify the source table(s) that you want to aggregate from. For example, you want to aggregate from the `orders` table. This is called the [source table expression](/as-code/reference/metric-expression#source-table-expression) of the metric.
* Step 3: Identify the additional context that you want to add to the metric. For example, you want to only consider male users, or you want to additionally calculate the percentage of total of each user's average order value across all countries.  This is called the [metric context](/as-code/reference/metric-expression#metric-context) of the metric and can be manipulated using [metric functions](/as-code/reference/metric-function).

## Using the metric

