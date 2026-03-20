---
title: "Quick dashboard"
description: "Quick dashboard is the dashboard 3.0 (Legacy) that we still maintain for tenants using the 3.0 version. This dashboard has limited functionalities compared to Canvas dashboard, and we are in the process of deprecating Quick dashboard, expected by the end of 2026."
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
toc_max_heading_level: 3
---

:::warning
This is a legacy dashboard. For all new dashboards, use **[Canvas dashboard](/docs/dashboards/)**.
:::

:::info
Holistics offers two dashboard types:
- **[Canvas dashboard](/docs/dashboards/)**: Our latest, most innovative dashboard. We highly recommend using canvas dashboards for the best experience and advanced customization.
- **Quick dashboard**: Now a legacy version. This version has been deprecated for all new accounts created since **February 10, 2026**. Existing accounts can disable it via the Administration settings. [Learn more](#how-to-deprecate-the-quick-dashboard).

For more details on the differences between these two dashboard types, see [this comparison section](/docs/dashboards/quick-dashboards#compare-canvas-dashboard-and-quick-dashboard).
:::

## Introduction

Quick dashboard is a **collection of widgets** that help you tell a story or paint a big picture of your organization. This is where you save your ad-hoc data exploration into something permanent and deliver continuous value to your end users.

We are still maintaining quick dashboards for tenants using Holistics 3.0, but plan to deprecate it. Learn more [**here**](/docs/dashboards/#3-im-using-both-canvas-dashboards-and-quick-dashboards-is-the-older-version-going-to-be-deprecated-and-when).

## Quick dashboard editor

<img alt="quick-dashboard-editor" title="quick-dashboard-editor" src="https://media.holistics.io/0d033b62-quick-dashboard-editor.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

1. **Main editor:** The main area to build the dashboard and apply interactive controls.
2. **Settings & deliver data:** Edit dashboard time zones, cache, other preferences, and deliver dashboard with export and shareable link.
3. **Generate canvas dashboard:** Create another version in canvas dashboard. You will now have two dashboards: the original quick dashboard and the new canvas dashboard.

## Quick dashboard components

A Quick Dashboard is composed of [**Widgets**](/docs/dashboards/quick-dashboards#widgets) and [**Filters**](/docs/dashboards/quick-dashboards#filters).

### Widgets

There are two types of widgets: **Report widget** and **Text widget**.

- **Report widgets** are used to visualize your data. Since Report widgets are backed by datasets, you can freely explore the underlying data. For more information on the types of reports, you can refer to [Visualization](/docs/visualizations/).

  <img src="https://cdn.holistics.io/docs/readme/319316e-ExploreEverywhere_Explorer.gif" alt = "Report widgets" title = "Report widgets" auto />

- **Text widgets** are used to provide additional instructions, context, and warnings directly in your dashboard. The widget supports **Markdown**, which should serve your most common formatting requirements. Learn more with [Text, Markdown, HTML](/docs/canvas-dashboard/text-block).

  <img src="https://media.holistics.io/6ba01151-docs-quick-dashboard-text-widget.png" alt="Text widgets" title="Text widgets" auto/>

### Filters

[Filters](/docs/filters/) allow viewers to limit results to specific data of interest. When interacting with the dashboard filter (selecting operators, filter values...), a relevant `WHERE` condition applies to widgets using it.

<VideoPlayer src="https://media.holistics.io/d056867d-docs-quick-dashboard-filters.mp4" autoplay loop muted />

## How to create a quick dashboard

### Create a dashboard

- **Create from scratch**: You can create a new Quick Dashboard from several places in Reporting: From top navigation bar, from left sidebar, or inside a folder.

  <VideoPlayer src="https://media.holistics.io/eaaccbbc-docs-quick-dashboard-create-dashboard-from-scratch.mp4" autoplay loop muted />


- **Save explore result to a dashboard:** When you find something meaningful when [exploring a dataset](https://docs.holistics.io/docs/data-exploration), you can save your results. Holistics allows you to save exploration results directly to an existing dashboard or to a new one.

  <VideoPlayer src="https://media.holistics.io/a84450da-docs-quick-dashboard-create-dashboard-from-dataset-exploration.mp4" autoplay loop muted />

### Add widgets and filters

After creating a dashboard, you can start adding widgets and filters directly from the dashboard page. 

<VideoPlayer src="https://media.holistics.io/a6ad6bdc-docs-quick-dashboard-add-widgets-filters.mp4" autoplay loop muted />


## Compare Canvas dashboard and Quick dashboard
<table>
  <thead style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}>
    <tr>
      <th></th>
      <th><b>Canvas Dashboard (Recommended)</b></th>
      <th><b>Quick Dashboard</b></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Definition</b></td>
      <td>A flexible canvas that generates code underneath the hood for analysts to easily maintain and scale your dashboard.</td>
      <td>A simple, built for solo analysis, suitable when you need an ad-hoc report.</td>
    </tr>
    <tr style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}>
      <td colspan="3"><b>Development</b></td>
    </tr>
    <tr>
      <td><b>Layout</b></td>
      <td>Freely arrange visualizations, texts, filters, etc. anywhere on Canvas</td>
      <td>Visualizations, and texts are arranged onto fixed-size grids. Filters and dashboard controls are always on top</td>
    </tr>
    <tr>
      <td><b>As-code definition</b></td>
      <td>Declarative AML as-code definition</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td><b>Reusability</b></td>
      <td>Inherit AML's reusability</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td><b>Version control</b></td>
      <td>Version control with Git integration</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td><b>Development experience</b></td>
      <td>Develop dashboard in Modeling layer. Changes are applied after publishing to production</td>
      <td>Develop dashboard in Reporting layer. Changes are automatically applied</td>
    </tr>
    <tr style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}>
      <td colspan="3"><b>View & Interaction</b></td>
    </tr>
    <tr>
      <td><b>Responsiveness & Scaling</b></td>
      <td>Keep the dashboard ratio. Allow users to zoom in/out the dashboard to fit their screen. Control the size of canvas in pixels</td>
      <td>Auto-resize the dashboard to fit the users' screen. Dashboards look differently on different screens</td>
    </tr>
    <tr>
      <td><b>Filters, Date Drills, Period Comparison</b></td>
      <td>Place anywhere within dashboard. Support easy reset to default values</td>
      <td>Always stay on top of dashboard. Manually reset to default values</td>
    </tr>
    <tr>
      <td><b>Cross-filtering</b></td>
      <td>Support ability to selectively apply/exclude cross-filtering to a subset of visualizations. Cross-filtering triggers when clicking on <code>Apply controls</code></td>
      <td>When enabled, cross-filtering is applied to the whole dashboard (among visualizations using the same datasets). Cross-filtering automatically triggers on click</td>
    </tr>
    <tr>
      <td><b>Drill-through</b></td>
      <td>Support Drill-through between multiple Canvas Dashboards</td>
      <td>Support Drill-through between multiple Quick Dashboards</td>
    </tr>
    <tr>
      <td><b>Export</b></td>
      <td><b>Export dashboard:</b> Support export as PNG/PDF</td>
      <td><b>Export visualizations:</b> Support export as PDF/Excel/CSV</td>
    </tr>
    <tr>
      <td><b>Data Schedules</b></td>
      <td colspan="2">Support send to Email / Slack / Google Sheets / SFTP</td>
    </tr>
    <tr>
      <td><b>Data Alerts</b></td>
      <td colspan="2">Support send alerts to Email / Slack / Webhook </td>
    </tr>
    <tr>
      <td><b>Embedded Analytics</b></td>
      <td colspan="2">Support create Embed Link in Dashboard Preferences</td>
    </tr>
    <tr>
      <td><b>Explore data from dashboards</b></td>
      <td><b>Admin, Analyst, and Explorer</b> can explore a visualization in a dashboard, but cannot save the exploration results</td>
      <td><b>Admin, Analyst, and Explorer</b> can explore a visualization in a dashboard, and save the exploration results to another dashboard</td>
    </tr>
    <tr>
      <td><b>Private dashboards</b></td>
      <td>Not supported</td>
      <td><b>Admin, Analyst, and Explorer</b> can create new dashboards in private workspace.</td>
    </tr>
  </tbody>
</table>

## FAQ

### How to deprecate the quick dashboard

**Behavior after deprecation:**

- Can view, edit, and delete existing quick dashboards
- Can't create new quick dashboard

**How to deprecate:**

- Access the **Administration settings > Settings > Legacy features**
- Choose to disable the quick dashboard

<img alt="Disable quick dashboard in legacy features" title="Disable quick dashboard in legacy features" src="https://media.holistics.io/73ceba63-docs-admin-settings-disable-quick-dashboard.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />
