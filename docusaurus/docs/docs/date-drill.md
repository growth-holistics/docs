---
title: "Date Drill"
---

## Introduction

Date drill allows viewers to quickly change the time granularity (year, quarter, month, week, day, hour, minute) of reports.

This feature is helpful in helping you zoom out of the details to identify a trend, or look closely at day-to-day operations.

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/Drill/datedrill-intro.mp4" autoplay="autoplay" muted loop controls>
  </video>
</figure>

## How to use Date Drill

There are two ways to use Date Drill: using **report date drill** or **dashboard date drill**.

### 1. Report date drill

- Simply right-click on the report > select Date Drill > select the time granularity.
- With report date drill, you change the time granularity of *one single report* at a time.

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/Drill/report-datedrill.mp4" autoplay="autoplay" muted loop controls>
  </video>
</figure>

### 2. Dashboard date drill (beta)
> This feature is currently in beta. Contact us so we can enable this feature for you. 

- Click on the Date drill drop-down on the right of the sticky panel > select the time granularity.
- With dashboard date drill, you change the time granularity of *all reports* in the dashboard that meet the requirements specified in [Date drill requirements](#date-drill-requirements).

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/Drill/Dashboard-datedrill.mp4" autoplay="autoplay" muted loop controls>
  </video>
</figure>

## Date drill requirements

There are two requirements for date drill to work:

1. The report must contain a date field in the X-axis/Legend (depending on the chart type)
2. The report must be created from one of the following visualization types:
    - [Area chart](/docs/charts/area-chart)
    - [Bar chart](/docs/charts/bar-chart)
    - [Column chart](/docs/charts/column-chart)
    - [Combination chart](/docs/charts/combination-chart)
    - Funnel chart
    - [Line chart](/docs/charts/line-chart)
    - Pyramid chart

## Mechanism

When using date drill, the viewer is actually changing the date transformation of the date field in the report, without having to change it inside the [Dataset Exploration view](/docs/explore-data#how-to-start-exploring).

Date drill provides a temporary view of the data by different time levels. Therefore, if the viewer refreshes the dashboard, the report that they previously used date drill on will revert to the default date transformation (set by the report creator in Visualization Settings).

---
That's all for Date drill. If you have any feedback for this feature, please [let us know](mailto:support@holistics.io)!
