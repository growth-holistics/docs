---
slug: 2025-06-dynamic-data-source
---

# 🧨 Dynamic Data Sources

## Introduction

In some scenario, you want to **point the dashboards to different data source (database or data warehouse) dynamically**, based on who's viewing the report or whether it's in production or dev mode.

![Dynamically pointing Holistics to different data sources](https://cdn.holistics.io/product/modeling-dynamic-ds-new-20241021-332.png)

Thanks to its programmable nature, Holistics can support this capability natively. This will enable popular use cases such as:
- **Clients Dashboarding**: Build the same set of models/datasets/dashboards for clients but different data source for each client underneath.
- **Dev/Prod environment**: Dynamically switch the underlying data sources (from dev → prod and vice versa) based on the environment that analysts are working on
- **Dynamic data sources for embedded analytics**: Embedded analytics but different customers use different databases.

:::info
For those of you who separate dev and prod environments based on schema instead of the data source, please refer to our [release note about **dynamic schemas**](/release-notes/2025-06-dynamic-schema).
:::

## Demo

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/_rS7fXbuS2g?si=x-HoEzUjKbMDbJ4p" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>


For more information, please refer to our doc about [Dynamic Data Sources](/docs/development/dynamic-data-source)