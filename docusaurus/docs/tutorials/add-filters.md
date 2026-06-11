---
title: "Add Filters to Dashboard"
description: "Add Field Filters (tied to a Dataset field) or Manual Filters (with a custom data type and widget) to a dashboard so viewers can slice the data interactively."
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dashboard](/docs/dashboards)
- [Dashboard component: Filters](/docs/filters/index.md)
:::

A static dashboard may be good for a quick overview of the matter, but **it is not useful enough if your viewers cannot interact with it to explore the data themselves**. Let's add some [filters](docs/filters/index.md) to help them do that!

<!-- comment this out as I'm not sure what this pic do -->
<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-00.png" width="1268" height="800" /> -->

In Holistics, there are two filter categories: **[Field Filters](/docs/filters/field-filters.md)**, and **Manual Filters** **([Text](/docs/filters/text-filters.md), [Number](/docs/filters/number-filters.md), [Date](/docs/filters/date-filters), [True/False](/docs/filters/truefalse-filters.md)).**

- **[Field Filter](/docs/filters/field-filters.md)** works in a streamlined way: it gets filter values from a field in a Dataset, on the data type of that field, and automatically map to widgets using that Dataset.

- On the other hand, with **Manual Filter**, we specify the filter data type manually, and have to manually map it to the desired widgets.

:::info Field Filters or Manual Filters?
Field Filter works best when your dashboard has multiple widgets created from the same Dataset, while Manual Filter suits the situation when you have widgets coming from different Datasets.
:::

In the following example, we will add a `Release Date filter` to our dashboard:


<VideoPlayer src="https://cdn.holistics.io/product/tutorials-add-filter-20250119-552.mp4" />
