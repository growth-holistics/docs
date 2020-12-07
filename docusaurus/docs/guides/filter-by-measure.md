---
title: How to filter by a measure
slug: /guides/filter-by-measure
---


> Filter by measure is available in Holistics from 7th December, 2020

Filter by a measure is a common task to help data analysts answer questions like: "Which products generated more than $1M in revenue last year?"

In this guide, I will walk you through the simple steps to filter by any measure.


## Context

You have a data model as below

```sql
Table order_items {
	order_item_id
	order_id
	order_created_at
	product_created_at
	product_name
	product_id
	quantity
	product_price
	total_item_value  -- item_value = order_item.quantity * product.price
}
```

From that model, you have built a table with Product Id, Product Created Date, Product Name, and Sum of Total Item Value

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/filter-by-measure/product-overview.png)

Now, the question is: *How to select the products with Sum of Total Item Value greater than 9000?*

The expected result looks like this:

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/filter-by-measure/product-overview-filtered.png)

## Solution in Holistics

There are two ways to get the desired result: using the dashboard filter or using the Conditions in visualization settings.

### Using the dashboard filter

- Step 1: Create a new filter named **Sum of Total Item Value**.
- Step 2: Choose `Number` in Filter Type. At the moment Holistics only supports filter by measure for Filter Type `Number`
- Step 3: Select the field **Total Item Value**, then choose **Sum** as its aggregation. Click **Submit**.
- Step 4: Click on the filter, select operator **Greater than,** and fill in the value of **9,000**. Click **Submit**.

<figure class='video-container'>
  <iframe src="https://holistics-cdn.s3.amazonaws.com/docs/v3/filter-by-measure/guide-filter-aggr-dashboard.mp4" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>


### Using Conditions in visualization settings

- Step 1: Explore/Edit the current report
- Step 2: Drag/select the field Total Item Value into Conditions. Click on it once again to select aggregator **Sum**. Change from **Equal** to **Greater than** and input **9000** as the value. Click **Get Results**.

<figure class='video-container'>
  <iframe src="https://holistics-cdn.s3.amazonaws.com/docs/v3/filter-by-measure/guide-filter-aggr-viz.mp4" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

---
What do you think about this feature? Let us know via support@holistics.io!
