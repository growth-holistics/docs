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

To learn more about how to explore and save your result, visit [Exploring Data with Datasets](/docs/explore-data.md) documentation page.

### Widget types

In Holistics's dashboard, there are two types of widgets: Report widget and Text widget.

**Report widgets** are used to visualize your data. Since Report widgets are backed by datasets, you can freely explore the underlying data:

![](https://cdn.holistics.io/docs/readme/319316e-ExploreEverywhere_Explorer.gif)

On the other hand, **Text widgets** are used to provide additional instructions, context, warnings... directly in your dashboard. The widget supports Markdown, which should serve your most common formatting requirements.

For example, adding dashboard section header:

![](https://cdn.holistics.io/docs/readme/feae514-text-widget.png)


Or embed videos in your dashboard:

![](https://cdn.holistics.io/docs/readme/057f9b7-text_wg.png)


## Work with your dashboard

### Adding dashboard filters
After adding widgets to your dashboard, you may want to add some dashboard filters that can affect all widgets, or just some selected ones. 

To add dashboard filters, you can select **Add -> Add Filter** from the menu bar on the top right corner:

![](https://cdn.holistics.io/docs/v3/dashboards/add-filters.png)

To learn more about Holistics filters, please visit our [Working with Filters in Dashboard](/docs/filters/index.md) documentation page. 

### Export your dashboard

You can either download your dashboard as a static PNG/PDF snapshot, or set a schedule to deliver the snapshot regularly to you. Please refer to the [Data Export](delivery/export-data.md) for more details about this feature.

![](https://cdn.holistics.io/docs/v3/dashboards/export-dashboard.png)


### Share your dashboard

You can give users in your organization access to a dashboard, or share it with an external party with a shareable link. For more details, please refer to the [Permission System](permission-system.md) and [Shareable Links](delivery/shareable-links.md) documentation pages.

![](https://cdn.holistics.io/docs/v3/dashboards/share-dashboard.png)

### Other dashboard options

If you click on the **...** (More) symbol, you can see there are a few more things you can do with your dashboard:

![](https://cdn.holistics.io/docs/v3/dashboards/more-options.png)

- **Dashboard Preferences:** This section contains all important configurations of your dashboard, including the ones we have mentioned above.
- **Embedded Analytics**: Embed Holistics dashboard in your own application and make it available to your own customers. For more information, please refer to the [Embedded Analytics](/docs/embedded-analytics/index.md) documentation page.
- **Lock:** If you are an Admin, you can lock important dashboards to prevent other Analysts from making accidental changes.
- **Duplicate:** Quickly replicate your whole dashboard to a new one. 
- **Move to**: Move your dashboard to another folder. Note that:
    - If the dashboard is in the public workspace, it can only be moved within the public workspace. 
    - If the dashboard is in your private workspace, it can be moved out to the public workspace.
- **Delete:** **Permanently** remove your dashboard from the workspace. This action is irreversible.
