---
title: "Running Total"
---

:::info
Running Total is not supported for ClickHouse database in Holistics
:::

## Introduction

A Running Total is a common calculation method that shows how a metric has changed over time. In Holistics, we use the word "Total" in its boarder sense, which includes: Sum, Average, Min, Max, etc.

For example, you might want to use a **running sum** to calculate the accumulated amount of goods sold up to a specific quarter.

![](https://cdn.holistics.io/docs/v3/running-total/running-total-demo.png)

## How to create a Running Total

- Drag or type the field's name into the Visualization Settings
- Click on it to display the [aggregation drop-down](https://docs.holistics.io/docs/holistics-expression#aggregators). Here you can choose among 4 currently supported types of Running Total: Sum, Average, Min, Max.
- Click Get Result.

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/running-total/running-total-setup-viz.mp4" autoplay="autoplay" muted loop controls>
  </video>
</figure>

## Mechanism

A Running Total consists of two main components:

- Running dimensions: The dimensions that the total will “run along” with. Each running direction will have a direction of its own.
- Measures: The measures that you want to calculate the running total.

The following part will give you a detailed look into Running dimensions.

### Running dimensions
#### Definition

The running dimensions are the dimensions based on which the measures are aggregated.

Let's take our previous example again: when we calculate the running sum of quantity of goods sold up to a specific quarter, the quarter is the running dimension. It means Holistics will stack up the quantity of goods sold from one quarter to another.

![](https://cdn.holistics.io/docs/v3/running-total/running-total-running-dimension.png)

:::note
In this beta version, Holistics auto-selects all the date dimensions as the running dimensions and sorts by the most granular date dimension.
:::

#### Grouping

The Running Total will be grouped by all non-date dimensions.

Let's say you have a date field, a category field and a running sum of quantity of goods. The running sum will be stacked up by quarter, and grouped by each category. In other words, the Running Total will start all over again for each category.

![](https://cdn.holistics.io/docs/v3/running-total/running-total-grouping.png)

#### Running dimensions and filter

The running total is re-calculated after the filter/condition is applied to the running dimensions.

![](https://cdn.holistics.io/docs/v3/running-total/running-total-filter-and-no-filter.png)

### The direction of each running dimension

The direction of each running dimension determines whether Holistics will calculate the Running Total by ascending or descending order of that dimension.

![](https://cdn.holistics.io/docs/v3/running-total/running-total-direction.png)

:::note
In this beta version, Holistics calculates the Running Total in ascending order of all date dimensions in the report. Contact us if you want to change the direction of each running dimension.
:::

## On our roadmap

To cater to more advanced use-cases, we have the following features under our plan:

- Ability to choose your preferred running dimensions
- Ability to choose the order of running dimensions
- Ability to change the direction of each running dimension

<<<<<<< HEAD
If you happen to need one of the aforementioned features, please share with us your use-case in <a href="https://community.holistics.io/">our community</a> so we can increase its priority in our backlog.

---
=======
If you happen to need one of the aforementioned features, please share with us your use-case at support@holistics.io so we can increase their priority in our backlog.
>>>>>>> 93ccc609fd92a6dc76ae08866b760e2424c8360a
