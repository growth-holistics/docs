---
title: "Working With Dates"
id: working-with-dates
---
There are a few things to note when working with dates in Holistics.

# Global Time Zone

In Holistics, **All schedules** (email schedules, imports, data transforms, etc...) are based on your browser's timezone. 

On the other hand, **Relative date/time** are calculated using the Global Time Zone that is set in the [Settings](https://secure.holistics.io/manage/settings) page. This is the organization-wide timezone.

# Relative Data Syntax in Filters
Using NLP, matches operator can smartly translate the text you input to a time range. To learn more, please follow this [doc](https://docs.holistics.io/docs/date-filters). 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f9358ff-b4199b6-smart_date_filters1.gif",
        "b4199b6-smart_date_filters[1].gif",
        495,
        367,
        "#f9f9fb"
      ]
    }
  ]
}
[/block]
# Relative Date Syntax in Data Import

When importing data from some sources (for example, Google Analytics) you can specify the start/end date with relative date syntax:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/1c95bd1-Selection_980.png",
        "Selection_980.png",
        493,
        417,
        "#e2e3e3"
      ]
    }
  ]
}
[/block]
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

We also support "begin" or "end" to indicate the beginning/end of each week/month/year.

# Date Format

We currently support the following date format when displaying in charts:
* Day
* Week
* Month
* Quarter
* Year
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/10f8fa2-bd69670-date-format.png",
        "bd69670-date-format.png",
        254,
        295,
        "#f7f8f8"
      ]
    }
  ]
}
[/block]

[block:image]
{
  "images": [
    {
      "image": []
    }
  ]
}
[/block]
