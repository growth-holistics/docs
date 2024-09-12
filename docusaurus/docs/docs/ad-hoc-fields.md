---
title: "Ad-hoc fields"
description: "Define ad-hoc fields when building reports"
---

## What are Ad-hoc Fields?

Ad-hoc Fields are metrics or dimensions that are persisted to your reports instead of in datasets and models. Ad-hoc Fields can either be Ad-hoc Metrics or Ad-hoc Dimensions.

## When to define Ad-hoc Fields?

When you're building a report to answer a particular business question, you may want to define Ad-hoc Metrics or Dimensions that are used in that report only. 

Defining dataset metrics and dimensions would make them available to end users of that dataset. If you have not designed these fields to be reusable, you would not want them to be used incorrectly by accident.

## How to create define Ad-hoc Fields?

There are two places where you can create Ad-hoc Fields:
- When you are creating or editing a report within a Canvas Dashboard.
- When you are exploring a dataset in Production.

<img alt="aql-create-ad-hoc-fields" title="aql-create-ad-hoc-fields" src="https://cdn.holistics.io/product/aql-create-ad-hoc-fields-20240912-272.png" width="2230" height="1820" />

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

**If I define Ad-hoc Fields in a report, and then duplicate that report, will my Ad-hoc fields be duplicated as well?**

Yes, your Ad-hoc Fields will be duplicated along with your report. However, the Ad-hoc Fields in the duplicated report are not **synchronized** with the original report. If you edit Ad-hoc Fields in the duplicated report, it doesn't affect Ad-hoc fields in the original one.

**Can I connvert Ad-hoc Fields into Dataset Fields?**

No, this is currently not possible, although we have plans to work on this in the future.




