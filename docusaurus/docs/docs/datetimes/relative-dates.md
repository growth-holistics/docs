---
title: "Natural Time Expression"
description: "Natural Time Expression is used to express time-related filtering condition in natural language."
---

:::tip Knowledge Checkpoint
This documentation assumes you are familiar with the following concepts:
- [Complete time period](/docs/filters/date-filters#complete-and-incomplete-time-periods)
:::

# Introduction

Using the [matches](/docs/filters/date-filters#matches) filter operator and our natural time expressions, you can construct flexible time filtering conditions for your report. We categorize the time expressions by their functionality:

- **Select exactly one time unit:** The expression helps users selecting one particular time unit, like a certain year, day, or hour. 
- **Select a time span:** The expression helps users selecting more than one time unit (like 2 years, 3 days, 4 hours), or a range from one to another time point.

:::info Time unit
The **time units** we currently support are: `year(s)`, `quarter(s)`, `months(s)`, `week(s)`, `day(s)`, `hour(s)`, `minute(s)`, `second(s)`
:::

## Select exactly one time unit

### Absolute time expressions

<table>
  <thead>
    <tr>
      <th>Pattern</th>
      <th>Example</th>
      <th>Time covered</th>
      <th>Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>YYYY</code></td>
      <td><code>2024</code></td>
      <td>All time in the year 2024</td>
      <td></td>
    </tr>
    <tr>
      <td><code>MMM YYYY</code>, <code>MMMM YYYY</code></td>
      <td><code>Apr 2024</code>, <code>April 2024</code></td>
      <td>All time in April of 2024</td>
      <td></td>
    </tr>
    <tr>
      <td><code>DD MMM YYYY</code>, <code>MMM DD YYYY</code></td>
      <td><code>30 April 2024</code>, <code>April 30 2024</code></td>
      <td>2024-04-30</td>
      <td></td>
    </tr>
    <tr>
      <td><code>DD-MM-YYYY</code>, <code>YYYY-MM-DD</code></td>
      <td><code>30-04-2024</code>, <code>2024-04-30</code></td>
      <td>2024-04-30</td>
      <td></td>
    </tr>
    <tr>
      <td><code>DD/MM/YYYY</code>, <code>YYYY/MM/DD</code></td>
      <td><code>30/04/2024</code>, <code>2024/04/30</code></td>
      <td>2024-04-30</td>
      <td></td>
    </tr>
    <tr>
      <td><code>HH</code><br></br><code>HH:MM</code><br></br><code>HH:MM:SS</code></td>
      <td><code>15</code><br></br><code>15:00</code><br></br><code>15:00:30</code></td>
      <td>From the beginning the time expression to just before the <strong>next smallest unit of the expression</strong> starts.<br></br><code>15:00</code> covers 60 seconds from 15:00:00 to just before the next minute (15:01:00) starts, because minute is the smallest unit mentioned.</td>
      <td>Without a <code>[date]</code> part, the time is interpreted as <strong>of the current date</strong>.</td>
    </tr>
    <tr>
      <td><code>[date] [time]</code></td>
      <td><code>2024-04-30 15</code><br></br><code>2024-04-30 15:00</code><br></br><code>2024-04-30 15:00:30</code></td>
      <td>The time period of the mentioned date</td>
      <td>Only accepted <code>[date]</code> formats: DD-MM-YYYY, YYYY-MM-DD, DD/MM/YYYY, YYYY/MM/DD.</td>
    </tr>
  </tbody>
</table>


### Relative time expressions

Relative time expression's resolution to an exact time will depend on the current time.

<table>
  <thead>
    <tr>
      <th>Pattern</th>
      <th>Example</th>
      <th>Time covered</th>
      <th>Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>beginning</code></td>
      <td></td>
      <td>1970-01-01</td>
      <td></td>
    </tr>
    <tr>
      <td><code>today</code></td>
      <td>Today is 2024-04-01, and we use <code>today</code></td>
      <td>2024-04-01</td>
      <td></td>
    </tr>
    <tr>
      <td><code>yesterday</code></td>
      <td>Today is 2024-04-01, and we use <code>yesterday</code></td>
      <td>2024-03-31</td>
      <td></td>
    </tr>
    <tr>
      <td><code>tomorrow</code></td>
      <td>Today is 2024-04-01, and we use <code>tomorrow</code></td>
      <td>2024-04-02</td>
      <td></td>
    </tr>
    <tr>
      <td><code>now</code></td>
      <td>Today is 2024-04-01, the current time is 15:00:30, and we use <code>now</code></td>
      <td>2024-04-01 15:00:30</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2"><code>this [time unit]</code></td>
      <td>Today is 2024-04-15, and we use <code>this month</code></td>
      <td>All time within Apr 2024</td>
      <td rowspan="2">Cover all time within the <strong>same <code>[time unit]</code></strong> with the current moment.</td>
    </tr>
    <tr>
      <td>The current time is 2024-04-15 15:30:00, and we use <code>this hour</code></td>
      <td>All time within 2024-04-15, 15pm</td>
    </tr>
    <tr>
      <td><code>[weekday] this week</code></td>
      <td>Today is Thursday 2024-04-18, and we use <code>monday this week</code> or <code>mon this week</code></td>
      <td>2024-04-15</td>
      <td></td>
    </tr>
    <tr>
      <td><code>[weekday] last x week(s)</code></td>
      <td>Today is Thursday 2024-04-18, and we use <code>monday last 1 week</code></td>
      <td>2024-04-08</td>
      <td rowspan="2"><code>last/next</code> keywords behave the same as the <a href="#last-next">last/next operators</a></td>
    </tr>
    <tr>
      <td><code>[weekday] next x week(s)</code></td>
      <td>Today is Thursday 2024-04-18, and we use <code>monday next 1 week</code></td>
      <td>2024-04-22</td>
    </tr>
    <tr>
      <td rowspan="2"><code>[time period] begin</code></td>
      <td>Today is 2024-04-15, and we use <code>this month begin</code></td>
      <td>2024-04-01</td>
      <td rowspan="4">[time period] = this/next/last + [quantity] + [time unit].<br></br><br></br>Examples of [time period]: <code>this year</code>, <code>this month</code>, <code>last 2 weeks</code>, <code>this hour</code>, <code>next 10 minutes</code>...</td>
    </tr>
    <tr>
      <td>The current time is 2024-01-01 15:30, and we use <code>this hour begin</code></td>
      <td>One second from 2024-01-01 15:00:00 to before 2024-01-01 15:00:01 starts</td>
    </tr>
    <tr>
      <td rowspan="2"><code>[time period] end</code></td>
      <td>Today is 2024-04-15, and we use <code>this month end</code></td>
      <td>2024-04-30</td>
    </tr>
    <tr>
      <td>The current time is 2024-01-01 15:30, and we use <code>this hour end</code></td>
      <td>One second from 2024-01-01 15:59:59 to before 2024-01-01 16:00:00 starts</td>
    </tr>
    <tr>
      <td rowspan="2"><code>x [time unit] ago</code></td>
      <td>Today is 2024-04-15, and we use <code>5 days ago</code></td>
      <td>2024-04-10</td>
      <td rowspan="2">Cover a time unit that happened <strong>x complete time units</strong> before now.</td>
    </tr>
    <tr>
      <td>The current time is 2024-04-15 15:30:00, and we use <code>5 hours ago</code></td>
      <td>All time within 2024-04-15, 10am to 11am</td>
    </tr>
    <tr>
      <td rowspan="2"><code>x [time unit] from now</code></td>
      <td>Today is 2024-04-15, and we use <code>2 days from now</code></td>
      <td>2024-04-17</td>
      <td rowspan="2">Cover a time unit that happened <strong>x complete time units</strong> from now.</td>
    </tr>
    <tr>
      <td>The current time is 2024-04-15 15:30:00, and we use <code>5 hours from now</code></td>
      <td>All time within 2024-04-15, 20pm to 21pm</td>
    </tr>
  </tbody>
</table>

<!-- :::tip [time period] Examples
- this year, this month, this week, this day
- next 1 month
- last 2 weeks
- next 2 days
- this hour, this minute, this second
- next 10 minutes
- last 120 seconds
::: -->

:::tip `begin` and `end`
`begin` and `end` keywords are used to return the first and last unit of a time range. They can be used in combination with time span expressions to create very flexible exact-unit selection.

These exact-unit selection can also be used as the **start** and **end** for even more flexible time span selection.
:::

### Examples

- Year: 2024
- Month: Apr 2024 / April 2024
- Date: 30 April 2024, 2024-04-30
- Relative dates:
  - today, tomorrow, yesterday, this day
  - Monday this week, Monday last 2 weeks, Tuesday next week, Tuesday next 2 weeks
  - this month begin, this month end; this week begin, this week end
  - 3 days ago / last 3 days begin 
  - next 2 day end: returns the date of two complete days from the current date
- Date time: 2024-04-30 15:30:00
- Relative time: 
  - now
  - 1 hours ago, 20 minutes ago, 30 seconds ago
  - 1 hour from now, 20 minutes from now, 30 seconds from now

## Select a time span

These expressions help users to select a time range between two points, or select a span of N time units.

<table>
  <thead>
    <th>Pattern</th>
      <th>Example</th>
      <th>Time covered</th>
      <th>Notes</th>
  </thead>
  <tbody>
    <tr>
      <td rowspan="2"><code>[start] -/to [end]</code></td>
      <td>Today is 2024-04-15, and we use <code>2024-04-15 - this month end</code> or <code>today to this month end</code></td>
      <td>All dates from 2024-04-15 to <strong>2024-04-30</strong></td>
      <td rowspan="2">Cover all time between two points <strong>including the end point</strong>.<br></br><code>[start]</code> and <code>[end]</code> can be any <a href="#select-exactly-one-time-unit">exact-unit expression</a>. Their time granularity can be different.</td>
    </tr>
    <tr>
      <td>Current time is 2024-01-01 15:35:00, and we use <code>last 3 hours to this minute</code></td>
      <td>All time from 2024-01-01 12:00:00 to (and including) 2024-01-01 15:35</td>
    </tr>
    <tr>
      <td rowspan="2"><code>[start] till/until [end]</code></td>
      <td>Today is 2024-04-15, and we use <code>today till this month end</code></td>
      <td>All dates from 2024-04-15 to <strong>2024-04-29</strong></td>
      <td rowspan="2">Cover all time between two points, <strong>excluding the end point</strong>.<br></br><code>[start]</code> and <code>[end]</code> can be any <a href="#select-exactly-one-time-unit">exact-unit expression</a>. Their time granularity can be different.</td>
    </tr>
    <tr>
      <td>Current time is 2024-01-01 15:35:00, and we use <code>last 3 hours to this minute</code></td>
      <td>All time from 2024-01-01 12:00:00 to before 2024-01-01 15:35:00 starts</td>
    </tr>
    <tr>
      <td rowspan="2"><code>last x [time unit]</code></td>
      <td>Today is 2024-04-15, and we use <code>last 2 months</code></td>
      <td>All dates in <strong>Feb 2024</strong> and <strong>Mar 2024</strong>, since Apr 2024 is incomplete</td>
      <td rowspan="2">Cover all time in the previous x complete units.</td>
    </tr>
    <tr>
      <td>Current time is 2024-01-01 15:35, and we use <code>last 3 hours</code></td>
      <td>All time from 2024-01-01 12:00 to (and including) 2024-01-01 14pm</td>
    </tr>
    <tr>
      <td rowspan="2"><code>next x [time unit]</code></td>
      <td>Today is 2024-04-15, and we use <code>next 2 months</code></td>
      <td>All dates in <strong>May 2024</strong> and <strong>Jun 2024</strong>, since Apr 2024 is incomplete</td>
      <td rowspan="2">Cover all dates in the next x complete units.</td>
    </tr>
    <tr>
      <td>Current time is 2024-01-01 15:35, and we use <code>next 3 hours</code></td>
      <td>All time from 2024-01-01 16:00 to (and including) 2024-01-01 18pm</td>
    </tr>
  </tbody>
</table>


### Examples
- [start] and [end] in the same unit: 
  - April 15 2024 to may 15 2024, 2024-04-15 to 2024-05-15
  - April 15 2024 until may 16 2024, 2024-04-15 till 2024-05-16
  - 30 april 2024 12:00 till 30 april 2024 14:00
  - last 3 days, next 3 weeks
  - last 10 hours, next 30 minutes

- [start] and [end] in different units:
  - 2023 to september 2024
  - 2 months ago to monday last week
  - this year begin to this week end
  - yesterday to now
  - this weekend to next 2 months

## Caching implications
When using relative time expressions, your SQL will be dynamically generated according to the current time.  
Therefore, relative time expressions can affect how Holistics caches your SQL results.  

For example, let's say we have this filter that uses `now`  
<img alt="modeling-matches-filter" title="modeling-matches-filter" src="https://cdn.holistics.io/product/modeling-matches-filter-20240917-288.png" width="270" height="247" />

When we open the report (containing the above filter) at `2024-09-17 01:09:38.000 -07:00`, the report generates a SQL with this WHERE clause:
```sql {6}
WHERE
  (CAST ( "order_master"."order_created_at" AS timestamptz )
    >= CAST ( '2024-09-14T00:00:00.000-07:00' AS timestamptz ))
  AND
  (CAST ( "order_master"."order_created_at" AS timestamptz )
    < CAST ( '2024-09-17T01:09:38.000-07:00' AS timestamptz ))
```

Then when we open the report at `2024-09-17 01:17:33.000 -07:00`, the report generates another SQL with this WHERE clause:
```sql {6}
WHERE
  (CAST ( "order_master"."order_created_at" AS timestamptz )
    >= CAST ( '2024-09-14T00:00:00.000-07:00' AS timestamptz ))
  AND
  (CAST ( "order_master"."order_created_at" AS timestamptz )
    < CAST ( '2024-09-17T01:17:33.000-07:00' AS timestamptz ))
```

Because the above 2 SQLs are different, Holistics will **not** re-use cache in the latter run, _regardless of the report's cache settings_.

<hr/>

If we used `today` instead of `now`:  
<img alt="modeling-matches-filter-today" title="modeling-matches-filter-today" src="https://cdn.holistics.io/product/modeling-matches-filter-today-20240917-289.png" width="270" height="247" />

The report would generate this **same** SQL when we visit it at **both** `2024-09-17 01:09:38.000 -07:00` and `2024-09-17 01:17:33.000 -07:00`:
```sql {6}
WHERE
  (CAST ( "order_master"."order_created_at" AS timestamptz )
    >= CAST ( '2024-09-14T00:00:00.000-07:00' AS timestamptz ))
  AND
  (CAST ( "order_master"."order_created_at" AS timestamptz )
    < CAST ( '2024-09-18T00:00:00.000-07:00' AS timestamptz ))
```
And Holistics would be able to re-use cache in both runs.

:::tip Conclusion
Be mindful of the caching implications when using Natural Time Expression.

Only use high-freshness values like `now` when you really need high freshness.  
Otherwise, you can choose lower-freshness values like `today`, `this hour`, `last hour`, etc.
:::

Learn more about Holistics Report Caching [here](/docs/performance/data-caching#how-holistics-cache-data).