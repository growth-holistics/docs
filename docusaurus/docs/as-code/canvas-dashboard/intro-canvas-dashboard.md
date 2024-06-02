---
title: "Canvas Dashboard"
description: "Canvas Dashboard gives greater control over the presentation of information. You can easily develop a wide range of presentations to satisfy your reporting needs, from executive dashboards, narrative reports and beyond."
slug: '/as-code/canvas-dashboard/'
sidebar_label: Introduction
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
---

:::info
This is a beta feature that's subject to additional functionalities and iterative changes.

To get access, sign up here: **[Canvas Dashboard Early Interest Form](https://form.jotform.com/232952418893467)**.
:::

## Introduction

Canvas Dashboard helps you create versatile and interactive data presentations. You can combine and customize visualizations, interactive control, and text elements to for various purposes, including executive dashboards, narrative reports, and operational monitoring. Here are the key features of Holistics Canvas Dashboard:

* **Canvas Layout**: Build dashboards that match your narrative with visualizations, filters, and texts as your building blocks. Add, remove, and rearrange blocks on blank canvas with pixel-perfect precision.

* **Definition As Code**: Define your dashboard as code in AMQL for version control with Git integration, reusable components, and bulk editing at scale.

* **Dedicated Development Space**: Build dashboards in Modeling layer and deploy your dashboards to production, while preventing in-progress changes disrupt end-users experience.

<div
  className="wistia_responsive_padding"
  style={{ padding: "56.25% 0 0 0", position: "relative" }}
>
  <div
    className="wistia_responsive_wrapper"
    style={{
      height: "100%",
      left: 0,
      position: "absolute",
      top: 0,
      width: "100%"
    }}
  >
    <iframe
      src="https://fast.wistia.net/embed/iframe/tq88si3c3b?seo=true&videoFoam=true"
      title="Holistics Canvas Dashboard Video"
      allow="autoplay; fullscreen"
      allowTransparency="true"
      frameBorder={0}
      scrolling="no"
      className="wistia_embed"
      name="wistia_embed"
      msallowfullscreen=""
      style={{ width: '100%', height: '100%' }}
    />
  </div>
</div>

## Analytics Blocks in Canvas Dashboard
Canvas Dashboard contains a collection of Analytics Blocks on a plain canvas. There are three analytics block types: [Text](#text-block), [Visualization](#visualization-block), and [Interactive Controls](#control-block) (such as Filters, Period Comparisons, and Date Drills). Together, analytics blocks allow you to present, engage with, and enhance the context of your data in a robust way.

### Text Block
Text blocks allow you to incorporate context and information to your Canvas Dashboard. They are Markdown-supported, which should serve your most common formatting requirements. For more information, you can refer to [Text widget](/docs/widget-types#text-widget).

### Visualization Block
Visualization blocks allow you to add basic visualizations and custom charts to Canvas Dashboard. Each block contain a single visualization. A canvas dashboard can have multiple visualization blocks created from different datasets. For more information, you can refer to [Visualizations](/docs/visualizations/).

### Control Block
Interactive Control blocks include Filters, Period Comparisons, and Date Drills that can be used to manipulate data and add interactivity to your Canvas Dashboard. For more information, you can refer to [Filter](/docs/filters/), [Period Comparison](/docs/dashboard-period-comparison), [Date Drill](/docs/date-drills).

## FAQs
### How can I get access to the Canvas Dashboard?

Canvas Dashboard is in Beta development phase. To get access:

- Ensure you are using Version 4.0. [Check your current version here](/docs/check-product-version)
- Sign up for the beta program by filling out the form: [Canvas Dashboard Early Interest Form](https://form.jotform.com/232952418893467)

### What’s the difference between Canvas Dashboard and Dashboard 3.0?

<table>
  <thead>
    <tr>
      <th></th>
      <th>Canvas Dashboard</th>
      <th>Dashboard 3.0</th>
    </tr>
  </thead>
  <tbody>
    <tr>
        <td colspan="3" style={{ backgroundColor: 'beige' }}><b>Development</b></td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }} >Layout</td>
      <td>Freely arrange visualizations, texts, filters, etc. anywhere on Canvas</td>
      <td>Visualizations, texts are arranged onto a fixed-size grids. Filters and dashboard controls are always on top</td>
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
      <td>Develop dashboard in Modeling layer<br/>Changes are applied after deploying to production</td>
      <td>Develop dashboard in Reporting layer<br/>Changes are automatically applied</td>
    </tr>
    <tr>
        <td colspan="3" style={{ backgroundColor: 'beige' }}><b>View & Interaction</b></td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Responsiveness & Scaling</td>
      <td>Keep the dashboard ratio. Allow users to zoom in/out the dashboard to fit their screen.<br/>Control the size of canvas in pixels</td>
      <td>Auto-resize the dashboard to fit the users’ screen. Dashboards look differently in different screens </td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Dashboard controls: Filters, Period Comparison, Date Drills</td>
      <td>Place anywhere within dashboard<br/>Support easy reset to default values</td>
      <td>Always stay on top of dashboard<br/>Manually reset to default values</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Cross-filtering</td>
      <td>Support ability to selectively apply/exclude cross-filtering to a subset of visualizations<br/>Cross-filtering triggers when click on <code>Apply controls</code></td>
      <td>When enabled, cross-filtering is applied to the whole dashboard (among visualizations using the same datasets)<br/>Cross-filtering automatically triggers on click</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Drill-through</td>
      <td>Coming soon in Q2 2024</td>
      <td>Support Drill-through between multiple Dashboard 3.0</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Export</td>
      <td colspan="2"><strong>Export dashboard:</strong> Support export as PNG/PDF <br/><strong>Export visualizations:</strong> Support export as PDF/Excel/csv</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Data Schedules</td>
      <td>Coming soon in Q2 2024</td>
      <td>Support send to Email / Slack / Google Sheets / SFTP</td>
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
      <td><strong>Admin, Analyst, and Explorer</strong> can explore a visualization in a dashboard, but CANNOT save the exploration results</td>
      <td><strong>Admin, Analyst, and Explorer</strong> can explore a visualization in a dashboard, and save the exploration results to another dashboard</td>
    </tr>
    <tr>
      <td style={{fontWeight: 'bold' }}>Private dashboards</td>
      <td>Not available yet</td>
      <td><strong>Admin, Analyst, and Explorer</strong> can create new dashboards in private workspace</td>
    </tr>
  </tbody>
</table>

### We're currently using Dashboard 3.0. What will happen to our existing dashboards when we gain access to Canvas Dashboard?

There will be no changes. All existing Dashboard 3.0 remain unaffected. You can continue to create new Dashboard 3.0 in the Reporting layer as usual.