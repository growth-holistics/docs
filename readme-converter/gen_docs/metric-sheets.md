---
title: "Metric Sheets"
id: metric-sheets
---
Holistics Metric Sheets is a new visualization type that allows you to quickly look at how key metrics of your company change through time, thus helping high-level executives make timely and strategic decisions. 

In particular, you can now gather multiple measures into the same table, view them by different time periods (by day, week, month, month to date...), and organize them by headings or notes. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/d1616c1-metricsheetsdemo.gif",
        "metricsheetsdemo.gif",
        1390,
        904,
        "#e9eae9"
      ]
    }
  ]
}
[/block]
## Setting up Metric Sheet

Metric Sheets is available as a visualization type and can be added as a widget within the Dashboard. 

To create a metric sheet, two fields are compulsory: 

- **Metrics**: Each metric is a row in the Metric Sheet, it must be an aggregated field such as measure, aggregated dimension, or business calculation
- **Date Field:** You can use any date field in your dataset and the measure will be calculated based on that date field. For example, if you use `user.signup_date` for the Metric Sheet, and in Rows, you have `Count of orders` → The Metric Sheet will display *the number of orders made by users who signed up on a specific date*.
[block:callout]
{
  "type": "info",
  "title": "We support the following date aggregations:",
  "body": "- **Standard**: Daily, Weekly, Monthly, Quarterly, Yearly\n- **To** **Date**: Week-to-Date, Month-to-Date, Year-to-Date"
}
[/block]

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/a88cbab-metric-sheet-creating.gif",
        "metric-sheet-creating.gif",
        1920,
        1077,
        "#eeefee"
      ]
    }
  ]
}
[/block]
## Customize your Metric Sheet

**1. Number of Columns**: Specify how much data will be displayed on the Metric Sheet
**2. Heading/notes color**: Add color to the heading to make the sections more distinguishable
**3. Indent**: Adding space from the left margin to indicate hierarchy for measures
**4. Sparkline**: Visualize the changes of measures through time
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/edb3021-doc-ms-viz-settings.png",
        "doc-ms-viz-settings.png",
        1669,
        941,
        "#f7f7f6"
      ]
    }
  ]
}
[/block]
## Set up Filters for Metric Sheet

You can add filters for the Metric Sheet by creating a dashboard filter and apply that filter to the Metric Sheet. 

Changing the filters in the dashboard will then affect the data in the Metric Sheet.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/a58d7ec-Screen_Shot_2020-08-19_at_11.43.35.png",
        "Screen_Shot_2020-08-19_at_11.43.35.png",
        704,
        826,
        "#dcddde"
      ]
    }
  ]
}
[/block]
For date filters, the sequence will look like this:

- The dashboard will apply the date range to the Metric Sheet
- The Metric Sheet, based on the Number of Column and date aggregation (i.e. Day, Week, Month...), will limit the data once more, then display the final results

## Send Metric Sheets in Email Schedule

Since the Metric Sheet is a part of the dashboard, you can schedule it to be sent to your team's or clients' emails. Please note that the metric sheet will be included in the email as a screenshot of its current state in the dashboard. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/391c923-Untitled.png",
        "Untitled.png",
        1163,
        626,
        "#f0f3f4"
      ]
    }
  ]
}
[/block]
## FAQ: Working with non-additive metrics

One possible question raised is whether the new metric sheets work well with non-additive metrics (like daily active users). The answer is yes, since the measure definition is defined separatedly at the modeling layer.

Consider a metric sheets that shows daily active users. Below is the modeling layer:

```
Model dim_dates {
  field date_d
}

Model activities {
  field user_id
  field date_d [ref: > dim_dates.date_d]

  measure active_users = "COUNT(DISTINCT user_id)"
}
```

In the metric sheets, users can drag in the `active_users` measure together with date field. The final SQL generated to calculate weekly active users metric are something like:

```
select
  DATE_TRUNC('week', D.date_d) as week_d,
  COUNT(DISTINCT user_id) AS active_users
from dim_dates D
left join activities A ON D.date_d = A.date_d
[where...]
```

As we can see, the non-additive nature of the metrics can be achieved.
