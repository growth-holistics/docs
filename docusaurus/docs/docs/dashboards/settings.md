---
title: "Canvas Settings"
description: "Learn about the various settings available for Canvas dashboards, including canvas-specific and general dashboard settings."
sidebar_label: "Canvas Settings"
slug: /docs/dashboards/settings
toc_max_heading_level: 4
---

# Canvas dashboard settings
This doc covers settings for [Canvas dashboards](/docs/dashboards/) in two categories:
- **[Layout settings](#layout-settings)** help you design and arrange components while building your dashboard. These settings are unique to canvas-based dashboards.
- **[General dashboard settings](#general-dashboard-settings)** control how your dashboard runs and displays for end users.

## Layout settings
### Grid settings
Enable **Snap to grid** to automatically align blocks to an invisible grid as you position them. This helps you create neat, consistently-spaced layouts.

When snap to grid is on, you can set the **Grid size** to control how fine or coarse the alignment points are. Smaller grid sizes give you more precision, while larger sizes enforce more spacing between elements.

![](https://media.holistics.io/e25dccf5-grid-settings.png)

### Layout assist
This setting includes smart features that make it faster and easier to arrange dashboard components:
- **Prioritize non-overlap**: Blocks automatically avoid overlapping as you drag them around. To manually layer blocks, press and hold one for 2 seconds.
- **Smart trimming**: Detects excess whitespace in your dashboard and removes it with one click.
- **Smart shifting**: Move multiple blocks together at once instead of repositioning them individually.
- **Auto-expand canvas**: The canvas grows automatically when you add blocks near the edge, so you never run out of space.

<VideoPlayer src="https://media.holistics.io/ff934d69-Layout-Assist-vid.mp4" autoplay loop muted/>

### Zoom settings
Adjust your canvas dashboard view while editing with flexible zoom controls:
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

## General dashboard settings 

<img alt="General Dashboard Settings showing the Filters auto-apply toggle in the Preferences menu" src="https://media.holistics.io/d9a135dd-general-dashboard-settings-png.png" width="800" />

:::info
These settings are only available in Reporting environment: [User access](#user-access), [Data schedules](#data-schedules), [Shareable links](#shareable-links), [Embedded analytics](#embedded-analytics).
:::

### Dashboard auto-run

Two settings control when the dashboard executes queries. Both are configured in **Dashboard Preferences** > **General**.

#### Auto-run on open

By default, dashboards run all widgets automatically when opened. You can turn this off to give viewers control over when data loads.

When disabled, the dashboard stays blank until the viewer manually triggers it:
- Click **Run Dashboard** to load all widgets
- Apply a filter to run dependent widgets
- Click **Refresh** to reload the dashboard

<VideoPlayer src="https://media.holistics.io/307a10af-disable-auto-run.mp4" />

**Benefits of disabling:**
- Give viewers control over when to load data, reducing the initial wait time
- Minimize unnecessary queries to your data warehouse
- Free up [Job Workers](/docs/jobs/queues-and-workers) for higher-priority tasks

**How to configure:**
1. Go to **Dashboard Preferences** > **General**
2. Toggle **Auto-run on open** and save your changes
3. Apply the change:
   - In **Development** mode: Publish your changes to Production
   - In **Reporting** mode: Reload the page

:::caution
This setting does not apply to [Shareable links](/docs/delivery/shareable-links), [Embed links](/embedded/single-dashboard/), and dashboard URLs with pre-applied filters.
:::

#### Auto-run on changes

When enabled, the dashboard re-runs automatically whenever a filter, control, or source visualization changes - no **Apply** button needed.
This setting is off by default to avoid unexpected query costs on dashboards with many charts or intensive queries. Builders opt in for dashboards where immediate feedback matters and query cost is acceptable.

**When to use:** Simple dashboards or dashboards used by non-technical viewers who expect data to update immediately after changing a filter.

**How to configure:**
1. Go to **Dashboard Preferences** > **General**
2. Toggle **Auto-run on changes** and save your changes
3. Apply the change:
   - In **Development** mode: Publish your changes to Production
   - In **Reporting** mode: Reload the page

<VideoPlayer src="https://media.holistics.io/ccb57e40-auto-run-on-changes.mp4" />

### Cache settings

Control how long dashboard query results are stored before refreshing. Caching speeds up load times and reduces data warehouse load by reusing recent results. This is useful when your data updates infrequently or when many users access the same dashboard.

Learn more: [Data caching](/docs/performance/data-caching.md)

### Timezone settings

Set the timezone for how dates and times display in your dashboard. This ensures all users see data in the correct time context, which is especially important for time-sensitive metrics or teams across different regions.

Learn more: [Dashboard timezone](/docs/datetimes/timezones#2-dashboard-timezone)

### User access
Control who can view and edit your dashboard. Learn more: [Dashboard-level permissions](/docs/admin/permission-system#dashboard-level-permission)

### Data schedules
Set up automated email deliveries of your dashboard on a recurring schedule. Learn more: [Data schedules](/docs/delivery/external)

### Shareable links
Create public or password-protected links to share your dashboard with people outside your workspace. Shareable links let you distribute dashboards without requiring recipients to have a Holistics account, making it easy to share insights with clients, partners, or stakeholders.

Learn more: [Shareable links](/docs/delivery/shareable-links)

### Embedded analytics
Configure settings for embedding your dashboard in external applications, websites, or internal tools. This allows you to integrate Holistics dashboards into your product or portal while maintaining security and branding.

Learn more: [Embedded analytics](/embedded/)
