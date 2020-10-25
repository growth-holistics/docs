---
title: "Date Filters"
id: date-filters
---
# What is Date Filter?
Date Filter is one of the manual-input filter types that can create filtering conditions on time-base fields.
For example:
- To see revenue on a specific date
- To see user growth in the last 3 weeks

Date Filter can be applied to fields of Date and Datetime [data type](data-types.md).
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/b02d061-Selection_193.png",
        "Selection_193.png",
        356,
        323,
        "#fafafb"
      ]
    }
  ]
}
[/block]
# Date Operators
- last, next: when selecting these operators, you can also choose a **modifier** to specify the time unit (day, week, month, year)
- between
- before
- after
- is on
- is null
- is not null

# Matches
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/b4199b6-smart_date_filters.gif",
        "smart_date_filters.gif",
        495,
        367,
        "#f9f9fb"
      ]
    }
  ]
}
[/block]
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

## Exact date
Both absolute and relative date values are acceptable.
[block:parameters]
{
  "data": {
    "0-0": "`DD MMM YYYY`, `MMM DD YYYY`",
    "h-0": "Format",
    "h-1": "Description",
    "h-2": "Example",
    "0-2": "01 April 2020, April 01 2020",
    "1-0": "`DD-MM-YYYY`, `YYYY-MM-DD`",
    "1-2": "01-04-2020, 2020-04-01",
    "2-0": "`DD/MM/YYYY`, `YYYY/MM/DD`",
    "2-2": "01/04/2020, 2020/04/01",
    "3-0": "`today`, `yesterday`, `tomorrow`",
    "4-0": "`[weekday] this week`",
    "4-2": "monday this week, wed this week",
    "5-0": "`[weekday] next/last x week(s)`",
    "5-2": "tuesday last 2 weeks, fri last 3 weeks",
    "6-0": "`[time period] begin/end`",
    "6-1": "The first/last day of the time period. Time period can include:\n  - this year/ month/ week\n  - last x year(s)/ month(s)/ week(s)\n  - next x year(s)/ month(s)/ week(s)",
    "6-2": "Today is Mar 15, 2020. \n`last month begin` will translate to Feb 01, 2020.",
    "7-0": "`x day(s) ago `",
    "7-2": "1 day ago, 2 days ago"
  },
  "cols": 3,
  "rows": 8
}
[/block]
## Date / Time range

Note: We only support Date Range at the moment, please [leave us a note](https://form.jotform.com/201562151159045) if Time range is critical to you.
[block:parameters]
{
  "data": {
    "h-0": "Format",
    "h-1": "Description",
    "h-2": "Example",
    "0-0": "`MMM YYYY`",
    "0-1": "Cover all dates in a month.",
    "0-2": "April 2020, Mar 2020",
    "1-0": "`YYYY`",
    "1-1": "Cover all dates in a year.",
    "1-2": "2019, 2020",
    "2-0": "`[start date] -/to [end date]`",
    "2-1": "Cover all dates in range, *including end date*. `[date]` accepts both absolute and relative values.\nNote: there must be spaces around the hyphen",
    "2-2": "2020-03-01 to 2020-04-01, last month end - today",
    "3-0": "`[start date] till/until [end date]`",
    "3-1": "Cover all dates in range, **excluding end date**.",
    "3-2": "2020-03-01 till 2020-04-01, last month end until today",
    "4-0": "`last x year(s)/ month(s)/ week(s)/ day(s)`",
    "4-1": "Cover all dates in the previous x units, except the current year/ month/ week/ date.",
    "4-2": "Today is Mar 15 2020. `last 2 years` covers 2018 and 2019, `last 2 months` covers Jan and Feb 2020",
    "5-0": "`x year(s)/ month(s) /week(s) ago`",
    "5-1": "Cover all dates in a single month/year/week at **x units** before the current time.",
    "5-2": "Today is Mar 15 2020. `2 months ago` covers the whole January, `2 years ago` covers 2018.",
    "6-0": "`next x year(s)/ month(s)/ week(s)/ day(s)`",
    "6-1": "Cover all dates in the next x units, except the current year/month/week/date",
    "6-2": "Today is Mar 15 2020. `next 2 years` cover 2021 and 2022, `next 2 days` cover Mar 16 and 17."
  },
  "cols": 3,
  "rows": 7
}
[/block]
