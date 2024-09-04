---
title: 'Show Rows with No Data'
description: "Highlight gaps in your data with Holistics's Shows rows with no data feature"
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>

By default, Holistics will not present items with no data when exploring the dataset.

For example, you have 2 models `users` and `orders`, the relationship between them is 1 to many. If you want to understand how many orders each user has, you will add in 2 fields: `users.name` and `count(orders.id)`. However, we will exclude users that have not made any purchases.

The **Show rows with no data** feature let you include data rows and columns that don't contain measure data (blank measure values).

<img alt="Show Items With No Data" title="" src="https://cdn.holistics.io/docs/dataset/show-items-with-no-data.png" width="702" height="587" />

## How to set up?

In order to include items with no data, you can toggle on the option `Show rows with no data`
 under `STYLE` > `Others` in our Visualization Settings. Please refer to the video below:

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/dataset/show-row-with-no-data.mp4" autoplay="autoplay" muted loop controls width="1920" height="1080"></video>
</figure>

<!--<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/datasets/demo-include-empty-row.mp4" autoplay="autoplay" muted loop controls width="1280" height="720"></video>
</figure> -->

## Related topics

- [Show rows with no data when applying filter](/docs/filters/show-row-no-data-applying-filter.md)