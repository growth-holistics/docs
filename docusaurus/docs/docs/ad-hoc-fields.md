---
title: "Ad-hoc Fields"
description: "Define ad-hoc Fields when building reports"
---

## Introduction
You're building a report to answer a business question, but you notice that the formula you need is not available in the current dataset yet, which means you either have to ask the Data Team to add that formula for you, or you have to add it yourself. In both cases, it takes longer, and the formula is exposed to other dataset users who may it confusing.

Now, you can define custom formula directly within a report/exploration with our AQL Ad-hoc Fields, so that you can answer more business questions yourself.

Ad-hoc Fields are Ad-hoc Dimensions and Ad-hoc Metrics which are defined within a report (unlike [Dataset Dimensions](/docs/dimensions-in-datasets) and [Dataset Metrics](/docs/metrics-in-datasets) which are defined in datasets)

<video autoplay="autoplay" muted loop width="1852" height="944">
      <source src="https://cdn.holistics.io/product/aql-aql-adhoc-fields-demo-video-20240917-287.mp4" type="video/mp4" />
    </video>

## Walkthrough video

This video walks you through an example where defining AQL Ad-hoc Fields is useful:

<iframe width="850" height="500" src="https://www.youtube.com/embed/aZLzlbCwA-U?si=1y2QQEkrABZ35PjV" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>


## How to create define Ad-hoc Fields?

### Create an Ad-hoc Metric

<img alt="aql-create-adhoc-metrics" title="aql-create-adhoc-metrics" src="https://cdn.holistics.io/product/aql-create-adhoc-metrics-20240913-275.gif" width="963" height="820" />

### Create an Ad-hoc Dimension

<img alt="aql-create-adhoc-dims" title="aql-create-adhoc-dims" src="https://cdn.holistics.io/product/aql-create-adhoc-dims-20240913-276.gif" width="963" height="820" />

## Reference Ad-hoc Fields

Once created, Ad-hoc Fields can be referenced by their field names in other AQL fields:

<img alt="aql-adhoc_aql_usage" title="aql-adhoc_aql_usage" src="https://cdn.holistics.io/product/aql-adhoc_aql_usage-20250203-584.gif" width="883" height="493" />

## How to distinguish between Ad-hoc Fields and Dataset Fields?

There are two ways to distinguish Ad-hoc Fields from Dataset Fields:
- Ad-hoc Fields have the color purple, while Dataset Fields are blue. 
- Ad-hoc Fields are of type "Ad-hoc Metric" or "Ad-hoc Dimension", while Dataset Fields are of type "Metric" or "Dimension"

<img alt="aql-adhoc-fields-dataset-fields" title="aql-adhoc-fields-dataset-fields" src="https://cdn.holistics.io/product/aql-adhoc-fields-dataset-fields-20240912-273.png" width="4811" height="1839" />


## FAQ

**If I define Ad-hoc Fields in a Development dashboard and deploy to Production, will end users see my Ad-hoc Fields on Production as well?**

Yes, your Ad-hoc Fields will be deployed along with your Canvas Dashboard to Production. They will still be Ad-hoc Fields and are editable in Production.

**When I [edit a report in Production](/docs/canvas-dashboard/create-edit-canvas-dashboard/in-reporting) and modify their Ad-hoc Fields, will these changes be made available in Development?**

Yes, when you edit a report in Production, modify their Ad-hoc Fields and save the report, changes made to Ad-hoc Fields will be saved to the report in Development.

**If I define Ad-hoc Fields in a report, and then duplicate that report, will my Ad-hoc Fields be duplicated as well?**

Yes, your Ad-hoc Fields will be duplicated along with your report. However, the Ad-hoc Fields in the duplicated report are not **synchronized** with the original report. If you edit Ad-hoc Fields in the duplicated report, it doesn't affect Ad-hoc Fields in the original one.

**Can I connvert Ad-hoc Fields into Dataset Fields?**

No, this is currently not possible, although we have plans to work on this in the future.




