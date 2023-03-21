---
title: "Date Drill"
description: "Simplify your data analysis with Date Drill. Learn how to filter and analyze data by date and time period with ease"
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Dashboard Report Widget concept](widget-types#report-widget)
- [Dataset field types: Dimensions and Measures](fields-calculation)
:::

## Introduction

Date Drill allows viewers to quickly change the time granularity (year, quarter, month, week, day, hour, minute) of reports.

This feature is helpful in helping you zoom out of the details to identify a trend, or look closely at day-to-day operations.

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/Drill/date-drill-official.mp4" autoplay="autoplay" muted loop controls>
  </video>
</figure>

## How to use Date Drill

There are two ways to use Date Drill: using **Report Date Drill** or **Dashboard Date Drill**.

### 1. Report Date Drill
There are two ways to use Report Date Drill
1. Simply right-click on the report > select Date Drill > select the time granularity.
2. Hover on the report you want to Date Drill > select the Date Drill options under the report name > select the time granularity.
- With report Date Drill, you change the time granularity of *one single report* at a time.

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/Drill/report-date-drill.mp4" autoplay="autoplay" muted loop controls>
  </video>
</figure>

### 2. Dashboard Date Drill
> This feature is currently in beta. Contact us so we can enable this feature for you.

- Click on the Date Drill drop-down on the right of the sticky panel > select the time granularity.
- With Dashboard Date Drill, you change the time granularity of *all reports* in the dashboard that meet the requirements specified in [Date Drill requirements](#date-drill-requirements).

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/Drill/dashboard-date-drill.mp4" autoplay="autoplay" muted loop controls>
  </video>
</figure>

## Date Drill requirements

There are two requirements for Date Drill to work:

1. The report must contain a date field in the X-axis/Legend (depending on the chart type)
2. The report must be created from one of the following visualization types:
    - [Table](/docs/charts/table)
    - [Pivot table](/docs/charts/pivot-table)
    - [Area chart](/docs/charts/area-chart)
    - [Bar chart](/docs/charts/bar-chart)
    - [Column chart](/docs/charts/column-chart)
    - [Combination chart](/docs/charts/combination-chart)
    - Funnel chart
    - [Line chart](/docs/charts/line-chart)
    - Pyramid chart

## Mechanism

When using Date Drill, the viewer is actually changing the date transformation of the date field in the report, without having to change it inside the [Dataset Exploration view](fields-calculation).

Date Drill provides a temporary view of the data by different time levels. Therefore, if the viewer refreshes the dashboard, the report that they previously used Date Drill on will revert to the default date transformation (set by the report creator in Visualization Settings).

## Permission

Users of all [user roles](/docs/user-types) can use **Dashboard Date Drill** and **Report Date Drill** on internal dashboards (signed in using their Holistics accounts), [embedded dashboards](/docs/embedded-analytics) or [dashboards shared via shareable links](/guides/user-access#share-a-dashboard).


## FAQs

**Q: What if I have two date dimensions in the same table?**

A: The date drill will be applied to the first date dimension it detects, usually the one in the left-most column.


---
That's all for Date Drill. If you have any feedback for this feature, please [let us know](mailto:support@holistics.io)!