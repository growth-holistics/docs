---
title: "Interact with the Dashboard"
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Holistics Dashboard concept](../docs/dashboard-intro)
- [Dashboard component: Widgets](../docs/widget-types)
:::

In this tutorial, let's go through a few basic interactions with a dashboard.

## Editing a widget

In this section, we will add more information to the basic **Revenue by Production Company** widget.

1. Click on the **...** symbol on top of a widget → **Edit Report**

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-00.png)

    The widget edit screen will appear.

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-01.png)

2. Drag in the **Imdb ID** field, and change the aggregation to **CountD** to count number of movies produced by a company.

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-02.png)

    Click Get Result if you want to view the changes.

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-03.png)

3. Click **Save** to finish, and you will be navigated back to the dashboard

## Explore a widget

When viewing a dashboard, you can also open an Exploration screen of a widget to freely drag-and-drop without accidentally modifying the underlying widget.

1. Right click on the visualization → Explore

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-04.png)

    Another way is click on the **...** symbol → **Explore Data.**

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-05.png)

    The Exploration modal will appear with the current dashboard filter applied:

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-06.png)

    This widget is displaying a scatter chart of movie budget - revenue grouped by Budget Range. Now we only want to look at aggregation metrics of each budget range.

2. Click on **Data Table** visualization. The **Table Fields** area will revert to the basic field listing format.

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-07.png)

3. Now we change things up a bit
    - Remove **Original Title** field.
    - Drag the **Budget Range** to the top of the list
    - Drag in the Imdb ID field, change aggregation method to **Count Distinct.** Rename the field to Movies Count
    - Change **Budget** and **Revenue**'s aggregations to **Sum**
4. Click **Get Result**. We will see there is a row where Budget Range is null - this is because there are movies with no **Budget** value.

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-08.png)

5. If we want to remove that row, in the **Conditions** section, select **Budget Range** field**, "is not null"** operator → Click **Apply**

    A new condition will be added to the setting.

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-09.png)

6. Click **Get Result,** and you will see the NULL Budget Range row was removed

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-10.png)

7. Remove **Release Date last 20 years** condition since we will not need it. **Get Result**, then click on the **v** icon on top of **Movies Count** → **Sort Descending.** 

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-11.png)

    We will see that in this data set, the largest portion of the movie has a budget between $1 million - $5 million USD.

8. Click **Save As →** Input widget title and select a new dashboard to save this exploration into. In this case, we have created a **Movie Production Companies Overview** dashboard beforehand.

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-12.png)

9. Follow the link provided and you will be navigated to the new Dashboard

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-13.png)

## Business Calculation

*Among the movies with known budgets, how many movies are profitable?* We will answer this using a **Business Calculation.**

**Business Calculation** feature allows end-users add calculations to the report using a simple set of syntax. In this section, we will create a **Profitable Movies Count** calculation that only count the movies with revenue greater than budget.

1. Click **...** on top of the **Movie Metrics by Budget Range** widget → **Edit Report** to enter the report edit mode.

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-14.png)

2. In the Table Fields area, click **Add field...** → **Add Business Calculation.**

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-15.png)

    The **Create Business Calculation** modal will appear. Enter **Field Label**, **Description** (if necessary), and the **Formula:**

    ```sql
    count(
      case(
        when: movies_metadata.revenue > movies_metadata.budget
        , then: movies_metadata.id
        , else: null
      )
    )
    ```

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-16.png)

3. Click **Create** to finish. **Get Result** to view the result of the new calculation

    ![](https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-17.png)

4. Click **Save** to finish, and you will be brought back to the dashboard view.