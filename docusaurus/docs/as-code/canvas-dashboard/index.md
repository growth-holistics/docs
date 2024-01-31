---
title: "What is Canvas Dashboard"
description: "Index Page for Canvas Dashboard"
slug: '/as-code/canvas-dashboard/'
sidebar_label: Overview
---

Canvas Dashboard is the next-generation dashboard in Holistics, designed to empower your data storytelling with unparalleled flexibility and control.

- **Canvas for Customization**: Build striking dashboards that match your narrative with visualizations, filters, and texts as your building blocks. Freely add, remove, and rearrange blocks on blank canvas with pixel-perfect precision.
- **Build & Deploy to Production**: Build dashboards in Modeling layer and deploy your dashboards to production, while preventing in-progress changes disrupt end-users experience.
- **Dashboard Definition As Code**: Leverage your dashboard definition as code in AML for version control with Git integration, reusable components, and refactoring at scale.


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
      width="100%"
      height="100%"
    />
  </div>
</div>


## Key differences between Canvas Dashboard and Dashboard 3.0   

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
      <td>Dashboard Layout</td>
      <td>Canvas layout where visualizations can be freely arranged next to or on top of each other.</td>
      <td>Grid-based layout where visualizations are structured in rows and columns.</td>
    </tr>
    <tr>
      <td>As-code and Software Engineering best practices</td>
      <td>Support as-code definition defined in AML<br />Beside GUI, users can CRUD a dashboard by writing codes<br />- Can easily replicate and reuse a dashboard component<br />- Can support storing in Git and version control<br />- Can refactor at scale</td>
      <td>Not supported</td>
    </tr>
    <tr>
      <td>Dashboard scaling & responsiveness</td>
      <td>Keep the dashboard ratio. Allow users to zoom in/out the dashboard to fit their screen.<br />Control the size of canvas in pixels</td>
      <td>Auto-resize the dashboard to fit the users’ screen. Dashboards may look differently on different screens</td>
    </tr>
    <tr>
      <td>Interactivity</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td>Filters</td>
      <td>Support easy reset filters to default values</td>
      <td>Manually reset filters to default values</td>
    </tr>
    <tr>
      <td>Cross-filtering</td>
      <td>Support ability to selectively apply/exclude cross-filtering to a subset of visualizations<br />Cross-filtering triggers when clicked on Apply controls</td>
      <td>When enabled, cross-filtering is applied to the whole dashboard (among visualizations using the same datasets)<br />Cross-filtering automatically triggers on click</td>
    </tr>
    <tr>
      <td>Drill-through</td>
      <td>Not available yet</td>
      <td>Support Drill-through between multiple Dashboard 3.0</td>
    </tr>
    <tr>
      <td>Permission</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td>CRUD a dashboard</td>
      <td>Only Admin and Analyst can CRUD Canvas Dashboard in Modeling layer</td>
      <td>Admin, Analyst, and Explorer can create a Dashboard 3.0 in their private space</td>
    </tr>
    <tr>
      <td>Explore a visualization</td>
      <td>Admin, Analyst, and Explorer can explore a visualization in a dashboard, but cannot save the exploration result</td>
      <td>Admin, Analyst, and Explorer can explore a visualization in a dashboard, and save the exploration results in dashboards in their private space</td>
    </tr>
  </tbody>
</table>