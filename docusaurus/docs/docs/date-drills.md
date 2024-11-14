---
title: "Date Drills"
description: "Simplify your data analysis with Date Drill. Learn how to filter and analyze data by date and time period with ease"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<!-- :::info NOTE
Since December 2023, we have released a new version of Dashboard Date Drill (see [**release note**](https://community.holistics.io/t/beta-release-a-new-version-of-dashboard-date-drill/1750))

If you are looking for information about the legacy Dashboard Date Drill, please refer to this [section](/docs/date-drills#dashboard-date-drill)
::: -->

## Introduction
Date Drills allow viewers to quickly change the time granularity (year, quarter, month, week, day, hour, minute) of reports.
This is useful when you need to **zoom out** to identify a trend or **zoom in** to examine the details in day-to-day operations.

In Holistics, Date Drill will be available at two levels:

- **[Dashboard Date Drill](#dashboard-date-drill)**: Requires analysts to set up
- **[Block / Widget Date Drill](#widget-date-drill)**: Always available for blocks and widgets that meet the [requirements](#date-drill-requirements)

## Dashboard Date Drill

<video src="https://cdn.holistics.io/docs/date-drill/Date_drill.mp4" autoplay="autoplay" muted loop controls width="1920" height="1126">
</video>

  ### When is Dashboard Date Drill useful?
  As Dashboard Date Drill operates on the dashboard level, it offers certain flexibilities of a dashboard interactive feature, similar to Dashboard Filter. These include:

  - Creators can selectively map several widgets to the same Date Drill at once
  - The Date Drill result will persist in Export files, and it can also be set up in Schedules 


  ### How to set up Dashboard Date Drill
  Follow these steps to set up a Dashboard Date Drill:

  1. **On Dashboard**: Click on the “Add Control” button, and choose “Date Drill” from the drop-down menu
  2. **On the “Add Date Drill” modal**: 
        - (Optional) Choose a default time granularity for transformation 
        - Enable the widgets you want to map to 
        - Choose a date field for comparison in each enabled widget


  ### Mechanism

  **Date Transformation**

  When using Date Drill, the viewer is actually changing the date transformation of the date field in the report, without having to change it inside the [Dataset Exploration view](/docs/fields-calculation).

  **Mapping to a Widget(s)**
  
  <img alt="" title="" src="https://cdn.holistics.io/docs/date-drill/datedrill-mapping-mech.png" width="2796" height="1460" />

  Once enabled for a widget(s), Dashboard Date Drill will apply date transformation to any Date fields it is mapped to.

<!-- (NO LONGER NEEDED) Split tabs for IC Date Drill & Legacy Dashboard Date Drill -->

<!-- <Tabs defaultValue="1.0"
values={[
{label: "Dashboard Date Drill (New)", value: '1.0'},
{label: "Dashboard Date Drill (Legacy)", value: '2.0'},
]}>

  <TabItem value = "1.0">

  ### Dashboard Date Drill (New)

<figure class='video-container'>
    <video src="https://cdn.holistics.io/docs/date-drill/Date_drill.mp4" autoplay="autoplay" muted loop controls width="1920" height="1126">
    </video>
</figure>

  #### When is Dashboard Date Drill Useful?
  As Dashboard Date Drill operates on the dashboard level, it offers certain flexibilities of a dashboard interactive feature, similar to Dashboard Filter. These include:

  - Creators can selectively map several widgets to the same Date Drill at once
  - The Date Drill result will persist in Export files, and it can also be set up in Schedules 


  #### How to set up Dashboard Date Drill
  Follow these steps to set up a Dashboard Date Drill:

  1. **On Dashboard**: Click on the “Add Control” button, and choose “Date Drill” from the drop-down menu
  2. **On the “Add Date Drill” modal**: 
        - (Optional) Choose a default time granularity for transformation 
        - Enable the widgets you want to map to 
        - Choose a date field for comparison in each enabled widget


  #### Mechanism

  **Date Transformation**

  When using Date Drill, the viewer is actually changing the date transformation of the date field in the report, without having to change it inside the [Dataset Exploration view](/docs/fields-calculation).

  **Mapping to a Wiget(s)**
  
  <img alt="" title="" src="https://cdn.holistics.io/docs/date-drill/datedrill-mapping-mech.png" width="2796" height="1460" />

  Once enabled for a widget(s), Dashboard Date Drill will apply date transformation to any Date fields it is mapped to.


  </TabItem>


  <TabItem value = "2.0">

### Dashboard Date Drill (Legacy)

  <figure class='video-container'>
    <video src="https://cdn.holistics.io/docs/v3/Drill/date-drill-official.mp4" autoplay="autoplay" muted loop controls width="1916" height="1028">
    </video>
  </figure>

  #### How to set up Dashboard Date Drill (Legacy)

- Click on the Date Drill drop-down on the right of the sticky panel > select the time granularity.
- With Dashboard Date Drill, you change the time granularity of *all reports* in the dashboard that meet the requirements specified in [Date Drill requirements](#date-drill-requirements).

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/v3/Drill/dashboard-date-drill.mp4" autoplay="autoplay" muted loop controls width="1916" height="1028">
  </video>
</figure>

#### Mechanism

When using Date Drill, the viewer is actually changing the date transformation of the date field in the report, without having to change it inside the [Dataset Exploration view](fields-calculation).

Date Drill provides a temporary view of the data by different time levels. Therefore, if the viewer refreshes the dashboard, the report that they previously used Date Drill on will revert to the default date transformation (set by the report creator in Visualization Settings).

  </TabItem>

</Tabs> -->

## Widget Date Drill

<video src="https://cdn.holistics.io/docs/v3/Drill/report-date-drill.mp4" width="100%" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/v3/Drill/report-date-drill.mp4">download it</a>
  and watch it with your favorite video player!
</video>


### When is Widget Date Drill useful

- You can quickly change the time granularity for a particular report as a temporary view.

### Mechanism
Same as Dashboard Date Drill, user can change the date transformation of the date field in the report with Widget Date Drill, without having to change it inside the [Dataset Exploration view](/docs/fields-calculation).

However, Widget Date Drill only provides a temporary view of the data by different time levels. Therefore, if the viewer refreshes the dashboard, the report that they previously used Date Drill on will revert to the default date transformation or Dashboard Date Drill.

### How to use Widget Date Drill

With Widget Date Drill, you change the time granularity of *one single report* at a time.

There are two ways to use Widget Date Drill:

1. Simply right-click on the report > select Date Drill > select the time granularity.
2. Hover on the report you want to Date Drill > select the Date Drill options under the report name > select the time granularity.

## Considerations

### Date Drill requirements

There are two requirements for Date Drill to be available:

1. The report must contain a date field in the X-axis/Legend (depending on the chart type)
2. (Only for Widget Date Drill) The report must be created from one of the following visualization types:
    - Tabular visualization: [Table](/docs/charts/table), [Pivot table](/docs/charts/pivot-table)
    - Line-family chart: [Line chart](/docs/charts/line-chart), [Area chart](/docs/charts/area-chart), [Bar chart](/docs/charts/bar-chart), [Column chart](/docs/charts/column-chart), [Combination chart](/docs/charts/combination-chart)
    - Pie-family chart: [Pie chart](/docs/charts/pie-chart-donut-chart), [Pyramid chart](/docs/charts/pyramid-chart-funnel-chart#pyramid-chart), [Funnel chart](/docs/charts/pyramid-chart-funnel-chart#funnel-chart)

### Date Drill vs. Report interaction
Date Drill will override the default format of the mapped date fields in your report, unless you set the transform to "Default".

### Dashboard Date Drill mapping

Each report can be mapped to only one Dashboard Date Drill at the same time.

### Widget vs. Dashboard Date Drill interaction

Whichever Date Drill is submitted last will apply on the widget, regardless of whether it’s a Widget or Dashboard Date Drill.

However, do note that only Dashboard Date Drill persists resulting in export.

### Permission

Users of all [user roles](/docs/user-types) can use **Dashboard Date Drill** and **Report Date Drill** on internal dashboards (signed in using their Holistics accounts), [embedded dashboards](/docs/embedded-analytics), or [dashboards shared via shareable links](/guides/user-access#share-a-dashboard).

## FAQs

### What if I have two date dimensions in the same table?
The date drill will be applied to the first date dimension it detects, usually the one in the left-most column.

### The Legacy version of Dashboard Date Drill
Previously, we had a legacy version of Dashboard Date Drill, where users had very limited control over it. 

Since December 2023, a new version has been released with multiple improvements. Refer to our [**release note**](https://community.holistics.io/t/beta-release-a-new-version-of-dashboard-date-drill/1750) for details.

<!-- ### Transition from the legacy version to the new version
- Holistics automatically creates a Dashboard Date Drill in all existing dashboards, mapping it to compatible widgets. 
  - This allows viewers to use the feature immediately without waiting for analysts
  - Analysts can still edit it anytime. 
- For new dashboards created AFTER the new version is enabled, you will need to add Date Drills manually. -->