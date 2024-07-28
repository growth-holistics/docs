---
title: "Interact with your Dashboard"
description: "Maximine your business insights with Holistics's dashboards. Learn how to access and utilize data that drives growth"
---

<!-- Move to docusaurus/docs/docs/dashboards/dashboards.md -->

## Create a Dashboard

On Reporting page, you can create a new dashboard by clicking on the **(+)** next to a folder:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/nav-create.png" width="698" height="882" />

Or you can use the **Create** menu when you are browsing dashboards

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/browser-create.png" width="1918" height="635" />

<!-- Result:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/blank-dashboard.png" width="1915" height="934" /> -->

## Dashboard Metadata
:::info Note
Dashboard Metadata is only available for Dashboard 3.0 and is not visible in [Sharable Links](https://docs.holistics.io/docs/delivery/shareable-links) and [Embedded Analytics](https://docs.holistics.io/docs/embedded-analytics).
:::
You can find useful information about your dashboard by clicking on **More Info**, which includes:

- Dashboard description
- Created time & person
- Last edited time & person
- Frequent viewers - Top 5 users who view the dashboard most frequently in last 30 days (excluding public users)
- Views - The number of dashboard views in last 30 days
- Favorites

<video src="https://cdn.holistics.io/docs/community-post/DashboardMetadata-Final.mp4" width="600" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/community-post/DashboardMetadata-Final.mp4">download it</a>
  and watch it with your favorite video player!
</video>

Admins can hide the metadata in case of security risks. Find the option in `Organization Settings` > `General Settings`.
## Add Dashboard Filters

<!-- this was taken from dashboard.md
After adding widgets to your dashboard, you may want to add some dashboard filters that can affect all widgets, or just some selected ones.

To add dashboard filters, you can select **Add -> Add Filter** from the menu bar on the top right corner:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/add-filters.png" width="492" height="157" />

To learn more about Holistics filters, please visit our [Working with Filters in Dashboard](/docs/filters/index.md) documentation page.  -->


<!-- this was taken from filters/index.md -->

The basic steps to add a new dashboard filter are:

1. In the dashboard, click on **Add filter** icon on the top right corner. The Add filter view will appear.
2. Enter the name of your filter, and choose from the five types of filters **(Field, Date, Text, Number, True/False)**.
3. Enter a default value for your filter if necessary.
4. Toggle on the widgets that you want to control, and map the filter to a widget's field
  Notes:
  - You can only map the filter to fields of the same data type.
  - You can map the filter to **any field available** in the widget's dataset, not just the ones you used to create the visualization.

<img alt="filters" title="filters" src="https://res.cloudinary.com/holistics/image/upload/v1586837581/filters_j1vnku.gif" width="1440" height="793" />

## Export your Dashboard

You can either download your dashboard as a static PNG/PDF snapshot, or set a schedule to deliver the snapshot regularly to you. Please refer to the [Data Export](delivery/export-data.md) for more details about this feature.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/export-dashboard.png" width="456" height="311" />

## Share your Dashboard

You can give users in your organization access to a dashboard, or share it with an external party with a shareable link. For more details, please refer to the [Permission System](permission-system.md) and [Shareable Links](delivery/shareable-links.md) documentation pages.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/share-dashboard.png" width="468" height="200" />

## Other Dashboard options

If you click on the **...** (More) symbol, you can see there are a few more things you can do with your dashboard:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/more-options.png" width="403" height="248" />

- **Dashboard Preferences:** This section contains all important configurations of your dashboard, including the ones we have mentioned above.
- **Embedded Analytics**: Embed Holistics dashboard in your own application and make it available to your own customers. For more information, please refer to the [Embedded Analytics](/docs/embedded-analytics/index.md) documentation page.
- **Lock:** If you are an Admin, you can lock important dashboards to prevent other Analysts from making accidental changes.
- **Duplicate:** Quickly replicate your whole dashboard to a new one.
- **Move to**: Move your dashboard to another folder. Note that:
    - If the dashboard is in the public workspace, it can only be moved within the public workspace.
    - If the dashboard is in your private workspace, it can be moved out to the public workspace.
- **Delete:** **Permanently** remove your dashboard from the workspace. This action is irreversible.