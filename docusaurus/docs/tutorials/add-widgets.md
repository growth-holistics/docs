---
title: "Add Report Widget to Dashboard"
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Holistics Dashboard concept](../docs/dashboard-intro)
- [Dashboard component: Widgets](../docs/widget-types)
:::

Our `Movies Statistics Overview` dashboard now has one report widget: `Revenue by Production Company`. Let's try adding another report widget to it. This widget will answer the business question: *"How many movies are released each year?"* with a [Column Chart](docs/charts/column-chart).

In [Create a dashboard](create-a-dashboard.md) tutorial, we have added our widget directly in the dataset exploration workflow. You can also do this from the dashboard page.

<!-- To learn more about dashboard widgets in Holistics, be sure to check out [Dashboard Widget Types](docs/widget-types).  -->

Let's quickly go through the steps!

1. Click **Add → Add New Report**. 

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-widgets-00.png)

2. You will be navigated to the Dataset selection screen. Select the Movie Analysis dataset that we already created.

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-widgets-01.png)

    You should see the familiar dataset exploration UI:

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-widgets-02.png)

3. Select **Column Chart.** 
    - At the **X Axis** field, select **Release Date** and choose Year transformation.
    - At the Y Axis field, select the **All Movies Count** measure that we created previously
    - Click **Get Result** to view the resulted visualization

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-widgets-03.png)

4. Click **Save** to open the Save Report modal.

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-widgets-04.png)

    Enter the title for your report, and click **Confirm** to finish.

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-widgets-05.png)

5. Once saved, you will be redirected to the dashboard. You should see two report widgets on the dashboard now. Try adding more!

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-widgets-06.png)