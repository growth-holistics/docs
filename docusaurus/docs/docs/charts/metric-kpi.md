---
title: "KPI Metric"
id: metric-kpi
description: "This documentation contains information on what a KPI Metric chart is, when to use KPI Metric chart visualization, and how to create a KPI Metric chart in Holistics"

---
In Holistics, KPI Metric visualization presents your data as a single number. This is a simple yet effective way to draw attention and invite further data exploration.

<img alt="" title="" src="https://cdn.holistics.io/product/KPI%20metrics.gif" width="640" height="522" />

## When to use KPI Metric?

Sometimes, a number is worth a thousand words.
KPI Metric visualization is the best choice when you just want a snapshot of your performance, or quickly compare your number with another value (for example, past performance, goals...)

<img alt="reporting-kpi-metric-types" title="reporting-kpi-metric-types" src="https://cdn.holistics.io/product/reporting-kpi-metric-types-20240822-199.png" width="985" height="645" />

## Create a KPI Metric Visualization

### Step-by-step guide 

<img alt="" title="" src="https://cdn.holistics.io/docs/metric-kpi-step-by-step2.png" width="2606" height="1560" />


Follow these steps to create your KPI Metric chart: 
1. Go to the Visualizations dashboard and select KPI Metric. 
2. In the Value field, either add a pre-defined custom measure to be used as the KPI value. You can even drag a dimension here and the KPI Metric chart will automatically turn it into an aggregated measure. 
   - **Example of custom measure:** You can define a custom measure of Sales in September 2021 from your raw column Sales.
   - **Example of automatically generated aggregate measure:** The dimension Email when input into the Value field has transformed into the aggregate measure Count of Email. 

3. (Optional) Another custom measure/ dimension to compare the KPI value with.


:::info Compare with absolute value or Compare with other period?
- **Compare with absolute value (Default)**: If you input a custom measure/ dimension with this option on, your KPI will be compared against this value. 
- **Compare with other periods:** This option will let you compare your KPI with itself in a previous period. For more information, check out [the Period over Period feature](/docs/period-comparison).
:::

<img alt="" title="" src="https://cdn.holistics.io/docs/metric-kpi-step-by-step.png" width="522" height="508" />

4. Click `Get Result`.
    
    If you have added the `Comparison value` in step 2, hover over the Delta (represented as a small text above the KPI value) to see the raw numerical values and the Delta.


## Styling options

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/d529b0a-styling_metrickpi.png" width="270" height="448" />

In the Styles tab, you can specify how you want to display your number. There are four modes:

- **Single:** Only the Value will be displayed
- **Compare by number:** The difference between Value and Comparison Value will be displayed as a raw number
- **Compare by percent:** The difference will be displayed as a percentage
- **Progress:** A progress bar with goal completion percentage will be displayed under the Value.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/9db9beb-Selection_436.png" width="939" height="569" />

- **Reverse color:** By default, in comparison modes, green means increasing (positive) and red means decreasing (negative). For metrics that hold negative meanings (for example, churn rate, revenue lost...) you can reverse the color:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/6b13685-Selection_518.png" width="967" height="462" />
