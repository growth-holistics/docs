---
title: "Period-over-Period Comparison"
---

## Introduction

Period-over-Period Comparison (PoP) enables non-technical users to visually compare data from different time periods, like comparing revenue data this quarter with same quarter last year.

![](https://cdn.holistics.io/docs/v3/pop/pop_intro_1.png)

![](https://cdn.holistics.io/docs/v3/pop/pop_intro_2.png)

## Setting up

The general steps are as follows:

1. Select fields from dataset
2. Enable PoP in Visualization Settings
3. Select a date field used for period comparison
4. Select compare period
5. Filter the PoP Date Field (optional): Require if you're using a non-time-series chart. Read below to learn more about this case.

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/pop/pop_guide.mp4" autoplay="autoplay" muted loop controls>
  </video>
</figure>

## Mechanism

Period-over-Period Comparison measures metrics in the present and compares them to a comparable period of time in the past. The goal is to adjust the slice of the past you are looking at, so the same amount of time has passed in the two periods you are comparing.

For each metric, PoP will generate an additional data series whose data points are shifted by a certain time. Then two series will be overlaid on top of each other.

![](https://cdn.holistics.io/docs/v3/pop/pop_mechanism.png)

## Applying date filter for non-time-series charts

In general, there are two main kinds of charts when comparing date period:

1. ***Time-series*** chart
2. ***Non-time-series*** (categorical) chart

Time-series chart visualizes a sequence of data points indexed in time order. While non-time-series chart visualizes a sequence of data points without timestamps. [Metric KPI](https://docs.holistics.io/docs/charts/metric-kpi) is a non-time-series chart.

![](https://cdn.holistics.io/docs/v3/pop/pop_time_series_2.png)

For non-time-series charts, you need to set a filter on the PoP Date Field to narrow down the range. Without a filtering condition, two periods will return the same result.

![](https://cdn.holistics.io/docs/v3/pop/pop_filter_mechanism.png)

## Roadmap

- Compare two arbitrary ranges
- Select preceding period
- Compare more than two periods
- Select Delta, Growth Rate, etc, between two values

The order above is not our prioritized order. Feel free to reach out to us at support@holistics.io if you have any suggestions for improvement.

## FAQs

### Which period does the date filter apply to?

Date Filter only applies to the original range.

![](https://cdn.holistics.io/docs/v3/pop/pop_filter.png)

If users want to limit the data from both ranges for privacy purposes, we suggest using [Row-level Permission](https://docs.holistics.io/docs/access-control/row-level-permission).

### Why do two periods return the same result?

For non-time-series charts, you need to set a filter on the PoP Date Field to narrow down the range. Without a filtering condition, two periods will return the same result. The detail can be found in Mechanism section.

### What if present month and previous month don't have the same number of days?

If present month has more days than previous month, then the end date of previous month will be extended to compare with exceeding dates of present month.

For example, when comparing March (have 31 days) with the previous month, February (have 28 days).

![](https://cdn.holistics.io/docs/v3/pop/wow_by_day_1.png)

If the present month has fewer days than the previous month, then the exceeding dates of the previous month will be hidden.

![](https://cdn.holistics.io/docs/v3/pop/wow_by_day_2.png)

The two cases above are only applied when the date field is aggregated by day. It won't affect data value when the date field is aggregated by week, month, quarter, or year.

### What happens if I compare weeks from this year to last year?

This type of comparison is highly dependent on your business, so the way we do it may not match your expectation.

We will first calculate the date range of weeks from the original range. The start date of the original range follows the rule of [Week Start Day setting](https://docs.holistics.io/docs/datetimes/week-start-day). Then we shift the start date and end date of the week to a length of time selected by users to create another period. Therefore,

- Week start day of the ***original range*** will follow the rule of [Week Start Day setting](https://docs.holistics.io/docs/datetimes/week-start-day).
- Week start day of the ***previous range*** might NOT follow that rule.

For example, when comparing weekly Revenue of January  2021 and February 2021 with their previous 1 year. The Week Start Day is Monday.

![](https://cdn.holistics.io/docs/v3/pop/yoy_by_week.png)

## Note

- Due to the limitations in Clickhouse's JOIN operations, we cannot support Period-over-Period for data models created from Clickhouse database.
- Since this feature is in beta, you might experience some bugs and unexpected operations. If you have any concern or feedback about the feature, please reach out to us via support@holistics.io.
