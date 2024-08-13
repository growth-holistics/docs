---
title: "Extract subfields from date/datetime values"
description: "How to extract the Day of Week, Day of Month, etc from a timestamp/full date in Holistics"
---

In a time-series report, you might want to group data by different time intervals such as (Day of Week, Day of Month, Month of Year, Hour of Day,…).

<img alt="" title="" src="https://cdn.holistics.io/docs/datetime/group_by_day_of_week.jpg" width="782" height="599" />

Currently, Holistics only support date-aggregation by Year, Quarter, Month, Week, Day, Hour, and Minute. Unfortunately, there are no time-related [AQL functions](//as-code/reference/time-intelligence-functions) to calculate datetime values, so you can't extract subfields from date fields. 

Here are workarounds for some typical date/time functions that get subfields from date/datetime values.

## Overall solution

The recommended way would be to [create a custom dimension](/docs/model-fields#adding-custom-dimensions-to-data-model) and apply the appropriate SQL formula to get subfields from date/datetime values

<img alt="" title="" src="https://cdn.holistics.io/docs/datetime/extract-subfields.png" width="655" height="500" />

## Detail formulas

:::info
This section below uses **Postgres** dialect. If you do not use **Postgres**, please be mindful to adapt the syntax to fit your current database’s dialect.
:::

### hour_of_day

<table>
  <tr>
    <td>Function</td>
    <td>extract(hour from timestamp_field)</td>
  </tr>
  <tr>
    <td>Definition</td>
    <td>get the hour of the timestamp (0-23)</td>
  </tr>
  <tr>
    <td>Example</td>
    <td><p>extract(hour from timestamp '2001-02-16 20:38:40'). <i>Result:</i> 20</p>
    </td>
  </tr>
</table>

<img alt="hour_of_day" title="" src="https://cdn.holistics.io/docs/datetime/hour_of_day.png" width="1088" height="548" />

### day_of_week

<table>
  <tr>
    <td>Function</td>
    <td>to_char (date_field, 'day')</td>
  </tr>
  <tr>
    <td>Definition</td>
    <td>get the <b>Day name (Mon, Tue, Wed,…)</b> from the original day</td>
  </tr>
  <tr>
    <td>Example</td>
    <td><p>to_char(date '2022-01-01','day'). <i>Result:</i> ‘saturday’</p>
    </td>
  </tr>
</table>

<img alt="day_of_week" title="" src="https://cdn.holistics.io/docs/datetime/day_of_week.png" width="1079" height="528" />

**Notes:** Here are some formats you can use to extract the day name:

- ‘**`DAY`**’ would return an uppercase name (‘**`SATURDAY`**’)
- ‘**`Day`**’  would return a lowercase name (‘**`Saturday`**’)
- ‘**`DY`**’ would return ‘**`SAT`**’
- ‘**`Dy`**’ would return ‘**`Sat`**’
- ‘**`dy`**’ would return ‘**`sat`**’

### day_of_week_number


<table>
  <tr>
    <td>Function</td>
    <td>extract(isodow from timestamp_field)</td>
  </tr>
  <tr>
    <td>Definition</td>
    <td>get the day of week number (0 - 6; Sunday is 0) (for <i>timestamp</i> values only)</td>
  </tr>
  <tr>
    <td>Example</td>
    <td><p>extract(isodow from timestamp '2001-02-17 20:38:40'). <i>Result:</i> 5</p>
    </td>
  </tr>
</table>

### day_of_month

<table>
  <tr>
    <td>Function</td>
    <td>extract(day from timestamp_field)</td>
  </tr>
  <tr>
    <td>Definition</td>
    <td>get the day of the month field (1-31)</td>
  </tr>
  <tr>
    <td>Example</td>
    <td><p>extract(day from timestamp '2001-02-17 20:38:40'). <i>Result:</i> 17</p>
    </td>
  </tr>
</table>

### day_of_year

<table>
  <tr>
    <td>Function</td>
    <td>extract(doy from timestamp_field)</td>
  </tr>
  <tr>
    <td>Definition</td>
    <td>get the day of the year (1-365/366) (for <i>timestamp</i> values only)</td>
  </tr>
  <tr>
    <td>Example</td>
    <td><p>extract(doy from timestamp '2001-02-17 20:38:40'). <i>Result:</i> 48</p>
    </td>
  </tr>
</table>

### week_of_year

<table>
  <tr>
    <td>Function</td>
    <td>extract(week from timestamp_field)</td>
  </tr>
  <tr>
    <td>Definition</td>
    <td>get the number of the week of the year that the day is in</td>
  </tr>
  <tr>
    <td>Example</td>
    <td><p>extract(week from timestamp '2001-02-17 20:38:40'). <i>Result:</i> 7</p>
    </td>
  </tr>
  <tr>
    <td>Note</td>
    <td><p>By definition (ISO 8601), the first week of a year contains January 4 of that year. (The ISO-8601 week starts on Monday.) In other words, the first Thursday of a year is in week 1 of that year. (for <i>timestamp</i> values only).
Because of this, it is possible for early January dates to be part of the 52nd or 53rd week of the previous year.</p>
    </td>
  </tr>
</table>

### month_of_year

<table>
  <tr>
    <td>Function</td>
    <td>extract(month from timestamp_field)</td>
  </tr>
  <tr>
    <td>Definition</td>
    <td>get the number of the month within the year (1-12)</td>
  </tr>
  <tr>
    <td>Example</td>
    <td><p>extract(month from timestamp '2001-02-17 20:38:40'). <i>Result:</i> 2</p>
    </td>
  </tr>
</table>

### quarter_of_year

<table>
  <tr>
    <td>Function</td>
    <td>extract(quarter from timestamp_field)</td>
  </tr>
  <tr>
    <td>Definition</td>
    <td>get the quarter of the year (1 - 4) that the day is in (for <i>timestamp</i> values only)</td>
  </tr>
  <tr>
    <td>Example</td>
    <td><p>extract(quarter from timestamp '2001-02-17 20:38:40'). <i>Result:</i> 1</p>
    </td>
  </tr>
</table>

## Tips: How to use day-of-week as the Axis title that shows the names of the day in chronological order?

Assuming that, you have an `order` data model. This model has a Datetime dimension `created_at` that contains timestamps like `2022-11-01 09:41:31`.

```
Model order {
  type: 'table'
  ...

  dimension created_at {
    type: 'datetime'
  }
  ...
}
```

**Context:** When using `to_char` to get the day of the week (Sun, Mon…), the results are not acting as an actual date but as a text label. Therefore, they won't get sorted that align week automatically.

**Solution:**

As a workaround, you could do some data transformation to get the day of the week as shown in the image below:

<img alt="" title="" src="https://cdn.holistics.io/docs/datetime/group_by_day_of_week.png" width="690" height="436" />

In the modeling layer, navigate to your model that has the date field used in the dataset. And then:

### Step 1: Get the `day_of_week_number` from the original day

Create new Custom Dimension `day_number` to get the `day_of_week_number`(0-6; Sunday is 6)

The formula for this field is:

```
extract(isodow from {{ #THIS.created_at }}) - 1
```

### Step 2: Get the `day_of_week` name from the original day

Create a new custom dimension `order_day` to get the `day_of_week` name (Monday, Tuesday…) ****by using the formula:

```
to_char({{ #THIS.order_created_at }}, 'Day')
```

### Step 3: Concatenate 2 new fields together

Create a new custom dimension `day_of_week` to concatenate 2 above fields together

```
concat({{ #THIS.day_number }}::text,'-',{{ #THIS.order_day }} )
```

Finally, in the Dataset, you will need to use the `days_of_week` field in the X-Axis.