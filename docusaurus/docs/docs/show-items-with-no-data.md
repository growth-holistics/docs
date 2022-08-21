---
title: 'Show items with no data'
---

By default, Holistics will not present items with no data when exploring the dataset. 

*For example*, you have 2 models `users` and `orders`, the relationship between them is 1 to many. If you want to understand how many orders each user has, you will add in 2 fields: `users.name` and `count(orders.id)`. However, we will exclude users that have not made any purchases.

The **Show items with no data** feature let you include data rows and columns that don't contain measure data (blank measure values).

![Show Items With No Data](https://cdn.holistics.io/docs/dataset/show-items-with-no-data.png)

## How to set up?

In order to include items with no data, you can toggle on the option `Show rows with no data`
 under `STYLE` > `Others` in our Visualization Settings. Please refer to the video below:

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/dataset/demo-show-items-with-no-data.mp4" autoplay="autoplay" muted loop controls></video>
</figure>

<!--<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/datasets/demo-include-empty-row.mp4" autoplay="autoplay" muted loop controls></video>
</figure> -->

## Show rows with no data when applying filter

**“ERROR: Filter not filtering out nulls”:** Sometimes, When I apply a filter “not null” and it returns a column with a null/empty value that cannot be filtered out. Why I encounter this error?

This is due to the behavior of applying both “Filter” and “Show rows with no data”.

Let us explain how it works by the below example.

We have 3 models: `Users`, `Orders` and `Products`.

The relationship between them is: Users (1) - (N) Orders (N) - (1) Products.

![](https://cdn.holistics.io/docs/dataset/order-user-product.jpg)

Suppose that you want to understand how many orders each user has belonged to “Jeans” products, you will add in 3 fields: `products.name`, `users.name` and `count(orders.id)`
And the filter here is: `products.name`  contains ”Jeans”

First, our current mechanism will find a join path (LEFT JOIN by default) from the data model with aggregations (measures) to the data model without. Therefore, the join paths are from N -> 1, and we have 3 notable paths:

- (1) Orders -> Users: to get the "`users.name`"
- (2) Orders -> Products, Users: to get the "`products.name`" - "`users.name`" mapping
- (3) Orders -> Products, Users: to get the COUNT

And then a big join to gather results of (1), (2), (3).

**"Show rows with no data"** affects 3 joins, but most importantly the join (1). It would include users that have not made any purchases.

However, for joins (2) and (3), the filter "**non-null**" applies (`products.name` contains ”Jeans”), thus it clears out the null values that are generated from the "**Show rows with no data**". The filter is applied because these joins include the "Products" table, which is the table that contains the filter itself.

**To summary**: If both **"Show rows with no data" + "Filters on Products"** are enabled

- Empty rows on the "Products"-related joins are cleared
- Empty rows from "Users" that don't have relevant "Orders" still appear. Therefore, the final result may still show users that have not made any purchases and have **null** product names although we’ve already had a **non-null** filter on “Product”.