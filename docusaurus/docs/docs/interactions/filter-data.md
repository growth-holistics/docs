---
title: "Filter Data"
description: "Focus on what matters by narrowing your dashboard results with filters — across all visualization blocks or specific visualizations"
sidebar_label: "Filter Data"
slug: /docs/filter-data
---

# Filter Data

Holistics supports filtering, allowing you to narrow down results by time, customer segment, product category, or any other dimension. This helps you focus on exactly what matters — without rebuilding your dashboards.

With Holistics filters, you can:
- Filter multiple visualizations at once
- Track which filters are active on your dashboard
- Share dashboard with prefilled filters
- Filter a single visualization without affecting others

## Filter multiple visualizations at once

**Dashboard filters** apply the same filter across multiple visualizations simultaneously, helping you analyze your entire dashboard through a consistent lens.

<VideoPlayer src="https://media.holistics.io/873af963-Dashboard-Filter---Docs---Latest-v2.mp4" />

### How it works and behaviors
- **Filters work on fields not displayed in the visualization** - Dashboard filters work even when the filtered field isn't displayed in the visualization. For example, filter by customer segment without showing the segment column in your revenue table.

- **Filters can be scoped** - Dashboard filter can be configured to affect all visualization blocks on the dashboard, or limit them to specific visualizations only (see [Setup dashboard filter](/docs/filters)).

## Track and manage filters across dashboard

When working with dashboards containing a large number of visualizations and filter mappings, understanding which filters affect which visualizations can become challenging—especially as you navigate between tabs. 

The **controls & filters panel** provides a centralized view to help you manage this complexity.

<img alt="" title="" src="https://media.holistics.io/e9803bde-Controls---filters-panel--resized-.png" width="1089" height="625" />

<p></p>
What you can do with the **controls & filters panel**:

- Quickly locate any filter on the dashboard
- Apply filters directly from the panel
- See changed filters (marked with purple dots)
- Reset filters at current tab, specific tabs, or entire dashboard
- View which visualizations each filter maps to and identify unmapped filters

## Share dashboard with filters
When you apply dashboard filters, the URL automatically updates to include your filter state (e.g., `dashboard/sales-overview?_fstate=qKs9pdVM`). Share this URL with others to give them the exact same filtered view — perfect for highlighting specific insights or focusing discussions on relevant data.
<img alt="" title="" src="https://media.holistics.io/6e44d9c9-Share-dashboard-with-filter.png" width="1089" height="625" />


## Filter a single visualization

Use **local conditions** to filter individual visualizations without affecting the rest of your dashboard. These temporary filters are ideal for drilling into specific data points during exploration.

You can apply local conditions in two ways: through quick filtering (right-click) for instant actions, or through the visualization toolbar for more complex conditions.

### Quick filtering with right-click

Right-click different elements in your visualization for context-specific filtering options:

**Include/Exclude values** — Right-click on x-axis labels or legend items that show dimension values to keep only specific segments or remove outliers from your analysis.
<VideoPlayer src="https://media.holistics.io/b1f40049-Quick-filtering---X-axis---With-background.mp4" />

**Apply Top N / Bottom N** — Right-click on legend items that display metric names to instantly focus on your highest or lowest performing segments.
<VideoPlayer src="https://media.holistics.io/b2a16443-Quick-filtering---Top---Bottom-N.mp4" />

**Filter by value** — Right-click on any data point to filter using greater than (`>`) or less than (`<`) comparisons. Perfect for finding all values above a threshold or identifying outliers that exceed specific targets.
<VideoPlayer src="https://media.holistics.io/7e3ca858-Quick-filter---Data-point.mp4" />

### Using the visualization's toolbar

For more filtering options, hover over any chart and click the filter icon in the toolbar. You'll see all currently applied conditions and can configure additional filter logic.
<VideoPlayer src="https://media.holistics.io/0cb5baca-Block-filter---Docs.mp4" />

### How it works and behaviors

- **Filters work on fields not displayed in the visualization** - Local conditions work even when the filtered field isn't displayed in the visualization. For example, filter by customer segment without showing the segment column in your revenue table.

- **Local conditions are temporary** and reset when the page refreshes. They're ideal for quick, exploratory analysis without permanently changing your dashboard view.

- **Local conditions combine with dashboard filters** - When both exist, they use AND logic, meaning both conditions must be met for data to be rendered.
---

## Advanced Filtering Options
Holistics also supports other advanced filtering options:

- [Cross-Filtering](/docs/cross-filtering)
- [Filter with condition group](/docs/filter-with-condition-group)
- [Top/Bottom N Filters](/docs/top-bottom-n-filter)

**Other scenarios you may encounter when applying filters**

- [Show rows with no data when applying filters](/docs/filters/show-row-no-data-applying-filter)

---
*Ready to explore your data? Start with dashboard filters for broad analysis and use local conditions for detailed investigation. For interactive data discovery, explore [Cross-Filtering](/docs/cross-filtering).*