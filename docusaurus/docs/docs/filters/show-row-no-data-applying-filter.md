---
title: Show rows with no data when applying filters
---

In some cases, when exploring you apply a filter “not null” and it returns a column with a null/empty value that cannot be filtered out.

![Context](https://cdn.holistics.io/docs/filter/context_no_data.png)

This is due to the behavior of applying both the “Filter” and “Show rows with no data” feature.

Let us explain how it works by the below example.

## Use-case

We have 3 models: `Users`, `Orders` and `Products`.

The relationship between them is: Users (1) - (N) Orders (N) - (1) Products.

![](https://cdn.holistics.io/docs/filter/usecase_no_data.png)


Suppose that you want to understand how many orders each user has belonged to “Jeans” products, you will add in 3 fields to your exploration:

- Dimension: D1: `users.name`, D2: `products.name`
- Measure: M1: `count(orders.id)`
- The condition here is:  `products.name` contains ”Jeans”

The actual result is the below image. In there, D1 has data, D2 and M1 have null data while you’ve already set the condition that D2 not null ( contains “Jeans”). 

In your expected result, D2 should have data as the condition instead of showing null.

![Context](https://cdn.holistics.io/docs/filter/context_no_data.png)

## Why did this happen?

When enabling “Show item with no data”, D2 will have values (”Calvin Klein Jeans”, “Guess Jeans”…) as applied in condition.

This happens because when having the filter in your exploration, we will apply the condition from the dimension on the left to the dimension on the right (D1 first, then D2), and apply on the measure (M1) in the last (*Check out [Filtering Order of Operations](/docs/filters/#filtering-order-of-operations.md) doc for more explanation*). Therefore, when you applied the condition on D2 (`product_name`), then only D2 and measure (M1) will be affected.

With that being said, when enabling `Show rows with no data:`

- The value in D2 will be filtered to show values containing “Jeans” and all other values not containing “Jeans” will be shown as null.
- It is the same with M1 which shows values when D2 has values and shows “null” when D2 is “null”
- The condition doesn’t affect D1. Therefore, D1 has values (not null)

## How to solve it?

Just simply move the D2 on top (above the D1) or un-enable the `Show rows with no data` feature. In this case, when you apply the condition on D2, D2 should show the value as filtered instead of showing null.

![](https://cdn.holistics.io/docs/filter/solve_no_data.png)
