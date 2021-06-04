---
title: "Creating Dashboards"
---
## Introduction

In Holistics, Dashboard is a collection of widgets that help you tell a story, or paint a big picture of your organization. This is where you save your ad-hoc [data exploration](docs/explore-data.md) into something permanent and deliver continuous values to your end users.

<video src="https://cdn.holistics.io/landing/videos/dashboard-3.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/landing/videos/dashboard-3.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## Creating a Dashboard

On Reporting page, you can create a new dashboard by clicking on the **(+)** next to a folder:

![](https://cdn.holistics.io/docs/v3/dashboards/nav-create.png)

Or you can use the **Create** menu when you are browsing dashboards

![](https://cdn.holistics.io/docs/v3/dashboards/browser-create.png)

<!-- Result:

![](https://cdn.holistics.io/docs/v3/dashboards/blank-dashboard.png) -->

## Adding widgets

After creating a dashboard, you can start adding widgets directly from the dashboard page, or save your data exploration results into the dashboard.

<video src="https://cdn.holistics.io/docs/v3/dashboards/add-widgets.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/v3/dashboards/add-widgets.mp4">download it</a>
  and watch it with your favorite video player!
</video>

### From dashboard view

From the dashboard view, you can add a new widget by clicking **Add -> Add New Report** to add a new report widget, or **Add Text** to add a text widget (More on [Widget types](#widget-types) below).


After selecting a dataset, the drag-and-drop UI will appear, and you can exploring and create visualizations.

![](https://cdn.holistics.io/docs/v3/dashboards/toolbar-add-widget.png)

![](https://cdn.holistics.io/docs/v3/dashboards/create-report.png)

### From dataset exploration

While exploring data, you can also click **Save**, and select an existing dashboard to save your exploration result to it.

![](https://cdn.holistics.io/docs/v3/dashboards/save-exploration-report.png)

If the dashboard you desire is not available, you can also quickly create a new one in the report saving view.

### Widget types

In Holistics's dashboard, there are two types of widgets: Report widget and Text widget.

**Report widgets** are used to visualize your data. Since Report widgets are backed by datasets, you can freely explore the underlying data:

![](https://cdn.holistics.io/docs/readme/319316e-ExploreEverywhere_Explorer.gif)

On the other hand, **Text widgets** are used to provide additional instructions, context, warnings... directly in your dashboard. The widget supports Markdown, which should serve your most common formatting requirements.

For example, adding dashboard section header:
![](https://cdn.holistics.io/docs/readme/feae514-text-widget.png)


Or embed videos in your dashboard:
![](https://cdn.holistics.io/docs/readme/057f9b7-text_wg.png)


## Adding filters

## Explore dashboard
## Export & Share your Dashboards

- Download a snapshot
- Send dashboard to a destination
- Schedule an Export
- Share with Shareable Links

## Access Control

## Dashboard Delivery

### Share

You can give dashboard access to users in your organization, or share with an external party with a shareable link. For more details, please refer to the [Permission System](permission-system.md) and [Shareable Links](delivery/shareable-links.md) pages. 

![](https://cdn.holistics.io/docs/readme/4275234-share_dash.png)

### Export

You can export your dashboard to a static snapshot in PNG or PDF format. Please refer to the [Data Export](delivery/export-data.md) for more details about this feature.

![](https://cdn.holistics.io/docs/readme/993c673-Screen_Shot_2020-03-06_at_3.13.44_PM.png)

### Data Schedules

In case you want a regular snapshot of your dashboard delivered to your hand, you can easily set up a schedule just like with reports.

For more details, please refer to the Delivery section in the docs.

![](https://cdn.holistics.io/docs/readme/867de83-Screen_Shot_2020-03-06_at_3.05.34_PM.png)

## Other features

### Dashboard Filters

At the Dashboard level, you can create filters to be used in multiple widgets. All filters that you created in a widget will also be available to other widgets in the same dashboard as well. 

By default, filter values at Dashboard level will override those at Report level. For more information, please refer to [Filters](filters/index.md) page. 

![](https://cdn.holistics.io/docs/readme/e8c75a6-Screen_Shot_2020-03-06_at_3.13.54_PM.png)

### Copy & Move Dashboard

You can copy and move your dashboards to other folders or workspaces by clicking on More icon. If you're the owner of this dashboard, you can also lock it to prevent other people adjust your own dashboard. 

![](https://cdn.holistics.io/docs/readme/167e41d-Screen_Shot_2020-03-06_at_3.17.52_PM.png)

The Copy feature is particularly useful when you want to experiment with your designs, or create different versions of your dashboards to suit different needs and audiences.
