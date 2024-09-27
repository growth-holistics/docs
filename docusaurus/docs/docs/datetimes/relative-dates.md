---
title: "Relative Date Syntax"
description: "Relative Date Syntax helps you translate the text your input to a time range."
---

Using NLP, matches operator can smartly translate the text you input to a time range. Usually it works in the [Date Filter](/docs/filters/date-filters.md).

## Matches

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/b4199b6-smart_date_filters.gif" width="495" height="367" />

Using NLP, `matches` operator can smartly translate the text you input to a time range. Do note that the `matches` operator resolves condition values at runtime, not when saving the report.

Examples of valid syntax:
- yesterday
- monday last week
- last 2 months
- 3 weeks ago till today
- next 3 years in the future
- 19:00 yesterday to now
- Dec 2018 - 1/1/2020
- 1998 - 2018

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

### Date / Time range

Note: We only support Date Range at the moment, please [leave us a note](https://form.jotform.com/201562151159045) if Time range is critical to you.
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
<td><p>Cover all dates in range, <em>including end date</em>. <code>[date]</code> accepts both absolute and relative values.
Note: there must be spaces around the hyphen</p>
</td>
<td><p>2020-03-01 to 2020-04-01, last month end - today</p>
</td></tr>
<tr><td><p><code>[start date] till/until [end date]</code></p>
</td>
<td><p>Cover all dates in range, <strong>excluding end date</strong>.</p>
</td>
<td><p>2020-03-01 till 2020-04-01, last month end until today</p>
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



<!-- ## Relative Date Syntax in Data Import

When importing data from some sources (for example, Google Analytics) you can specify the start/end date with relative date syntax:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/1c95bd1-Selection_980.png" width="493" height="417" />

For examples:
- yesterday
- today
- 2 weeks ago
- 1 month ago
- 30 days ago
- 2 weeks from now
- last week Tuesday
- 3rd Wednesday in November
- last month end (the last day of the previous month)
- last month begin (the first day of the previous month)

We also support "begin" or "end" to indicate the beginning/end of each week/month/year. -->

<!-- ## Date Format

We currently support the following date format when displaying in charts:
* Day
* Week
* Month
* Quarter
* Year

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/10f8fa2-bd69670-date-format.png" width="254" height="295" />
 -->


<!-- ## Global Time Zone

In Holistics, **All schedules** (email schedules, imports, data transforms, etc...) are based on your browser's timezone. 

On the other hand, **Relative date/time** are calculated using the Global Time Zone that is set in the [Settings](https://secure.holistics.io/manage/settings) page. This is the organization-wide timezone.
 -->

## Caching implications
When using relative dates, your SQL will be dynamically generated according to the current time.  
Therefore, relative dates can affect how Holistics caches your SQL results.  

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
Be mindful of the caching implications when using Relative Date syntax.

Only use high-freshness values like `now` when you really need high freshness.  
Otherwise, you can choose lower-freshness values like `today`, `this hour`, `last hour`, etc.
:::

Learn more about Holistics Report Caching [here](/docs/data-caching#how-holistics-cache-data).