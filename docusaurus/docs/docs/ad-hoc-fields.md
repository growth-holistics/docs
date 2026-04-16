---
title: "Ad-hoc Fields"
description: "Define ad-hoc fields when building reports"
---

## Introduction

Ad-hoc Fields give you the flexibility to create custom calculations on the fly without modifying your data models.

When building a report, you might need a formula that isn’t available in your dataset. Instead of waiting for the Data Team to prepare new fields in the datasets, you can create custom metrics and dimensions — called Ad-hoc Fields — directly in your report.

This is especially useful for quick analyses and one-off calculations.

<img src="https://media.holistics.io/e5d5a283-ad-hoc-field-overview.png" width="1377" height="821" alt="Ad-hoc fields overview" />

## Where to create ad-hoc fields
### Ad-hoc dimension
Add an ad-hoc dimension to analyze data by new categories or groupings. You can add it to any model in the dataset tree.

<img src="https://media.holistics.io/c73b5d91-ad-hoc-dim.png" width="1383" height="815" alt="Add ad-hoc dimension" />

### Ad-hoc metric
Add an ad-hoc metric to calculate new aggregations or KPIs. You can add it in several places:
- Using the `Add` button in the dataset tree
- In the visualization settings
- In the table

<img src="https://media.holistics.io/f0a348d0-ad-hoc-metric.png" width="1379" height="822" alt="Add ad-hoc metric" />

## How to create Ad-hoc Fields

Ad-hoc fields can be created using two views: **Calculation Builder** or **Formula**. You can switch between them at any time, depending on your preference. Some advanced logic may only be available in Formula.

<img src="https://media.holistics.io/98c1ef8e-calculation-builder-vs-formula.png" width="1920" height="1080" alt="Calculation builder vs. Formula" />



### Using calculation builder
**Calculation builder** uses a visual, no-code interface to help you build your field easily.

<img src="https://community.holistics.io/uploads/default/original/2X/1/190c6912bcd0b62bbd777347924200f25e8e7a49.jpeg" width="1920" height="1080" alt="Calculation Builder" />


#### Supported calculations

<table>
  <thead>
    <tr>
      <th>Category</th>
      <th>Calculations</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="13">Basic Aggregations</td>
      <td>Count</td>
    </tr>
    <tr><td>Count Distinct</td></tr>
    <tr><td>Average</td></tr>
    <tr><td>Minimum</td></tr>
    <tr><td>Maximum</td></tr>
    <tr><td>Sum</td></tr>
    <tr><td>Median</td></tr>
    <tr><td>Continuous Percentile (upcoming)</td></tr>
    <tr><td>Discrete Percentile (upcoming)</td></tr>
    <tr><td>Sample Standard Deviation</td></tr>
    <tr><td>Population Standard Deviation</td></tr>
    <tr><td>Sample Variance</td></tr>
    <tr><td>Population Variance</td></tr>

    <tr>
      <td rowspan="7">Conditional Aggregations</td>
      <td>Count if</td>
    </tr>
    <tr><td>Count Distinct if</td></tr>
    <tr><td>Average if</td></tr>
    <tr><td>Min if</td></tr>
    <tr><td>Max if</td></tr>
    <tr><td>Sum if</td></tr>
    <tr><td>Case when</td></tr>

    <tr>
      <td rowspan="2">Cumulative Calculations</td>
      <td>Ranking</td>
    </tr>
    <tr><td>Moving Calculations</td></tr>

    <tr>
      <td rowspan="2">Comparative Calculations</td>
      <td>Percent of total</td>
    </tr>
    <tr><td>Period over Period Comparison</td></tr>

    <tr>
      <td rowspan="2">Text Transformation</td>
      <td>Concat</td>
    </tr>
    <tr><td>List</td></tr>

    <tr>
      <td rowspan="2">Date Transformation</td>
      <td>Date difference</td>
    </tr>
    <tr><td>Date add</td></tr>

    <tr>
      <td rowspan="4">Arithmetic</td>
      <td>Add (+)</td>
    </tr>
    <tr><td>Subtract (-)</td></tr>
    <tr><td>Multiply (×)</td></tr>
    <tr><td>Divide (÷)</td></tr>
  </tbody>
</table>

#### Walkthrough
<figure class='video-container'>
    <iframe
        src="https://www.youtube.com/embed/p17IC5Oes5M?si=x10d45qNU8gHzdYA"
        frameborder="0"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen;"
        allowfullscreen
    >
    </iframe>
</figure>


### Using AQL
Write your own formula using [Analytics Query Language (AQL)](/as-code/aql) for greater flexibility and control. 


#### AQL Quick Reference

If you're new to AQL, the AQL Quick Reference helps you write queries faster with instant, in-editor access to functions, operators, and examples. No need to switch between Holistics and documentation.

<img src="https://media.holistics.io/a5cb7363-aql-quick-reference.png" width="1214" height="1080" alt="AQL Quick Reference" />

Besides, there are handy cheatsheets you can read anytime:
- [AQL Cheatsheet - Functions](/as-code/aql/aql-cheatsheet/functions)
- [AQL Cheatsheet - Operators](/as-code/aql/aql-cheatsheet/operators)


#### Walkthrough

<iframe width="850" height="500" src="https://www.youtube.com/embed/aZLzlbCwA-U?si=1y2QQEkrABZ35PjV" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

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




