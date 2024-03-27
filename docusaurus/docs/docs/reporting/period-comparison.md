---
title: "Period Comparison (Date & Time)"
description: "Compare a time period with another time period easily with Holistics BI"
---

## Introduction

Period Comparison enables non-technical users to visually compare data from different time periods, like comparing revenue data this quarter with same quarter last year.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/pop_intro_1.png" width="950" height="540" />

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/pop_intro_2.png" width="950" height="540" />

## Setting up

The general steps are as follows:

1. Select (at least) an aggregrated field or measure from dataset
2. Enable Period Comparison in Visualization Settings
3. Select a date field used for period comparison
4. Select Comparison Type & Period to compare
5. Filter the Period Comparison's Date Field (optional): Require if you're using a non-time-series chart. Read below to learn more about this case.

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/pop/pop_guide.mp4" autoplay="autoplay" muted loop controls width="1918" height="978">
  </video>
</figure>

## Mechanism

Period Comparison supports two types of comparison:

- Previous period: a relative time shift from the original timeframe *(Example: compare with **2 months ago**)*
- Custom period (Beta): an absolute timeframe chosen by you *(Example: compare with range **2022-05-24 to 2022-08-11**)*

### 1. Previous period Comparison

Period Comparison measures metrics in the present and compares them to a comparable period of time in the past. The goal is to adjust the slice of the past you are looking at, so the same amount of time has passed in the two periods you are comparing.

For each metric, Period Comparison will generate an additional data series whose data points are shifted by a certain time. Then two series will be overlaid on top of each other.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/pop_previous_period_mechanism.png" width="1920" height="2522" />

### 2. Custom period Comparison (Beta)

:::info 
The Custom period comparison type is currently in Beta.
:::

Period Comparison will generate another data series from the chosen arbitrary timeframe, and put it next to the original series. These two series will then be overlaid on top of each other in the chart.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/custom-period-mechanism.png" width="1920" height="2973" />

## Applying date filter for non-time-series charts

In general, there are two main kinds of charts when comparing date period:

1. ***Time-series*** chart
2. ***Non-time-series*** (categorical) chart

Time-series chart visualizes a sequence of data points indexed in time order.
While non-time-series chart visualizes a sequence of data points without timestamps. [Metric KPI](https://docs.holistics.io/docs/charts/metric-kpi) is a non-time-series chart.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/pop_time_series_2.png" width="1541" height="861" />

For non-time-series charts, each Comparison type of Period Comparison behaves differently:

### 1. Previous period Comparison

As non-time-series chart visualizes a sequence of data points without timestamps, Period Comparison cannot determine a period for comparison. You will need to set a filter on the Period Comparison's Date Field to narrow down the range. 

Without a filtering condition, two periods will return the same result.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/pop_filter_mechanism.png" width="1627" height="1240" />

### 2. Custom period Comparison (Beta)

You can perform Period Comparison Custom period on non-time-series charts, since Holistics already requests you to determine a comparison period beforehand.

## FAQs

### Which period does the date filter apply to?

Date Filter only applies to the original range.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/pop_filter.png" width="2982" height="1658" />

If users want to limit the data from both ranges for privacy purposes, we suggest using [Row-level Permission](https://docs.holistics.io/docs/access-control/row-level-permission).

### Why do two periods return the same result?

For non-time-series charts, you need to set a filter on the Period Comparison's Date Field to narrow down the range. Without a filtering condition, two periods will return the same result. The detail can be found in Mechanism section.

### What if present month and previous month don't have the same number of days?

If present month has more days than previous month, then the end date of previous month will be extended to compare with exceeding dates of present month.

For example, when comparing March (have 31 days) with the previous month, February (have 28 days).

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/wow_by_day_1.png" width="237" height="211" />

If the present month has fewer days than the previous month, then the exceeding dates of the previous month will be hidden.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/wow_by_day_2.png" width="237" height="127" />

The two cases above are only applied when the date field is aggregated by day. It won't affect data value when the date field is aggregated by week, month, quarter, or year.

### What happens if I compare weeks from this year to last year?

This type of comparison is highly dependent on your business, so the way we do it may not match your expectation.

We will first calculate the date range of weeks from the original range. The start date of the original range follows the rule of [Week Start Day setting](https://docs.holistics.io/docs/datetimes/week-start-day). Then we shift the start date and end date of the week to a length of time selected by users to create another period. Therefore,

- Week start day of the ***original range*** will follow the rule of [Week Start Day setting](https://docs.holistics.io/docs/datetimes/week-start-day).
- Week start day of the ***previous range*** might NOT follow that rule.

For example, when comparing weekly Revenue of January  2021 and February 2021 with their previous 1 year. The Week Start Day is Monday.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/pop/yoy_by_week.png" width="545" height="229" />

## Important Notes

### Visualization types that support Period Comparison

The following visualization types support Period Comparison:

- Table
- Pivot Table
- Line Chart family: Line/Bar/Column/Area/Combination chart
- Metric KPI

All other charts do not support Period Comparison.

### Databases that support Period Comparison

The following databases support Period Comparison:
- PostgreSQL
- Google BigQuery
- Amazon Athena
- Snowflake
- Presto
- Amazon Redshift
- MySQL
- Microsoft SQL Server
- Clickhouse
  - *Note: Period Comparison for models created from Clickhouse database is currently a beta feature. It's still under development, due to the limitations in Clickhouse's JOIN operations.*

## On the Roadmap

Below is the list of features that are to be implemented in the future:

- Select preceding period
- Compare more than two periods
- Select Delta, Growth Rate, etc, between two values

The order above is not our prioritized order. Feel free to reach out to us at support@holistics.io if you have any suggestions for improvement.
