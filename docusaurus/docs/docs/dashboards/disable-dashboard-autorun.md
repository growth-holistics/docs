---
title: "Disable Dashboard Auto-run"
description: "Disable Auto-run to reduce unnecessary queries sent to data warehouse."
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>

<!-- Move to docusaurus/docs/docs/dashboards/dashboards.md -->

## Introduction

Holistics Dashboards, by default, automatically run its widgets when a user visits the Dashboard.

Most often, this is the desired behavior so that the user can access the Dashboard contents as quickly as possible. However, in some cases, this can be quite problematic:

* Users might not want the default view of the Dashboard. Instead, they want to **apply some filters first**.
* Users might just happen to be browsing around the Dashboards. They do **not actually want to run** the Dashboard.

In those cases, the Dashboard would unnecessarily run the widgets and:
* Cost the **user** unnecessary **wait time**
* Yield unnecessary **load** on your **Data Warehouse**
* Spawn unnecessary **Jobs** that occupy your [Job Workers](/docs/job-queues-and-workers)

This is where Dashboard Auto-run Disablement comes in and help you avoid the above problems.

## How to disable Dashboard Auto-run
You can disable Auto-run for each individual dashboard.

### Video Tutorial

<video src="https://cdn.holistics.io/community/performance/disable-dashboard-autorun.mp4" width="100%" muted loop controls>
  Your browser doesn't support embedded video.
</video>

*Video timestamps:*
* **0:00 - 0:10**: How to disable Dashboard Auto-run in the Dashboard Preferences
* **0:10 - 0:25**: How a Dashboard with Disabled Auto-run works

### Steps
1. Go to Dashboard **Preferences** -> **General**
2. Change the **Dashboard Auto-run** mode to `Off` and **Save Changes**.
3. Refresh the dashboard for the change to take effect.

<img alt="" title="" src="https://cdn.holistics.io/docs/dashboard/disable-dashboard-autorun-setting.png" width="899" height="574" />


## How it works
<img alt="" title="" src="https://cdn.holistics.io/docs/dashboard/disable-dashboard-autorun-demo.png" width="2282" height="1211" />

With Disabled Auto-run, the Dashboard will not run any widget until the user makes an explicit run action such as:
* Click Run Dashboard button at the bottom
* Submit Filters
* Click Refresh button on the right side of Dashboard Title

Note that the setting will **not** be applied in
* Shareable Links
* Embed Links
* or when the Dashboard URL has pre-applied filters.