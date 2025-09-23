---
title: "Filter Data"
description: "Focus on what matters by narrowing your dashboard results with filters — across all widgets or specific visualizations"
sidebar_label: "Filter Data"
slug: /docs/filter-data
---

# Filter Data

Holistics supports filtering, allowing you to narrow down results by time, customer segment, product category, or any other dimension. This helps reduce noise and keeps you focused on the insights that matter most to your business goals.

## Overview

Holistics gives you multiple ways to filter data, each designed for different exploration needs:

- **Dashboard Filters** - Control all charts at once with global filters
- **Block Filters** - Filter individual charts without affecting others
- **Cross Filtering** - Click on any chart to automatically filter related charts

This document covers Dashboard Filters and Block Filters. For Cross Filtering, see the [Cross-Filtering](/docs/cross-filtering) document.

## Dashboard Filters

Dashboard filters let you apply filters across all widgets in a dashboard, or focus them on specific visualizations.

### Using Dashboard Filters

- First, look for dropdowns, date pickers, text inputs, or other filter controls in your dashboard - your dashboard builder could usually locate those at the top of the page.
- Once you've found the filters you want to use, adjust them to your desired values.
- After making your selections, click the `Apply` button to activate the filters across your dashboard. You'll immediately see all compatible visualizations refresh with the filtered data, giving you a focused view of your specific data subset.

<img alt="Applying a dashboard filter and seeing the charts update" title="" src="https://media.holistics.io/2a733261-Dashboard-Fitler---Docs.gif" width="2000" height="607" />

- To keep track of what filters are currently active, check the dashboard filter panel. 
- The `Reset` button in the Filter & Controls panel is used to clear all filters and restore the original data view.

<img alt="" title="" src="https://media.holistics.io/31fe68ae-Dashboard-Fitler-Panel---Docs.gif" width="2000" height="607" />



### How Dashboard Filters Work

- Dashboard filters modify the queries of your visualization, ensuring that only data matching your criteria is displayed.

- Dashboard filters can affect all charts using the filtered field, or be configured to apply to specific widgets only (see [Setup dashboard filter](/docs/filters)).

- Dashboard filters work even when the filtered field isn't visible in the chart. For example, filter by customer segment without showing the segment column in your revenue table.

- Your filter selections persist as you navigate and explore the dashboard. For more details on how filter persistence works, see the [Filter Persistence section](/docs/filter-data#dashboard-filter-persistence) below.

### Dashboard Filter Persistence 

When you apply dashboard filters, Holistics creates a URL parameter called "fstate" that saves your chosen filter values. This means:

- **Refreshing the page won't reset filters** to their default values
- **Filtered views can be shared and bookmarked** as the URL to share or bookmark contains your filter state

To reset filters to default values, you can:
- Go back in your browser to return to the unfiltered state
- Delete the "fstate" parameter from the URL manually
- Reset the filter in the filter panel.

---

## Block Filters

Block filters let you filter single visualizations without affecting others - perfect for detailed analysis while still maintaining the dashboard context.


There are 3 entry points for you to modify block filters from your dashboard:

### From the chart action bar

Hover over any chart and click on the filter icon in the action bar. You'll see the list of currently applied conditions in your chart, then you can configure your filter conditions.

<img alt="" title="" src="https://media.holistics.io/a1c2d2c4-Adobe-Express---Block-Filter---Docs---Gif.gif" width="2000" height="607" />

### From the table context menu
For tables, you can click on any column header and select "Filter" to filter based on that column.
<img alt="" title="" src="https://media.holistics.io/00cc7de5-Block-filter---Context-menu.gif" width="2000" height="607" />

### From the right-click menu of a data point

:::warning Upcoming feature
This is an upcoming feature. The demo will be updated once it's released.
:::

Right-click on any data point in a chart and select `Filter`. The filter popover opens with the selected dimension, allowing you to select any value you want to filter.

### How Block Filters Work
- When block-level filters exist alongside dashboard filters, they combine using AND logic - both conditions must be met for the data to be rendered.
- Block filters work even when the filtered field isn't visible in the chart. For example, filter by customer segment without showing the segment column in your revenue table.
- Block filters are temporary and reset when the page refreshes. They're ideal for quick, exploratory analysis without permanently changing your dashboard view.


## Advanced Filtering Options
Holistics also supports other advanced filtering options:

- [Cross-Filtering](/docs/cross-filtering)
- [Filter with condition group](/docs/filter-with-condition-group)
- [Top/Bottom N Filters](/docs/top-bottom-n-filter)

#### **Other scenarios you may encounter when applying filters**

- [Show rows with no data when applying filters](/docs/filters/show-row-no-data-applying-filter)


---
*Ready to explore your data? Start with dashboard filters for broad analysis and use block filters for detailed investigation. For interactive data discovery, explore [Cross-Filtering](/docs/cross-filtering).*