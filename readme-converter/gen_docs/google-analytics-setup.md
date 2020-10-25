---
title: "Google Analytics Setup"
id: google-analytics-setup
---
The **Google Analytics Data Model** lets you load your GA data into your relational databases via the <a href="https://developers.google.com/analytics/devguides/reporting/core/v4/" target="_blank">Google Analytics Reporting API</a>.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/2d65c6f-GA_integration.png",
        "GA_integration.png",
        795,
        628,
        "#fbfdfc"
      ]
    }
  ]
}
[/block]

[block:api-header]
{
  "title": "Model your Google Analytics data"
}
[/block]

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/4993d17-release_-_3rd_party_dm_-_ga.gif",
        "release - 3rd party dm - ga.gif",
        1364,
        768,
        "#fcfcfa"
      ]
    }
  ]
}
[/block]

[block:callout]
{
  "type": "warning",
  "body": "Please note that you need a [Data Warehouse](data-warehouse#section-supported-data-warehouse.md) to load your Google Analytics data into. If you don't have any, please check out our guide [here](https://docs.holistics.io/docs/data-warehouses#section-check-out-these-guides-if-you-dont-have-a-data-warehouse-yet).",
  "title": "Requirement"
}
[/block]
## 1. Go to Data Modeling page
At this step, you must already have a modeling-support source. Select the source that you want to load your Google Analytics into.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/89eb400-choose-dw.png",
        "choose-dw.png",
        928,
        616,
        "#eceded"
      ]
    }
  ]
}
[/block]
##2. Create Data Model from Other Sources
Click on Create, choose Other Sources and select **Google Analytics**.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/6868144-step2.png",
        "step2.png",
        1468,
        696,
        "#fcfcfc"
      ]
    }
  ]
}
[/block]
##3. Connect to Google Analytics
If you have previously connected to your Google Analytics account, you can select a property from the dropdown. If not, select **+ Connect new data source**.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/2e125f4-connect-to-ga.png",
        "connect-to-ga.png",
        1470,
        817,
        "#c7c7c7"
      ]
    }
  ]
}
[/block]
Holistics will first request your permission to connect to your Google Analytics account. The credentials will be saved for further use.

##4. Load your Data

First, select a [Property](https://support.google.com/analytics/answer/2649554) and an [Analytics View](https://support.google.com/analytics/answer/2649553?hl=en).

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/9eaa69d-load-data.png",
        "load-data.png",
        1192,
        692,
        "#fbfcfc"
      ]
    }
  ]
}
[/block]
Next, select **Metrics** (required), **Dimensions**, and **Date Range** to build a Google Analytics query. For an in-depth guide about Google Analytics dimensions and metrics, please refer to [this guide by Google](https://support.google.com/analytics/answer/1033861).
[block:callout]
{
  "type": "info",
  "body": "Google Analytics only allows a maximum number of **7 Dimensions** and **10 Metrics**.",
  "title": "Analytics API limits"
}
[/block]
After that, customize your query with **Filter**. Some basic syntax:

**Metric Filters**
[block:parameters]
{
  "data": {
    "h-0": "Operator",
    "h-1": "Description",
    "h-2": "Examples",
    "0-0": "==",
    "1-0": "!=",
    "2-0": ">",
    "3-0": "<",
    "4-0": "\\>=",
    "5-0": "<=",
    "0-1": "Equals",
    "1-1": "Does not equal",
    "2-1": "Greater than",
    "3-1": "Less than",
    "4-1": "Greater than or equal to",
    "5-1": "Less than or equal to",
    "0-2": "ga:timeOnPage==10",
    "1-2": "ga:timeOnPage!=10",
    "2-2": "ga:timeOnPage>10",
    "3-2": "ga:timeOnPage<10",
    "4-2": "ga:timeOnPage>=10",
    "5-2": "ga:timeOnPage<=10"
  },
  "cols": 3,
  "rows": 6
}
[/block]
**Dimension Filters**
[block:parameters]
{
  "data": {
    "0-0": "==",
    "1-0": "!=",
    "2-0": "=@",
    "3-0": "!@",
    "4-0": "=~",
    "5-0": "!~",
    "0-1": "Exact match",
    "1-1": "Does not match",
    "2-1": "Contains substring",
    "3-1": "Does not contain substring",
    "4-1": "Contains a match for the regular expression",
    "5-1": "Does not match regular expression",
    "0-2": "ga:country==Singapore",
    "1-2": "ga:country!=Singapore",
    "2-2": "ga:country=@si",
    "3-2": "ga:country!@si",
    "4-2": "ga:country=~^s.*",
    "5-2": "ga:country!~^s.*"
  },
  "cols": 3,
  "rows": 6
}
[/block]
**Combining filters**
- **OR**: using a comma (`,`) to define `OR` operator. Example:
```
ga:country==Hong Kong,ga:country=Canada
```

- **AND**: using a semi-colon (`;`) to define `AND` operator. Example:
```
ga:browser==Firefox;ga:operatingSystem==Windows,ga:operatingSystem==Macintosh
```

For more details, please refer to [Google Analytics's Filter Syntax docs](https://developers.google.com/analytics/devguides/reporting/core/v4/migration#filters).

After that, click **Validate query** to Preview your data, then Execute.

##5. Advanced Settings
From [Advanced Settings](third-party-models#section-advanced-settings.md) you can modify the destination table from Destination Settings, and control how column types will be cast from Sync Configuration. Please visit the dedicated page for more details.

# Other Notes

## Relative Date
Holistics allows relative date range when loading data from Google Analytics. Please refer to [Working With Dates - Relative Date Syntax](working-with-date#section-relative-date-syntax.md) for more information.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/acb1aff-Screenshot_2.png",
        "Screenshot_2.png",
        927,
        711,
        "#fdfdfd"
      ]
    }
  ]
}
[/block]

## Data Sampling
Basing on the combination of your dimensions and metrics, a Google Analytics query may return aggregations based on **sampled data** instead of your full data. For more details, please refer to [this documentation](https://support.google.com/analytics/answer/2637192?hl=en) by Google.
When sampling is applied, Holistics will try to import the most accurate data provided.
