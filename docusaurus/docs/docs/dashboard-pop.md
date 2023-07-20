---
title: "Dashboard Period-over-Period"
---

## Introduction
Holistics’s Period-over-Period Comparison (PoP) capability enables non-technical users to visually compare data from different time periods, e.g: comparing revenue data this quarter with same quarter last year.

In Holistics, you can set up PoP at two different levels: **Dashboard level**, and **Widget level**.

This article explains how to work with Dashboard-level PoP (or Dashboard PoP). For Widget-level PoP, please refer to this document: [Period-over-Period Comparison](https://docs.holistics.io/docs/reporting/period-over-period).

![](https://cdn.holistics.io/docs/dashboard-pop/dashboard-pop-intro.png)

## When does Dashboard PoP get useful?

As Dashboard PoP operates on the dashboard level, it offers certain flexibilities of a dashboard interactive feature, similar to Dashboard Filter. These include:

- Creators can selectively map several widgets to the same comparison at once
- Dashboard viewers can change the comparison period

## High-level Mechanism
### Comparison between 2 periods

Similar to Widget-level PoP’s [mechanism](https://docs.holistics.io/docs/reporting/period-over-period#mechanism), Dashboard PoP will generate an additional data series, which is similar to the original one but shifted back by the chosen period. These two series will then be overlaid on top of each other.
![](https://cdn.holistics.io/docs/dashboard-pop/pop-comparison-mech.png)

### Mapping to a widget(s)

Once enabled for a widget(s), Dashboard PoP will apply the time shift mechanism to any Date fields it is mapped to. Thus, it will update the comparison period according to the original period in each widget.

![](https://cdn.holistics.io/docs/dashboard-pop/pop-mapping-mech.png)

## Tutorial

You can set up a Dashboard POP following these steps:

1. **On Widget’s Settings**: Select at least one aggregated field (or measure) from the dataset
2. **On Dashboard**: Click on the “Add Control” button, and choose “Period-over-Period Comparison” from the drop-down menu
3. **On the “Add Period-over-Period” modal**:
    - Select the period to compare
    - Enable the widgets you want to map to
    - Choose a date field for comparison in each enabled widget

<video src="https://cdn.holistics.io/docs/dashboard-pop/dashboard-pop-tutorial.mp4" width="600" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/dashboard-pop/dashboard-pop-tutorial.mp4">download it</a>
  and watch it with your favorite video player!
</video>


## Acknowledgments

- Map & Override Behavior:
    - Each widget can be mapped to only one Dashboard PoP at the same time
    - If a widget already has PoP in its settings, Dashboard PoP will override it
- This feature is not supported for Clickhouse DB
- When you save an exploration as a dashboard widget, any Dashboard PoP at the moment will be retained as Widget PoP. See more in [Save your Data Exploration](https://docs.holistics.io/docs/save-data-exploration).

## FAQ

### Dashboard PoP for non-time-series (categorical) chart

- As non-time-series chart visualizes a sequence of data points without timestamps, PoP cannot determine a period for comparison. You will need to set a filter on the PoP Date Field to narrow down the range.
- More information in: [Period-over-Period | Applying date filter for non-time-series charts](https://docs.holistics.io/docs/reporting/period-over-period#applying-date-filter-for-non-time-series-charts).

## On the roadmap

- Compare two arbitrary (or custom) date ranges