---
title: "Add Report Widget to Dashboard"
description: "Add a second report widget to an existing dashboard directly from the dashboard page, using a column chart to visualize data from a dataset you have set up."
---

<!-- Move to docusaurus/docs/docs/dashboards/dashboards.md -->

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dashboard](/docs/dashboards)
:::

Our `Movies Statistics Overview` dashboard now has one report widget: `Revenue by Production Company`. Let's try adding another report widget to it. This widget will answer the business question: *"How many movies are released each year?"* with a [Column Chart](/docs/charts/column-chart).

In [Create a dashboard](create-a-dashboard.md) tutorial, we have added our widget directly in the dataset exploration workflow. You can also do this from the dashboard page.

<!-- To learn more about dashboard widgets in Holistics, be sure to check out [Dashboard Widget Types](docs/widget-types).  -->

Let's quickly go through the steps!

1. Click **Add → Add New Report**.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-widgets-00.png" width="1267" height="584" />

2. You will be navigated to the Dataset selection screen. Select the Movie Analysis dataset that we already created.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-widgets-01.png" width="1051" height="549" />

    You should see the familiar dataset exploration UI:

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-widgets-02.png" width="1275" height="679" />

3. Select **Column Chart.**
    - At the **X Axis** field, select **Release Date** and choose Year transformation.
    - At the Y Axis field, select the **All Movies Count** measure that we created previously
    - Click **Get Result** to view the resulted visualization

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-widgets-03.png" width="1917" height="937" />

4. Click **Save** to open the Save Report modal.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-widgets-04.png" width="488" height="377" />

    Enter the title for your report, and click **Confirm** to finish.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-widgets-05.png" width="347" height="246" />

5. Once saved, you will be redirected to the dashboard. You should see two report widgets on the dashboard now. Try adding more!

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-widgets-06.png" width="1271" height="633" />
