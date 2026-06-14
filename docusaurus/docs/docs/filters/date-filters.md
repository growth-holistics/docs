---
title: "Date Filter"
description: "Reference for every date filter operator in Holistics (is on, between, before, after, last, next, matches) with examples showing which dates each selects."
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:

- [Natural Time Expression](/docs/datetimes/relative-dates)
:::

Holistics provides several date filtering operators that can be used with [Dashboard Filter](/docs/filters), Report Conditions, and Email Schedule Filters.

<!-- TODO: Move this down -->
:::info Note
Date filters will recognize days in relation to the actively applied timezone. This may affect how reports will be seen by different viewers. Head over to [Timezone Settings](/docs/datetimes/timezones) to learn more about the timezone settings available to your organization.
:::

## Introduction

Date Filter can be applied to fields of Date and Datetime [data types](/docs/data-types). Currently we support the following date comparison operators:

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/b02d061-Selection_193.png" width="356" height="323" /> -->


<table>
  <thead>
    <tr>
      <th>Operator</th>
      <th>Description</th>
      <th>Example</th>
      <th>Dates selected</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="#is-on">is on</a></td>
      <td>Select the exact date</td>
      <td><code>is on 2024-01-01</code></td>
      <td>2024-01-01</td>
    </tr>
    <tr>
      <td><a href="#between">between</a></td>
      <td>Select a date range between two dates, including the boundaries</td>
      <td><code>between 2024-01-01 and 2024-01-03</code></td>
      <td>2024-01-01, 2024-01-02, 2024-01-03</td>
    </tr>
    <tr>
      <td><a href="#before-after">before</a></td>
      <td>Select all dates before (not including) a particular date</td>
      <td><code>before 2024-01-31</code></td>
      <td>all dates up to 2024-01-30</td>
    </tr>
    <tr>
      <td><a href="#before-after">after</a></td>
      <td>Select all dates after (not including) a particular date</td>
      <td><code>after 2024-01-01</code></td>
      <td>all dates from 2024-01-02 onward</td>
    </tr>
    <tr>
      <td><a href="#last-next">last</a></td>
      <td>Select the previous N <strong>complete</strong> time periods. By default, the current incomplete time period is excluded, but can also be included.</td>
      <td>Today is 2024-01-15, and we select <code>last 3 months</code></td>
      <td>All dates in the months: Oct 2023, Nov 2023, Dec 2023. Jan 2024 is excluded since it is incomplete.</td>
    </tr>
    <tr>
      <td><a href="#last-next">next</a></td>
      <td>Select the next N <strong>complete</strong> time periods. By default, the current incomplete time period is excluded, but can also be included.</td>
      <td>Today is 2024-01-15, and we select <code>next 3 months</code></td>
      <td>All dates in the months: Feb 2024, Mar 2024, Apr 2024. Jan 2024 is excluded since it is incomplete.</td>
    </tr>
    <tr>
      <td><a href="#matches">matches</a></td>
      <td>Select the dates matching a date expression based on natural language, like "yesterday", "last 3 months", "7 days ago"</td>
      <td>Please click to the link for more detailed examples</td>
      <td></td>
    </tr>
    <tr>
      <td>is null</td>
      <td>Select the records that do not have date data</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td>is not null</td>
      <td>Select all records that have date data</td>
      <td></td>
      <td></td>
    </tr>
  </tbody>
</table>


The following section describes in detail the behavior of each operator on your data.

**Note:** The samples below are from a PostgreSQL database. The syntax may differ from the database you are working with.

## Is on

With the `is on` operator, you will get the data of the exact date that you selected

<details>
  <summary><b>Example</b></summary>
  <img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-ison.png" width="881" height="857" />
</details>

## Between

With `between` operator, data points that lie on the boundaries will be included:

<details>
  <summary><b>Example</b></summary>
  <img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-between.png" width="859" height="847" />
</details>

In case you would like to exclude data points that lie on the boundaries, you can use the [matches](#matches) operator instead.


## Before, After

With `before` and `after` operators, any data points that lie on the date selected will be excluded:

<details>
  <summary><b>Example</b></summary>
<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-before.png" width="869" height="845" />
</details>

## Last, Next

When selecting these operators, you can specify the number of time periods (day, week, month, year) to look back/look forward. For example:

- Last 180 days
- Last 3 months up to today
- Last 1 year

By default, the periods are resolved into **complete time periods** by Today. 
For example, Today is **2024-01-15**, then **December 2023** and **February 2024** are considered **complete months**, and January 2024 is considered **incomplete**.

The following sections will go into more details of this concept.

### Complete and incomplete time periods

For example, **last 2 months** will be resolved into "2 complete past months", which:

- **is not equivalent to the last 60 days or last 61 days**, etc., because different months have different numbers of days
- **and does not include the current month** because the current month is not complete.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/time-unit-whole-partial.png" width="833" height="235" />

For example, here we filter `last 3 months`: Today is June 15th, you will get data for March, April, and May, and **no data for June**.

<details>
  <summary><b>Example</b></summary>
<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-last-month-v2.png" width="973" height="729" />
</details>

### How to include current partial (incomplete) period

When using `last` operator:

- For “minutes” & “hours”: The option **“Up to now”** extends the end point of your selected time range up to this very second.
- For “days”, “weeks” or longer: The option “**Up to today**” extends the end point of your selected time range up to the end of today.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/up-to-today.png" width="1332" height="798" />

:::info TIPS
You can also use [**matches**](#matches) operator to include the current partial time period.

For example, use `last 3 months - today` syntax to include both **data of the past 3 complete months** and **this partial month** up to Today.
:::

For example, assuming that it’s 20:01:04 on June 30 right now, if we filter `last 6 hours` with the “Up to now” option, we will get data from 14:00:00 to 20:01:04 on June 30.

<details>
  <summary><b>Example</b></summary>
<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-last-hour-utn.png" width="1013" height="733" />
</details>

Similarly, assuming that today is June 30, 2022, if we filter the `last 3 years` with the “Up to today” option, we will get data from 2019 to the end of today - June 30, 2022.

<details>
  <summary><b>Example</b></summary>
<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-last-year-utt.png" width="1013" height="733" />
</details>


## Matches

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/b4199b6-smart_date_filters.gif" width="495" height="367" />

`matches` is a special operator that can translate time expressions in **natural language** to the standard time filtering conditions in SQL.

The `matches` operator can be used for exact date, date range and time range matching. Examples of valid syntax:

- yesterday
- Monday last week
- last 2 months
- last 3 months - today
- last 3 hours to now
- next 3 years
- Dec 2018 - 1/1/2020
- 1998 - 2018
...

For more information, please refer to the dedicated [Natural Time Expression docs](/docs/datetimes/relative-dates).

:::info Note
The `matches` operator resolves condition values at runtime, not when saving the report.
:::

<!-- :::info Note
We only support Date range matching at the moment. Please [leave us a note](https://form.jotform.com/201562151159045) if **Time range matching** is critical to you.
::: -->

## Creating a Date Filter

You can create a Date filter in two ways:

1. At Filter Type, select **Field** filter, and point to a Date/ Datetime field in a model
2. Select the **Date** filter to create a manual input filter

<img alt="Creating a Date Filter" title="" src="https://cdn.holistics.io/docs/filter/create_date_filter.png" width="751" height="409" />

## Mapping a Date Filter

The Date Filter can only be mapped to widget fields of Date/Datetime type:

<img alt="Mapping a Date Filter" title="" src="https://cdn.holistics.io/docs/filter/date_filter.png" width="741" height="862" />

_Only fields of Date type are available when selecting fields to map your filters to the widgets_
