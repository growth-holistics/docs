---
title: "Date Filter"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:

- [Relative Date Syntax](/docs/datetimes/relative-dates)
:::

Holistics provides several date filtering operators that can be used with [Dashboard Filter](/docs/filters), Report Conditions, and Email Schedule Filters.

<!-- TODO: Move this down -->
:::info Note
Date filters will recognize days in relation to the actively applied timezone. This may affect how reports will be seen by different viewers. Head over to [Timezone Settings](/docs/datetimes/timezones) to learn more about the timezone settings available to your organization.
:::

## Introduction

Date Filter can be applied to fields of Date and Datetime [data types](/docs/data-types). Currently we support the following date comparison operators:

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/b02d061-Selection_193.png" width="356" height="323" /> -->



| Operator                  | Description                                                                                                                            | Example                                                       | Dates selected                                                                                      |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [is on](#is-on)           | Select the exact date                                                                                                                  | `is on 2024-01-01`                                            | 2024-01-01                                                                                          |
| [between](#between)       | Select a date range between two dates, including the boundaries                                                                        | `between 2024-01-01 and 2024-01-03`                           | 2024-01-01, 2024-01-02, 2024-01-03                                                                  |
| [before](#before-after)   | Select all dates before (not including) a particular date                                                                              | `before 2024-01-31`                                           | all dates up to 2024-01-30                                                                          |
| [after](#before-after)    | Select all dates after (not including) a particular date                                                                               | `after 2024-01-01`                                            | all dates from 2024-01-02 onward                                                                    |
| [last](#last-next)        | Select the previous N **complete** time periods. By default, the current incomplete time period is excluded, but can also be included. | The current date is 2024-01-15, and we select `last 3 months` | All dates in the months: Oct 2023, Nov 2023, Dec 2023. Jan 2024 is excluded since it is incomplete. |
| [next](#last-next)        | Select the next N **complete** time periods. By default, the current incomplete time period is excluded, but can also be included.     | The current date is 2024-01-15, and we select `last 3 months` | All dates in the months: Feb 2024, Mar 2024, Apr 2024. Jan 2024 is excluded since it is incomplete. |
| [matches](#matches)       | Select the dates matching a date expression based on natural language, like "yesterday", "last 3 months", "7 days ago"                 | Please click to the link for more detailed examples           |                                                                                                     |
| is null                   | Select the records that do not have date data                                                                                          |                                                               |                                                                                                     |
| is not null               | Select all records that have date data                                                                                                 |                                                               |                                                                                                     |

<!-- - `is on`

This operator **selects the exact date**. If my date filter is `is on 2021-07-05`, only `2021-07-05` would be selected.

- `last`

  By default, this operator selects historical data and calculates the time range based on the **complete time period**, which means it will **exclude the *current* incomplete period.**

  - For example: If today is `2021-06-20` (June 20th, 2021) then the `last 3 days` would include June 17th, 18th, and 19th. The current day, June 20th, is excluded.

  However, we also provide an option to **include the incomplete period** called **“Up to now / Up to today”**

- `next`

  This operator selects future data and calculates the time range based on the **complete time period**, which means it will **exclude the *current* incomplete period** by default.

  - For example: If today is `2021-06-20` (June 20th, 2021) then `the next 3 days` would include June 21st, 22nd, and 23rd. The current day, June 20th, is excluded.

  However, we also provide an option to **include the incomplete period** called **“From now / From today”**.

- `between`

  This operator **includes the selected date boundaries**. If my date filter is `between 2021-10-08 and 2021-10-10`, the result would consist of 3 days: October 8th, 9th, and 10th.

- `before`

  This operator selects historical data that **precedes the selected date**. If my date filter is `before 2021-07-05`, every date **that precedes**`2021-07-05` would be selected, excluding `2021-07-05`.

- `after`

  This operator selects future data that **comes after the selected date**. If my date filter is `after 2021-07-05`, every date that follows `2021-07-05` would be selected, excluding `2021-07-05`.

- `is null`

  This operator **selects all unavailable dates (null)**. If my date filter is `is null` on a record like below:

  ```markdown
  | Sales item | Date       |
  | ---------- | ---------- |
  | Shoes      | 2021-07-01 |
  | Hats       | 2021-07-12 |
  | Scarf      | null       |
  ```

  then **only the date on the last row** would be selected.

- `is not null`

  This operator **selects all available dates (not null)**. If my date filter is `is not null` on a record like below:

  ```markdown
  | Sales item | Date       |
  | ---------- | ---------- |
  | Shoes      | 2021-07-01 |
  | Hats       | 2021-07-12 |
  | Scarf      | null       |
  ```

  then **every date except for the last row** would be selected. -->



<!-- The following section describes in detail the behavior of each operator on your data. -->

<!-- > **Note:** The samples below are from a PostgreSQL database. The syntax may differ from the database you are working with. -->

## Is on

With the `is on` operator, you will get the data of the exact date that you selected

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-ison.png" width="881" height="857" />


## Between

With `between` operator, data points that lie on the boundaries will be included:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-between.png" width="859" height="847" />

In case you would like to exclude data points that lie on the boundaries, you can use the [matches](#matches) operator instead.


## Before, After

With `before` and `after` operators, any data points that lie on the date selected will be excluded:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-before.png" width="869" height="845" />


## Last, Next

When selecting these operators, you can specify the number of time periods (day, week, month, year) to look back/look forward. For example:

- Last 180 days
- Last 3 months up to today
- Last 1 year

By default, the periods are resolved into **complete time periods** by the current date. 
For example, if today is **2024-01-15**, then **December 2023** and **February 2024** are considered **complete months**, and January 2024 is considered **incomplete**.

The following sections will go into more details of this concept.

### Complete and incomplete time periods

For example, **last 2 months** will be resolved into "2 complete past months", which:

- **is not equivalent to the last 60 days or last 61 days**, etc., because different months have different numbers of days
- **and does not include the current month** because the current month is not complete.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/time-unit-whole-partial.png" width="833" height="235" />

For example, here we filter `last 3 months`: If today is June 15th, you will get data for March, April, and May, and **no data for June**.
<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-last-month-v2.png" width="973" height="729" />


### How to include current partial (incomplete) period

When using `last` operator:

- For “minutes” & “hours”: The option **“Up to now”** extends the end point of your selected time range up to this very second.
- For “days”, “weeks” or longer: The option “**Up to today**” extends the end point of your selected time range up to the end of today.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/up-to-today.png" width="1332" height="798" />

:::info TIPS
You can also use [**matches**](#matches) operator to include the current partial time period.

For example, use `last 3 months - today` syntax to include both **data of the past 3 complete months** and **this partial month** up to the current date.
:::

For example, assuming that it’s 20:01:04 on June 30 right now, if we filter `last 6 hours` with the “Up to now” option, we will get data from 14:00:00 to 20:01:04 on June 30.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-last-hour-utn.png" width="1013" height="733" />

Similarly, assuming that today is June 30, 2022, if we filter the `last 3 years` with the “Up to today” option, we will get data from 2019 to the end of today - June 30, 2022.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/filters/date-operator-last-year-utt.png" width="1013" height="733" />


## Matches

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/b4199b6-smart_date_filters.gif" width="495" height="367" />

`matches` is a special operator that can smartly translate time expressions in natural language to exact date ranges. Note that the `matches` operator resolves condition values at runtime, not when saving the report.

Examples of valid syntax:

- yesterday
- Monday last week
- last 2 months
- last 3 months - today
- 3 weeks ago till today
- 300 days ago - 7 days ago
- next 3 years in the future
- 19:00 yesterday to now
- Dec 2018 - 1/1/2020
- 1998 - 2018

The `matches` operator can be used for exact date matching and date range matching.


### Exact date

Both absolute and relative date values are acceptable.

<table>
  <thead>
    <th>Format</th>
<th>Description</th>
<th>Example</th>
  </thead>
  <tbody>
    <tr><td><p><code>DD MMM YYYY</code>, <code>MMM DD YYYY</code></p>
</td>
<td>
</td>
<td><p>01 April 2020, April 01 2020</p>
</td></tr>
<tr><td><p><code>DD-MM-YYYY</code>, <code>YYYY-MM-DD</code></p>
</td>
<td>
</td>
<td><p>01-04-2020, 2020-04-01</p>
</td></tr>
<tr><td><p><code>DD/MM/YYYY</code>, <code>YYYY/MM/DD</code></p>
</td>
<td>
</td>
<td><p>01/04/2020, 2020/04/01</p>
</td></tr>
<tr><td><p><code>today</code>, <code>yesterday</code>, <code>tomorrow</code></p>
</td>
<td>
</td>
<td>
</td></tr>
<tr><td><p><code>[weekday] this week</code></p>
</td>
<td>
</td>
<td><p>monday this week, wed this week</p>
</td></tr>
<tr><td><p><code>[weekday] next/last x week(s)</code></p>
</td>
<td>
</td>
<td><p>tuesday last 2 weeks, fri last 3 weeks</p>
</td></tr>
<tr><td><p><code>[time period] begin/end</code></p>
</td>
<td><p>The first/last day of the time period. Time period can include:
  - this year/ month/ week
  - last x year(s)/ month(s)/ week(s)
  - next x year(s)/ month(s)/ week(s)</p>
</td>
<td><p>Today is Mar 15, 2020.
<code>last month begin</code> will translate to Feb 01, 2020.</p>
</td></tr>
<tr><td><p><code>x day(s) ago </code></p>
</td>
<td>
</td>
<td><p>1 day ago, 2 days ago</p>
</td></tr>
<tr><td><p><code>beginning </code></p>
</td>
<td><p>This equal to “1970-01-01” which is the earliest day for our system</p>
</td>
<td>
</td></tr>
  </tbody>
</table>

### Date range

The following table details the date range matching syntax and their behaviors.

<table>
  <thead>
    <th>Format</th>
<th>Description</th>
<th>Example</th>
  </thead>
  <tbody>
    <tr><td><p><code>MMM YYYY</code></p>
</td>
<td><p>Cover all dates in a month.</p>
</td>
<td><p>April 2020, Mar 2020</p>
</td></tr>
<tr><td><p><code>YYYY</code></p>
</td>
<td><p>Cover all dates in a year.</p>
</td>
<td><p>2019, 2020</p>
</td></tr>
<tr><td><p><code>[start date] -/to [end date]</code></p>
</td>
<td><p>Cover all dates in range, <strong>including end date</strong>. <code>[date]</code> accepts both absolute and relative values.
Note: there must be spaces around the hyphen</p>
</td>
<td><p>2020-03-01 to 2020-04-01, last month end - today</p>
</td></tr>
<tr><td><p><code>[start date] till/until [end date]</code></p>
</td>
<td><p>Cover all dates in range, <strong>excluding end date</strong>.</p>
</td>
<td><p>2020-03-01 till 2020-04-01, last month end until today, 60 days ago until 8 days ago</p>
</td></tr>
<tr><td><p><code>last x year(s)/ month(s)/ week(s)/ day(s)</code></p>
</td>
<td><p>Cover all dates in the previous x units, except the current year/ month/ week/ date.</p>
</td>
<td><p>Today is Mar 15 2020. <code>last 2 years</code> covers 2018 and 2019, <code>last 2 months</code> covers Jan and Feb 2020</p>
</td></tr>
<tr><td><p><code>x year(s)/ month(s) /week(s) ago</code></p>
</td>
<td><p>Cover all dates in a single year/month/week at <strong>x units</strong> before the current time.</p>
</td>
<td><p>Today is Mar 15 2020. <code>2 months ago</code> covers the whole January 2020, <code>2 years ago</code> covers 2018.</p>
</td></tr>
<tr><td><p><code>this year/month/week</code></p>
</td>
<td><p>Cover all dates within the same year/month/week with the current time.</p>
</td>
<td><p>Today is Mar 15 2020. <code>this month</code> covers the whole March 2020, <code>this year</code> covers 2020.</p>
</td></tr>
<tr><td><p><code>next x year(s)/ month(s)/ week(s)/ day(s)</code></p>
</td>
<td><p>Cover all dates in the next x units, except the current year/month/week/date</p>
</td>
<td><p>Today is Mar 15 2020. <code>next 2 years</code> cover 2021 and 2022, <code>next 2 days</code> cover Mar 16 and 17.</p>
</td></tr>
  </tbody>
</table>

> **Note:** We only support Date range matching at the moment. Please [leave us a note](https://form.jotform.com/201562151159045) if **Time range matching** is critical to you.

## Creating a Date Filter

<!-- TODO: add GIF -->

You can create a Date filter in two ways:

1. At Filter Type, select **Field** filter, and point to a Date/ Datetime field in a model
2. Select the **Date** filter to create a manual input filter

<img alt="Creating a Date Filter" title="" src="https://cdn.holistics.io/docs/filter/create_date_filter.png" width="751" height="409" />

## Mapping a Date Filter

The Date Filter can only be mapped to widget fields of Date/Datetime type:

<img alt="Mapping a Date Filter" title="" src="https://cdn.holistics.io/docs/filter/date_filter.png" width="741" height="862" />

_Only fields of Date type are available when selecting fields to map your filters to the widgets_
