---
title: "Interact with Dashboard "
intro: Interact with Dashboard
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


A static dashboard does not seem to be useful for business users - what if they want to dig deeper into the numbers instead of viewing passively? That's where Holistics's Exploration function comes in.

## Data Exploration

At this moment, Holistics supports two primary exploration actions with Dashboard: Date Drill and Explore.

However, please note that you at least need to have Explorer role to interact with the Dashboard shared with you, Viewers and Public users (view Dashboard via Shareable Link and Embed Link) can only view the Dashboard and cannot explore it.

### Date Drill

When a visualization has a date/date-time axis, you can drill at different time levels (year, month, date, hour, minute...).

For example, a user views sales amount broken down by year could drill down to see the same metric broken down by quarter/month/day...

<img alt="date drill" title="date drill" src="https://files.readme.io/6b48844-75f6e8b-date_drill_release22.gif" width="1180" height="664" />

Simply right-click on the chart → select a period → the chart will show the values aggregated up to that time period.

### Explore Data

Explore Data give users the flexibility to dig deeper into the data, ask questions and make adjustments to reports without Analysts' support. 

Here I just simply right-click on any chart/table and click **Explore**. Then, a pop-up with drag and drop interface will be shown so that I can change the visualization preferably: 

<img alt="explore data " title="explore data " src="https://files.readme.io/319316e-ExploreEverywhere_Explorer.gif" width="1364" height="768" />

Please note that changing the visualization in this view does not affect the report you are exploring unless you choose to override it. After you satisfy with your exploration result, you can click **Save**. 

For more detailed information, please refer to our docs: [Explore data](https://docs.holistics.io/docs/explore-data)

## Communication with team

You can comment directly on reports/dashboards to ask questions, provide information or discuss the results. Anyone with access to a Report/Dashboard can see its comments.

<img alt="commenting" title="commenting" src="https://res.cloudinary.com/holistics/image/upload/v1586924798/Untitled_ettiyo.gif" width="1920" height="1038" />

To comment on a Dashboard, click on the Comments button to open the comments panel, add a comment by typing into the text box at the bottom of the panel.

To reply to a comment, click **Reply**.

## Get the most updated data

To maximize the performance of the dashboard and reports when presenting data, the result-set of your reports will be stored in our cache for some time (24 hours by default).

If you find the presented data in your Dashboard too obsolete, you can **manually refresh** the cache to get the most updated data from your database.

Please note that to avoid high load to your database, we only allow **admins** and **dashboard's owners** to refresh the dashboard or its' widgets inside. For now, Explorers, Viewers, and Public users cannot use this operation.

### Refresh Dashboard

Simply click on the **Refresh** button next to the Dashboard's title to refresh the whole Dashboard.

<img alt="refresh" title="refresh" src="https://res.cloudinary.com/holistics/image/upload/v1586924973/Untitled_stp3qk.png" width="1361" height="721" />

### Refresh Widgets

If you only need to refresh certain widgets, click on more option in the widget and refresh.

<img alt="refresh" title="refresh" src="https://res.cloudinary.com/holistics/image/upload/v1586924973/Untitled_1_cvmikc.png" width="1361" height="718" />

## Other actions

### Zoom in/out

You can zoom in/out the chart to see more details of the data

<img alt="zoom" title="zoom" src="https://res.cloudinary.com/holistics/image/upload/v1586924973/zoom_in-out_chart_imxdvo.gif" width="1364" height="768" />

### Expand Widget

If you find the visual of a Widget too small, you can also expand it to have a larger view.

<img alt="expand" title="expand" src="https://res.cloudinary.com/holistics/image/upload/v1586924972/Untitled_2_ea7r6k.png" width="1362" height="717" />

### Move Widget

You can also re-arrange the widget's position as your preference.

<img alt="move" title="move" src="https://res.cloudinary.com/holistics/image/upload/v1586924974/move_widget_s8jark.gif" width="1364" height="768" />

### Duplicate Widget on the same dashboard

If you want to create a new widget on the current dashboard that is only slightly different from the existing one (for example, different conditions, different aggregation levels... but same metrics), you can click on **More** menu, select **Duplicate** and make changes to the new widget.

<img alt="duplicate" title="duplicate" src="https://res.cloudinary.com/holistics/image/upload/v1586924972/Untitled_3_jmnbjf.png" width="1365" height="725" />

### Clone widget to another dashboard

At the moment, you can clone a widget from a dashboard to another one by following these steps:

1. Explore the Widget
2. Click **Save**
3. Select the dashboard that you want to save the widget, and click **Save** to finish

A new widget will appear in that dashboard with the same visualization with your original widget.

<img alt="duplicate" title="duplicate" src="https://res.cloudinary.com/holistics/image/upload/v1586924972/clone_widget_another_dash_gffrmn.gif" width="1364" height="768" />