---
title: "Extract Date Parts from Dates"
description: "How to extract the Day of Week, Day of Month, etc from a timestamp/full date in Holistics"
---
In a time-series report, you may want to group data by different time intervals such as Day of Week, Day of Month, Month of Year, Hour of Day, etc. Our **Date Parts** feature helps you extract these specific types of dates from time dimensions so that you can slice your data under different time lenses.

Here’s an example of how you can slice total orders by month of the year in a pivot table.

<img alt="reporting-date-part-intro" title="reporting-date-part-intro" src="https://cdn.holistics.io/product/reporting-date-part-intro-20241113-399.png" width="1810" height="1225" />

## Where to find the Date Parts functions

When you have included a time dimension in your report, you can access the Date Parts functions by clicking on that dimension in the visualization setting.

<img alt="reporting-date-part-gif" title="reporting-date-part-gif" src="https://cdn.holistics.io/product/reporting-date-part-gif-20241113-400.gif" width="458" height="465" />

## Supported Date Parts functions

- By Quarter of Year.
- By Month of Year.
- By ISO Week.
- By Days of Week.
- By Days of Month.
- By Hour of Day.

## How Date Part functions work

| Date Parts functions | Input | Output |
| --- | --- | --- |
| By Quarter of Year. | 2021-06-10 14:19:15.000000 | Q2 2021 |
| By Month of Year. | 2021-06-10 14:19:15.000000 | June |
| By ISO Week. | 2021-06-10 14:19:15.000000 | W23 |
| By Days of Week. | 2021-06-10 14:19:15.000000 | Thursday |
| By Days of Month. | 2021-06-10 14:19:15.000000 | 10 |
| By Hour of Day. | 2021-06-10 14:19:15.000000 | 14 |