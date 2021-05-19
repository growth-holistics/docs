---
title: Week Start Date
---

_(This feature is currently in active development. Please reach out if you want to become beta tester)_

## Introduction

By default, Holistics considers Monday as the "start of the week". If this does not suit your organization's definition of week, for example, you want Sunday to be the first day of the week, you can easily change it with our **Week Start Date Setting**. 

You can find this setting in **Admin Settings > Week Start Date** section: 

![](https://cdn.holistics.io/docs/week%20start%20date/WSD%20Settings.png)

:::caution
Changing Week Start Date Settings will affect the underlying SQL queries being generated for every report, thus their results. Please do this carefully and considerately.
:::

## How Week Start Date affects your report

This setting will have effect in the following scenarios: 

- Processed date range in Week aggregation
- Relative week resolution: Resolving text like `this week`, `last 2 weeks` into absolute date ranges.

### Processed date range in Week Transformation 

When you have a date or time field, and you want to report a measure aggregated to Week grain, Holistics will get the week value out of your date-time value, and display the start-end dates of that week. Different **Week Start Date settings** will produce different processed date ranges:

![](https://cdn.holistics.io/docs/week%20start%20date/Week%20aggregation.png)

**Week Transformation** is used in different places in Holistics:  

- Data model preview, Data exploration:

    ![](https://cdn.holistics.io/docs/week%20start%20date/explore.png)

- Metric Sheet:

    ![](https://cdn.holistics.io/docs/week%20start%20date/metric%20sheet.png)

- Date Drill:

    ![](https://cdn.holistics.io/docs/week%20start%20date/Date%20drill.png)

### Relative week resolution

The Week Start Date Setting also affects how Holistics resolves "relative week" filter values into actual date range. 

![](https://cdn.holistics.io/docs/week%20start%20date/relative%20week%202.png)

For example, given **today is 19th August 2019 (Wednesday):**

- If your weeks start on Monday, `last week` will be resolved into a date range from **10th August 2019 (Monday)** to **16th August 2019 (Sunday)**.
- However, if your week starts on Sunday, the result will be totally different.

![](https://cdn.holistics.io/docs/week%20start%20date/relative%20week%201.png)