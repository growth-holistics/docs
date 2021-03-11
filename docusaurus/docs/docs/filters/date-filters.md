---
title: "Date Filters"
---
## What is Date Filter?

Date Filter is one of the manual-input filter types that can create filtering conditions on time-base fields.
For example:
- To see revenue on a specific date
- To see user growth in the last 3 weeks

Date Filter can be applied to fields of Date and Datetime [data type](/docs/data-types.md).

![](https://cdn.holistics.io/docs/readme/b02d061-Selection_193.png)

## Date Operators

- last, next: when selecting these operators, you can also choose a **modifier** to specify the time unit (day, week, month, year)
- between
- before
- after
- is on
- is null
- is not null

## Matches

![](https://cdn.holistics.io/docs/readme/b4199b6-smart_date_filters.gif)

Using NLP, `matches` operator can smartly translate the text you input to a time range.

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

