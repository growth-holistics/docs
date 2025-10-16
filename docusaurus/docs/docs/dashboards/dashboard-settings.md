---
title: "Canvas Dashboard Settings"
description: "Learn about the various settings available for Canvas dashboards, including canvas-specific and general dashboard settings."
sidebar_label: "Canvas Dashboard Settings"
slug: /docs/dashboards/dashboard-settings
toc_max_heading_level: 3
---

# Canvas Dashboard Settings
This doc covers settings for [Canvas dashboards](/docs/dashboards/) in two categories:
- **[Canvas Settings](#canvas-dashboard-settings)** help you design and arrange components while building your dashboard. These settings are unique to canvas-based dashboards.
- **[General Dashboard Settings](#general-dashboard-settings)** control how your dashboard runs and displays for end users.

## Canvas Settings
### Grid Settings
Enable **Snap to grid** to automatically align blocks to an invisible grid as you position them. This helps you create neat, consistently-spaced layouts.

When snap to grid is on, you can set the **Grid size** to control how fine or coarse the alignment points are. Smaller grid sizes give you more precision, while larger sizes enforce more spacing between elements.

![](https://media.holistics.io/e25dccf5-grid-settings.png)

### Layout Assist
This setting includes smart features that make it faster and easier to arrange dashboard components:
- **Prioritize non-overlap**: Blocks automatically avoid overlapping as you drag them around. To manually layer blocks, press and hold one for 2 seconds.
- **Smart trimming**: Detects excess whitespace in your dashboard and removes it with one click.
- **Smart shifting**: Move multiple blocks together at once instead of repositioning them individually.
- **Auto-expand canvas**: The canvas grows automatically when you add blocks near the edge, so you never run out of space.

<VideoPlayer src="https://media.holistics.io/ff934d69-Layout-Assist-vid.mp4"  autoplay loop muted/>

### Zoom Settings
Adjust your canvas dashboard view while editing with flexible zoom controls.

Available zoom options: 
- **Zoom in/out**: Adjust your dashboard view incrementally
- **Zoom to 100%**: Return to actual size of the dashboard
- **Fit to width**: Scale dashboard to match your screen width
- **Fit to page**: Fit the entire dashboard in your viewport
You can also enter a custom zoom percentage directly in the zoom field.

![](https://media.holistics.io/4a9ca4bd-zoom-settings.png)

#### Set a default zoom level
To make a canvas dashboard always open at a specific zoom level:
1. In edit mode, adjust zoom to your preferred view
2. Click **Make current zoom default** and save your changes

## General Dashboard Settings
### Disable Dashboard Auto-run
By default, dashboards automatically run all their widgets when a user opens them. While this provides instant results, you may want to disable auto-run to:
- Give users control over when to load data (reducing wait times)
- Minimize unnecessary queries to your data warehouse
- Free up [Job Workers](/docs/job-queues-and-workers) for higher-priority tasks

#### How to turn off auto-run:
1. Go to **Dashboard Preferences** > **General**
2. Turn off the dashboard auto-run and save your change
3. Apply the change:
   - If editing in **Development**: Publish your changes to Production
   - If editing in **Reporting**: Reload the page

When auto-run is off, the dashboard stays blank until you:
- Click **Run Dashboard** to load all widgets
- Apply filters to run specific widgets
- Click **Refresh** to reload the dashboard

<VideoPlayer src="https://media.holistics.io/307a10af-disable-auto-run.mp4" />

:::caution
This setting is NOT applicable for [Shareable links](/docs/delivery/shareable-links), [Embed links](/docs/embedded-analytics/single-dashboard/), and dashboard URLs with pre-applied filters.
:::

### Cache Settings

Control how long dashboard query results are stored before refreshing. Caching speeds up load times and reduces data warehouse load by reusing recent results. This is useful when your data updates infrequently or when many users access the same dashboard.

Learn more: [Data Caching](/docs/data-caching.md)

### Timezone Settings

Set the timezone for how dates and times display in your dashboard. This ensures all users see data in the correct time context, which is especially important for time-sensitive metrics or teams across different regions.

Learn more: [Dashboard Timezone](/docs/datetimes/timezones#2-dashboard-timezone)