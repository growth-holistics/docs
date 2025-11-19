---
title: "Fill Missing Values in Running Totals"
description: "Enable the fill_missing parameter in the running_total() function to handle gaps in pivot tables."
sidebar_label: "Fill Missing in Running Total"
slug: 2025-05-fill-missing-running-total
date: 2025-05-14
---

# ⛳ Fill missing values in running totals

Ever created a running total that worked perfectly in a simple table, but showed gaps when you pivoted by another dimension? We've added a solution for that.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/iL-FrLFffnY?si=FRqnd98Xat4iwhsg&autoplay=1&mute=1&loop=1&playlist=iL-FrLFffnY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

## Learn more

See the full documentation: [running_total function reference](/as-code/reference/running_total#fill-missing-values-due-to-pivot-mechanism)

:::info Note
The `fill_missing` parameter defaults to `false` to maintain backward compatibility with existing queries. Add `fill_missing: true` only when you need to fill missing pivot combinations.
:::
