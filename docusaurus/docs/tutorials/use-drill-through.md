---
title: "Set up Drill-throughs in your report"
description: "Set up drill-through links between dashboards so viewers can click any data point to open a related dashboard pre-filtered to that value, keeping their context."
slug: use-drill-through
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dashboard](/docs/dashboards)
- [Dashboard component: Filters](/docs/filters)
:::

In the previous tutorials, we have created the `Movies Statistics Overview` dashboard which gives an overview of the whole movie industry.

While looking at the big picture, it is natural for dashboard viewers to want to explore more on things that they find interesting. Let's set up a [drill-through](/docs/interactions/drill-through) so that they can learn about, say  `Warner Bros`, who is the top perfomer in the industry while viewing our report.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/drill-through-00.png" width="1240" height="632" />

Assuming that we already have a **Movie Production Companies Overview** dashboard that provides detailed company-level metrics:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/drill-through-01.png" width="1274" height="952" />

With Holistics's **Drill-through** feature, you can use a data point in dashboard A to filter and view dashboard B without leaving the dashboard A's view.

Let's go over the steps to do that!

1. In the Company dashboard, create a field filter with the following path: **Movies Analysis → Production Companies → Company name**:

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/drill-through-02.png" width="621" height="725" />

2. Enable **Drill-through,** then click **Submit** to finish.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/drill-through-03.png" width="592" height="96" />

    The filter will have a small arrow icon that indicates this one has Drill-through enabled:

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/drill-through-04.png" width="746" height="427" />

    Now when viewing any widget that use the same **Movies Analysis → Production Companies → Company name** field, you can drill to this dashboard.

3. To test the setup, go back to the Movies Statistics Overview dashboard. Right click on the cell that contains `Warner Bros.` value, you will see a new option available in the menu.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/drill-through-05.png" width="1252" height="621" />

4. Click on the **Movie Production Companies Overview** option. The dashboard will appear in a modal, and you can see the `Warner Bros.` value was used as a filter value:

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/drill-through-06.png" width="1913" height="930" />
