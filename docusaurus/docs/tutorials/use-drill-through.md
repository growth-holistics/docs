---
title: "Set up Drill-throughs in your report"
slug: use-drill-through
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Holistics Dashboard concept](../docs/dashboard-intro)
- [Dashboard component: Report Widgets](../docs/widget-types#report-widget)
- [Dashboard component: Filters](docs/filters/what-is-filter)
:::

In the previous tutorials, we have created the `Movies Statistics Overview` dashboard which gives an overview of the whole movie industry.

While looking at the big picture, it is natural for dashboard viewers to want to explore more on things that they find interesting. Let's set up a [drill-through](docs/drill-through) so that they can learn about, say  `Warner Bros`, who is the top perfomer in the industry while viewing our report. 

![](https://cdn.holistics.io/docs/v3/tutorials/drill-through-00.png)

Assuming that we already have a **Movie Production Companies Overview** dashboard that provides detailed company-level metrics:

![](https://cdn.holistics.io/docs/v3/tutorials/drill-through-01.png)

With Holistics's **Drill-through** feature, you can seamlessly use a data point in dashboard A to filter and view dashboard B without leaving the dashboard A's view.

Let's go over the steps to do that!

1. In the Company dashboard, create a field filter with the following path: **Movies Analysis → Production Companies → Company name**:

    ![](https://cdn.holistics.io/docs/v3/tutorials/drill-through-02.png)

2. Enable **Drill-through,** then click **Submit** to finish.

    ![](https://cdn.holistics.io/docs/v3/tutorials/drill-through-03.png)

    The filter will have a small arrow icon that indicates this one has Drill-through enabled:

    ![](https://cdn.holistics.io/docs/v3/tutorials/drill-through-04.png)

    Now when viewing any widget that use the same **Movies Analysis → Production Companies → Company name** field, you can drill to this dashboard.

3. To test the setup, go back to the Movies Statistics Overview dashboard. Right click on the cell that contains `Warner Bros.` value, you will see a new option available in the menu. 

    ![](https://cdn.holistics.io/docs/v3/tutorials/drill-through-05.png)

4. Click on the **Movie Production Companies Overview** option. The dashboard will appear in a modal, and you can see the `Warner Bros.` value was used as a filter value:

    ![](https://cdn.holistics.io/docs/v3/tutorials/drill-through-06.png)