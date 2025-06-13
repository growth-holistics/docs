---
title: "Dashboard overview"
description: "Currently, we have Canvas Dashboard and Quick Dashboard co-exists. This document introduce the key difference that makes them "
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
slug: /docs/dashboard-overview
---

## Introduction

Dashboards help you create interactive data presentations that let you tell compelling stories with your data or paint a bigger picture of your organization.

<!-- ### Understand the concept -->

The dashboard is made up of modular units called **building blocks** arranged inside the **editor**. Think of them like Lego blocks, and your editor is the base board, with these blocks sitting on top.

### Type of Dashboards

There are two types of dashboards in Holistics:

- **Canvas Dashboard** (Recommended): A flexible canvas that generates code underneath the hood for analysts to easily maintain and scale your dashboard.
- **Quick Dashboard** (Legacy): A simple, built for solo analysis, suitable when you need an ad-hoc report.

### Which dashboard to use

<table style={{width: '100%', tableLayout: 'auto'}}>
  <thead>
    <tr>
      <th>Criteria</th>
      <th style={{width: '40%'}}>Canvas Dashboard (Recommended) </th>
      <th style={{width: '40%'}}>Quick Dashboard (Legacy)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style={{fontWeight: 'bold' }} >Purpose</td>
      <td>Build dashboards that scale and apply to teams, organizations</td>
      <td>Solo exploring data or creating ad hoc reports</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Layout & Customization</td>
      <td>Support multiple tabs, customized themes, and mobile-friendly</td>
      <td>Single tab, and auto-layout</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Collaboration</td>
      <td>Has Code editor and Visual editor, with dedicated development workflow to ensure changes are reviewed</td>
      <td>Edit and directly push to production</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Version control</td>
      <td>Version control with Git integration</td>
      <td>Not supported</td>
    </tr>
  </tbody>
</table>

For detailed comparison, refer to this part [Compare Canvas Dashboard and Quick Dashboard](#compare-canvas-dashboard-and-quick-dashboard)
## Editor Tour

Editor is where you would be editing and viewing your dashboard. Depending on the types of dashboards you are choosing, the editor will be different.

### Canvas Dashboard Editor

The Canvas Dashboard workspace is where you build your dashboards. It offers a seamless transition between a familiar drag-and-drop visual editor and a powerful code editor for programmatic creation.
<img alt="canvas-dashboard-editor" title="canvas-dashboard-editor" src="https://media.holistics.io/1e046c55-canvas-dashboard-editor.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

1. **Edit modes toggle:** Change to your preferred editor mode, including Code, Dual, or Visual.
2. **Tabs**: View and edit different views of your dashboard.
3. **Settings & Customization:** View and edit dashboard settings such as Cache, Time zone, Themes, Preview by Device (Laptop/Mobile), and Filter Management.
4. **Code editor:** View and edit your dashboard in code. Click Update to view changes in the Visual editor
5. **Visual editor:** View and edit your dashboard in a GUI. Changes automatically update the dashboard code
6. **Toolbar:** Add analytics blocks to enrich your Canvas Dashboard. You can drag the toolbar around the visual editor
7. **Zoom control:** Configure the zoom level.
8. **Block’s context menu:** When clicking on a block, a context menu appears on the top left corner of that block. It contains settings and operations relating to the selected block.

### Quick Dashboard Editor

<img alt="quick-dashboard-editor" title="quick-dashboard-editor" src="https://media.holistics.io/0d033b62-quick-dashboard-editor.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

1. **Main Workspace:** The main area to build the dashboard and apply interactive controls.
2. **Settings & Deliver data:** Edit dashboard time zones, cache, other preferences, and deliver dashboard with export and shareable link.
3. **Convert to Canvas:** Create another version in Canvas Dashboard. You will now have two dashboards: the original Quick Dashboard and the new Canvas Dashboard.

## Building Blocks

Building blocks are the Legos that sit on top of your workspace. There are three analytics block types: [Text](#text-block), [Visualization](#visualization-block), and [Interactive Controls](#interactive-control-block) (such as Filters, Period Comparisons, and Date Drills). Together, these blocks allow you to present, engage with, and enhance the context of your data robustly.

### Text Block

<img alt="reporting-intro-to-blocks-text-blocks" title="reporting-intro-to-blocks-text-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-text-blocks-20241011-316.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

Text blocks allow you to incorporate context and information into your dashboard. They are Markdown-supported, which should serve your most common formatting requirements. You can use this to add text, images, or embed videos, etc.

For more information, you can refer to [Text Block](/docs/canvas-dashboard/text-block).

### Visualization Block

<img alt="reporting-intro-to-blocks-viz-blocks" title="reporting-intro-to-blocks-viz-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-viz-blocks-20241011-314.png" width="1800" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

Visualization blocks allow you to add a variety of visualizations, including custom charts. Each block contains a single visualization. A dashboard can have multiple visualization blocks created from different datasets. Since it was backed by datasets, you can also freely [explore the data](/docs/data-exploration) of each block.

For more information, you can refer to [Visualizations](/docs/visualizations/).

### Interactive Control Block

<img alt="reporting-intro-to-blocks-ic-blocks" title="reporting-intro-to-blocks-ic-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-ic-blocks-20241011-315.png" width="2000" height="1000" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

Interactive Control blocks — such as Filters, Period Comparisons, and Date Drills — allow you to manipulate data and add interactivity to your Dashboard.

- In **Canvas Dashboard**: You can move this block anywhere within the canvas.
- In **Quick Dashboard**: This block is fixed at the header of the dashboard.

For more information, you can refer to [Filter](/docs/filters/), [Period Comparison](/docs/period-comparison), [Date Drill](/docs/interactions/date-drills).

### Reused blocks

Reused Blocks let you define a single “main block” and reference it in many dashboards. That way, you can build it once and reuse it multiple times, while having the flexibility to customize where needed.

For more information, you can refer to [Reused blocks](/docs/reused-blocks).

## FAQ

<h3> How can we get access to the Canvas Dashboard?</h3>

The canvas dashboard is only available on Version 4.0. To get access to this kind of dashboard, you can [migrate to our 4.0 version](/as-code/3.0-to-4.0-migration).

<h3> What would happen to my existing dashboards if I migrate from version 3.0 to 4.0 to get Canvas Dashboard?</h3>

There will be no changes. Version 4.0 supports both Canvas Dashboard and Quick Dashboards, so your existing dashboards will continue to work as expected.

However, we strongly recommend that you convert to Canvas Dashboard to unlock all of the as-code editing, greater flexibility, and advanced customization.

<h3> When will Quick Dashboard be deprecated, and what happens next?</h3>

While there is currently no finalized plan, we are considering the end of 2025 as the earliest potential timeframe for deprecating Quick Dashboard.

We will provide customers with at least 6 months’ advance notice before any deprecation occurs, once the timeline is confirmed.

_Last updated: Jun 2025_

<h3 id = "how-to-generate-a-canvas-dashboard-from-a-quick-dashboard"> How to generate a Canvas Dashboard from a Quick Dashboard? </h3>

**Prerequisites**

- Available on Version 4.0.
- To make changes on both the Development and Reporting environments, you must be an Admin, Analyst.
- If you are an Explorer, you can only make changes to Reporting if you meet both conditions:
  - An Admin has enabled the “Allow direct Dashboard Editing in Reporting” option.
  - You have been granted the “Edit” permission for the current quick dashboard.

**How-to**

Open an existing Quick Dashboard and click on `Generate Canvas Dashboard`, and click on `Generate`. A new dashboard is created in Development.
:::info
The existing Quick Dashboard will not be affected by this process. You will now have two dashboards: the original Quick Dashboard and the new Canvas Dashboard.
:::

<video src="https://media.holistics.io/038494e7-generate-canvas-dashboard-from-quick-dashboard.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://media.holistics.io/038494e7-generate-canvas-dashboard-from-quick-dashboard.mp4">download it</a>
  and watch it with your favorite video player!
</video>

<h3 id="compare-canvas-dashboard-and-quick-dashboard">What’s the difference between Canvas Dashboard and Quick Dashboard?</h3>

<table style={{width: '100%', tableLayout: 'auto'}}>
  <thead>
    <tr>
      <th></th>
      <th>Canvas Dashboard</th>
      <th><a href="/docs/dashboards">Quick Dashboard</a></th>
    </tr>
  </thead>
  <tbody>
    <tr>
        <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>Development</b></td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }} >Layout</td>
      <td>Freely arrange visualizations, texts, filters, etc. anywhere on Canvas</td>
      <td>Visualizations, and texts are arranged onto fixed-size grids. Filters and dashboard controls are always on top</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>As-code definition</td>
      <td>Declarative AML as-code definition</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Reusability</td>
      <td>Inherit AML’s reusability</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Version control</td>
      <td>Version control with Git integration</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Development experience</td>
      <td>Develop dashboard in Modeling layer<br/>Changes are applied after publishing to production</td>
      <td>Develop dashboard in Reporting layer<br/>Changes are automatically applied</td>
    </tr>
    <tr>
        <td colspan="3" style={{ backgroundColor: 'var(--ifm-color-success-contrast-background)' }}><b>View & Interaction</b></td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Responsiveness & Scaling</td>
      <td>Keep the dashboard ratio. Allow users to zoom in/out the dashboard to fit their screen.<br/>Control the size of canvas in pixels</td>
      <td>Auto-resize the dashboard to fit the users’ screen. Dashboards look differently on different screens </td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Dashboard controls: Filters, Period Comparison, Date Drills</td>
      <td>Place anywhere within dashboard<br/>Support easy reset to default values</td>
      <td>Always stay on top of dashboard<br/>Manually reset to default values</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Cross-filtering</td>
      <td>Support ability to selectively apply/exclude cross-filtering to a subset of visualizations<br/>Cross-filtering triggers when clicking on <code>Apply controls</code></td>
      <td>When enabled, cross-filtering is applied to the whole dashboard (among visualizations using the same datasets)<br/>Cross-filtering automatically triggers on click</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Drill-through</td>
      <td>Support Drill-through between multiple Canvas Dashboards</td>
      <td>Support Drill-through between multiple Quick Dashboard</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Export</td>
      <td colspan="2"><strong>Export dashboard:</strong> Support export as PNG/PDF <br/><strong>Export visualizations:</strong> Support export as PDF/Excel/csv</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Data Schedules</td>
      <td colspan="2">Support send to Email / Slack / Google Sheets / SFTP</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Data Alerts</td>
      <td colspan="2">Support send alerts to Email / Slack / Webhook</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Embedded Analytics</td>
      <td colspan="2">Support create Embed Link in Dashboard Preferences</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Explore data from dashboards</td>
      <td><strong>Admin, Analyst, and Explorer</strong> can explore a visualization in a dashboard, but CAN NOT save the exploration results</td>
      <td><strong>Admin, Analyst, and Explorer</strong> can explore a visualization in a dashboard, and save the exploration results to another dashboard</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Private dashboards</td>
      <td>Not supported</td>
      <td><strong>Admin, Analyst, and Explorer</strong> can create new dashboards in private workspace</td>
    </tr>
  </tbody>
</table>
