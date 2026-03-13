---
title: "KPI Metric"
id: metric-kpi
description: "This documentation contains information on what a KPI Metric chart is, when to use KPI Metric chart visualization, and how to create a KPI Metric chart in Holistics"
---

Sometimes, a number is worth a thousand words. KPI Metric visualization is the best choice when you just want a snapshot of your performance, or quickly compare your number with another value.

In Holistics, KPI Metric visualization presents your data as a single number. This is a simple yet effective way to draw attention and invite further data exploration.

<img alt="" title="" src="https://cdn.holistics.io/product/KPI%20metrics.gif" width="640" height="522" />

<!-- ## When to use KPI Metric?
<img alt="reporting-kpi-metric-types" title="reporting-kpi-metric-types" src="https://cdn.holistics.io/product/reporting-kpi-metric-types-20240822-199.png" width="985" height="645" /> -->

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

    <img alt="" title="" src="https://cdn.holistics.io/docs/metric-kpi-step-by-step.png" width="400"/>

:::

4. Click `Get Result`.

   If you have added the `Comparison value` in step 2, hover over the Delta (represented as a small text above the KPI value) to see the raw numerical values and the Delta.

## Display configurations

### General Styling

<img alt="reporting-kpi-metric-styling-options" title="reporting-kpi-metric-styling-options" src="https://cdn.holistics.io/product/reporting-kpi-metric-styling-options-20241220-513.png" width="600" />

In Style tab, you can start with general styling options that allow you to change the core components of KPI Metric:

- **Alignment**: change the alignment of all elements inside the KPI Metric visualization.
- **Label**: change the font size and font color of the KPI label.
- **Metric Value**: change the font size and font color of Metric Value.

### Comparison Type

In Comparison Type, you can specify how you want to display the Comparison Number along with Metric Value. There are four display modes to choose from:

<img alt="reporting-kpi-metric-comparison-type" title="reporting-kpi-metric-comparison-type" src="https://cdn.holistics.io/product/reporting-kpi-metric-comparison-type-20241223-514.png" width="1460" height="870" />

- **None:** Show only the Metric Value
- **Compare by number:** Display the numerical difference between the Metric Value and Comparison Value.
- **Compare by percent:** Show the difference as a percentage.
- **Progress:** Visualize goal completion with a progress bar under the Metric Value.

|                                                                                                                                                                                                                                                                                                                                                             |                                                                                                                                                                                      |
| :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| **“Compare by number”** and “**Compare by percent”** include: <li> Font size configuration </li> <li> **Reverse comparison color:** By default, green indicates an increase (positive) and red indicates a decrease (negative). For metrics where lower numbers are better (like churn rate or cost), you can flip the color scheme using the toggle. </li> |  <img alt="reporting-kpi-metric-compare" title="reporting-kpi-metric-compare" src="https://cdn.holistics.io/product/reporting-kpi-metric-compare-20241223-515.png" width="1800" />   |
| For **“Progress”** display mode, you can change the progress bar color as well as its caption font size.                                                                                                                                                                                                                                                    | <img alt="reporting-kpi-metric-progress" title="reporting-kpi-metric-progress" src="https://cdn.holistics.io/product/reporting-kpi-metric-progress-20241223-516.png" width="1800" /> |
