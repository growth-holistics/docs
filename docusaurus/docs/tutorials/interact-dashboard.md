---
title: "Interact with the Dashboard"
description: "Edit widgets, explore your data ad-hoc without changing the original report, and write Business Calculations to answer questions directly on your dashboard."
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Dashboard](/docs/dashboards)
:::

In this tutorial, let's go through a few basic interactions with a dashboard.

## Editing a widget

In this section, we will add more information to the basic **Revenue by Production Company** widget.

1. Click on the **...** symbol on top of a widget → **Edit Report**

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-00.png" width="646" height="382" />

    The widget edit screen will appear.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-01.png" width="1272" height="591" />

2. Drag in the **Imdb ID** field, and change the aggregation to **CountD** to count number of movies produced by a company.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-02.png" width="811" height="643" />

    Click Get Result if you want to view the changes.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-03.png" width="1269" height="736" />

3. Click **Save** to finish, and you will be navigated back to the dashboard

## Explore a widget

When viewing a dashboard, you can also open an Exploration screen of a widget to freely drag-and-drop without accidentally modifying the underlying widget.

1. Right click on the visualization → Explore

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-04.png" width="615" height="392" />

    Another way is click on the **...** symbol → **Explore Data.**

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-05.png" width="604" height="424" />

    The Exploration modal will appear with the current dashboard filter applied:

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-06.png" width="971" height="934" />

    This widget is displaying a scatter chart of movie budget - revenue grouped by Budget Range. Now we only want to look at aggregation metrics of each budget range.

2. Click on **Data Table** visualization. The **Table Fields** area will revert to the basic field listing format.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-07.png" width="562" height="663" />

3. Now we change things up a bit
    - Remove **Original Title** field.
    - Drag the **Budget Range** to the top of the list
    - Drag in the Imdb ID field, change aggregation method to **Count Distinct.** Rename the field to Movies Count
    - Change **Budget** and **Revenue**'s aggregations to **Sum**
4. Click **Get Result**. We will see there is a row where Budget Range is null - this is because there are movies with no **Budget** value.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-08.png" width="1225" height="634" />

5. If we want to remove that row, in the **Conditions** section, select **Budget Range** field**, "is not null"** operator → Click **Apply**

    A new condition will be added to the setting.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-09.png" width="524" height="674" />

6. Click **Get Result,** and you will see the NULL Budget Range row was removed

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-10.png" width="1231" height="667" />

7. Remove **Release Date last 20 years** condition since we will not need it. **Get Result**, then click on the **v** icon on top of **Movies Count** → **Sort Descending.**

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-11.png" width="1229" height="628" />

    We will see that in this data set, the largest portion of the movie has a budget between $1 million - $5 million USD.

8. Click **Save As →** Input widget title and select a new dashboard to save this exploration into. In this case, we have created a **Movie Production Companies Overview** dashboard beforehand.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-12.png" width="616" height="350" />

9. Follow the link provided and you will be navigated to the new Dashboard

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-13.png" width="1276" height="607" />

## Business Calculation

*Among the movies with known budgets, how many movies are profitable?* We will answer this using a **Business Calculation.**

**Business Calculation** feature allows end-users add calculations to the report using a simple set of syntax. In this section, we will create a **Profitable Movies Count** calculation that only count the movies with revenue greater than budget.

1. Click **...** on top of the **Movie Metrics by Budget Range** widget → **Edit Report** to enter the report edit mode.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-14.png" width="1270" height="713" />

2. In the Table Fields area, click **Add field...** → **Add Business Calculation.**

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-15.png" width="514" height="646" />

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

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-16.png" width="897" height="631" />

3. Click **Create** to finish. **Get Result** to view the result of the new calculation

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/interact-dashboard-17.png" width="1272" height="726" />

4. Click **Save** to finish, and you will be brought back to the dashboard view.