---
title: "Filter Data"
description: "Focus on what matters by narrowing your dashboard results with filters — across all visualization blocks or specific visualizations"
sidebar_label: "Filter Data"
slug: /docs/filter-data
---

# Filter Data

Whether you're tracking Q3 sales performance, analyzing customer behavior in specific regions, or investigating outliers in your metrics, filtering helps you focus on exactly what matters — without rebuilding your dashboards.

## Overview

Holistics gives you multiple ways to filter data, each designed for different exploration needs:

- **Dashboard Filters** - Control **multiple** charts at once with a single filter
- **Block Filters** - Filter **individual** charts without affecting other charts

## Dashboard Filters
When you need to see trends across your entire dashboard with a consistent lens, dashboard filters let you apply filters across all visualization blocks in a dashboard, or focus them on specific blocks.

### Using Dashboard Filters
To change a dashboard filter, find it either directly on the dashboard or in the Filter Panel. After updating the values, click Apply to see all compatible visualizations refresh with the new data.

<img alt="Applying a dashboard filter and seeing the charts update" title="" src="https://media.holistics.io/2a733261-Dashboard-Fitler---Docs.gif" width="2000" height="607" />

### Dashboard's filter panel
Once you've applied filters, you'll want to track and control what's active:
- To keep track of what filters are currently active, check the dashboard filter panel. 
- The `Reset` button in the Filter & Controls panel is used to clear all filters and restore the original data view.

<img alt="Open dashboard filter panel to see which filters is active" title="" src="https://media.holistics.io/31fe68ae-Dashboard-Fitler-Panel---Docs.gif" width="2000" height="607" />

### How Dashboard Filters Work

- Dashboard filters modify the queries of your visualization, ensuring that only data matching your criteria is displayed.

- Dashboard filters can affect all charts using the filtered field, or be configured to apply to specific visualization block only (see [Setup dashboard filter](/docs/filters)).

- Dashboard filters work even when the filtered field isn't visible in the chart. For example, filter by customer segment without showing the segment column in your revenue table.

- Your filter selections persist as you navigate and explore the dashboard. For more details on how filter persistence works, see the [Filter Persistence section](/docs/filter-data#dashboard-filter-persistence) below.

### Dashboard Filter Persistence 

When you apply dashboard filters, Holistics creates a unique URL. This means:

- **Refreshing the page won't reset filters** to their default values
- **Filtered views can be shared and bookmarked** as the URL to share or bookmark contains your filter state

To reset filters to default values, you can:
- Use your browser's back button to return to the unfiltered state
- Reset the filter in the filter panel.

---

## Block Filters

While dashboard filters give you the big picture, block filters let you drill down into specific charts without disrupting your overall view - perfect for detailed analysis while maintaining the dashboard context.

There are 2 entry points for you to modify block filters from your dashboard:
- By interacting with the visualization's action bar.
- Or by interacting directly with the visualization.

### From the visualization's action bar

Hover over any chart and click on the filter icon in the action bar. You'll see the list of currently applied conditions in your chart, then you can configure your filter conditions.

<img alt="Adjust block filter from the chart action bar" title="" src="https://media.holistics.io/a1c2d2c4-Adobe-Express---Block-Filter---Docs---Gif.gif" width="2000" height="607" />

### From table context menu
For tables, you can click on any column header and select "Filter" to filter based on that column.
<img alt="Adjust block filter from the table context menu" title="" src="https://media.holistics.io/00cc7de5-Block-filter---Context-menu.gif" width="2000" height="607" />

### From data point right-click (Coming Soon)

:::warning Upcoming feature
This is an upcoming feature. The demo will be updated once it's released.
:::

Right-click on any data point in a chart and select `Filter`. The filter popover opens with the selected dimension, allowing you to select any value you want to filter.

### How Block Filters Work
- Block filters work even when the filtered field isn't visible in the chart. For example, filter by customer segment without showing the segment column in your revenue table.
- Block filters are temporary and reset when the page refreshes. They're ideal for quick, exploratory analysis without permanently changing your dashboard view.
:::important Note
When block-level filters exist alongside dashboard filters, they combine using AND logic - both conditions must be met for the data to be rendered.
:::

## Advanced Filtering Options
Holistics also supports other advanced filtering options:

- [Cross-Filtering](/docs/cross-filtering)
- [Filter with condition group](/docs/filter-with-condition-group)
- [Top/Bottom N Filters](/docs/top-bottom-n-filter)

**Other scenarios you may encounter when applying filters**

- [Show rows with no data when applying filters](/docs/filters/show-row-no-data-applying-filter)

---
*Ready to explore your data? Start with dashboard filters for broad analysis and use block filters for detailed investigation. For interactive data discovery, explore [Cross-Filtering](/docs/cross-filtering).*