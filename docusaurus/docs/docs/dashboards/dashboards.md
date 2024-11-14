---
title: Dashboards (Legacy)
description: "(legacy) Basics to Holistics's dashboards concept"
slug: /docs/dashboards
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::warning Important
* Holistics recommends using **[Canvas Dashboard](/docs/canvas-dashboard/intro)**.

* Holistics Dashboard 3.0 are now called **legacy dashboards**. See [this guide](/docs/canvas-dashboard/create-edit-canvas-dashboard/canvas-dashboard-workspace#converting-legacy-dashboard-to-canvas-dashboard) on how to convert legacy dashboards into Canvas Dashboards. 
:::

## Introduction

In Holistics, Dashboard is a **collection of widgets** that help you tell a story, or paint a big picture of your organization. This is where you save your ad-hoc data exploration into something permanent and deliver continuous values to your end users.

<img src="https://cdn.holistics.io/docs/dashboard/dashboard.png" width="680" height="600" />

## Create a dashboard

### How-to

On Reporting page, you can create a new dashboard by clicking on the **(+)** next to a folder, or use the **Create** menu when you are browsing a folder.

<Tabs defaultValue="1.0"
values={[
  {label: "Method 1", value: '1.0'},
  {label: "Method 2", value: '2.0'},
]}>

<TabItem value="1.0">
<img alt="" title="" src="https://cdn.holistics.io/docs/dashboards/dashboard-create-01.png" width="75%" />
</TabItem>

<TabItem value="2.0">
<img alt="" title="" src="https://cdn.holistics.io/docs/dashboards/dashboard-create-02.png" width="3018" height="866" />
</TabItem>

</Tabs>

### Dashboard metadata
You can find useful information about your dashboard by clicking on **More Info**, which includes:

- Dashboard description
- Created time & person
- Last edited time & person
- Frequent viewers - Top 5 users who view the dashboard most frequently in last 30 days (excluding public users)
- Views - The number of dashboard views in last 30 days
- Favorites

<!-- <video src="https://cdn.holistics.io/docs/community-post/DashboardMetadata-Final.mp4" width="600" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/community-post/DashboardMetadata-Final.mp4">download it</a>
  and watch it with your favorite video player!
</video> -->

Admins can hide the metadata in case of security risks. Find the option in `Organization Settings` > `General Settings`.

### Dashboard options

If you click on the **... (More)** symbol, you can see there are a few more things you can do with your dashboard:

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/more-options.png" width="403" height="248" /> -->

- **Dashboard Preferences:** This section contains all important configurations of your dashboard, including the ones we have mentioned above.
- **Embedded Analytics**: Embed Holistics dashboard in your own application and make it available to your own customers. For more information, please refer to the [Embedded Analytics](/docs/embedded-analytics) documentation page.
- **Lock:** If you are an Admin, you can lock important dashboards to prevent other Analysts from making accidental changes.
- **Duplicate:** Quickly replicate your whole dashboard to a new one.
- **Move to**: Move your dashboard to another folder. Note that:
    - If the dashboard is in the public workspace, it can only be moved within the public workspace.
    - If the dashboard is in your private workspace, it can be moved out to the public workspace.
- **Delete:** **Permanently** remove your dashboard from the workspace. This action is irreversible.

## Add dashboard widgets

### How-to
After creating a dashboard, you can start adding widgets directly from the dashboard page, or save your data exploration results into the dashboard.

<video src="https://cdn.holistics.io/docs/v3/dashboards/add-widgets.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/v3/dashboards/add-widgets.mp4">download it</a>
  and watch it with your favorite video player!
</video>

<Tabs defaultValue="1.0"
values={[
  {label: "From Dashboard View", value: '1.0'},
  {label: "From Dataset Exploration", value: '2.0'},
]}>

<TabItem value="1.0">

Go to **Add -> Add New Report** for a report widget or **Add Text** for a text widget in the dashboard view. Choose a dataset, and use the drag-and-drop UI to explore and create visualizations.

<img alt="" title="" src="https://cdn.holistics.io/docs/widgets/toolbar-add-widget.png" width="75%" />

</TabItem>

<TabItem value="2.0">

While exploring data, click **Save** and select an existing dashboard to save your exploration result to it.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/save-exploration-report.png" width="3840" height="1179"/>

</TabItem>

</Tabs>


### Widget types
In Holistics's dashboard, there are two types of widgets: **Report widget** and **Text widget**.

**Report widgets** are used to visualize your data. Since Report widgets are backed by datasets, you can freely explore the underlying data:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/319316e-ExploreEverywhere_Explorer.gif" width="1364" height="768" />


On the other hand, **Text widgets** are used to provide additional instructions, context, warnings... directly in your dashboard. The widget supports **Markdown**, which should serve your most common formatting requirements.

For example, adding dashboard section header:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/feae514-text-widget.png" width="1216" height="912" />


### Customize widgets

**Resize Widget:**

To resize a report widget, hover your cursor at any corner of the widget until it becomes <span style= {{ verticalAlign: "middle" }} class="material-icons"> open_in_full </span>. Drag to expand or minimize the widget.

<figure class='video-container'>

<video src="https://cdn.holistics.io/docs/dashboard/resize.mp4?4" width="100%" autoplay="autoplay" muted loop controls>
  Your browser doesn't support embedded video. 
</video>

</figure>

**Customize Display Preferences:**

You can tweak the display of the widgets for a cleaner look by clicking on the **"..."** on the top right corner of the widget and select **Widget Preferences**:

<img alt="" title="" src="https://cdn.holistics.io/docs/widgets/widget-preferences-3.png" width="3840" height="2133" />

This is how the widgets look like when toggling between options:

<img alt="" title="" src="https://cdn.holistics.io/docs/widgets/widget-preferences-1.png" width="3711" height="1116" />


## Add Dashboard Filters

To add filters to your dashboard:

1. Click on **Add filter** icon on the top right corner. The Add Filter screen will appear.
2. Enter the name of your filter, and choose from the five types of filters **(Field, Date, Text, Number, True/False)**.
3. Enter a default value for your filter if necessary.
4. Toggle on the widgets that you want to control, and map the filter to a widget's fields.Notes:
    - You can only map the filter to fields of the same data type.  
    - You can map the filter to **any field available** in the widget's dataset, not just the ones you used to create the visualization.

<img alt="filters" title="filters" src="https://res.cloudinary.com/holistics/image/upload/v1586837581/filters_j1vnku.gif" width="1440" height="793" />