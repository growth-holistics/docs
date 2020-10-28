---
title: How To Use Drill-through
description: Drill-through to data fields and dimensions, to focus on specific data views your team needs.
---
\-/-/-\
*If you have any questions or feedback regarding drill-through, let us know by [filling in this form](https://form.jotform.com/201550651125444)! We'll get back to you asap.* \
-/-/-

With data drill-through, you can explore additional data related to one or more data in the original report. For example, you are presented with a table of sales revenue of each category by country.
<iframe style="width: 700px; height: 400px;" src="https://www.youtube.com/embed/rcvuQ1Kv1Fs" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

Let's say you want to see related information about T-shirts' revenue like **Revenue by year** or **Revenue by city** in the United States. With drill-through, we can easily navigate to such data with a click.

## How to set up Drill-through

Before you set up drill-through, you should determine the [source dashboard](https://docs.holistics.io/docs/drill-through#holisticss-drill-through) that you want to drill from, and the target dashboard that you want to drill through to.

![category sales revenue by country](https://res.cloudinary.com/holistics/image/upload/v1589786664/Tuan/Category_sales_pzvebc.png)

In our example, we have a `Category Analysis` dashboard that contains the total sales revenue by year and by city. This is our target dashboard.

On the other hand, our source dashboard is `Category revenue by country`

### Set up drill-through at the target dashboard

&#8291;1. On the target dashboard `Category Analysis`, select **Add Filters,** and create a filter with the field **Category Name.** In **Update Reports,** select the widgets that you want to apply the filter to.

Since we want to apply category T-shirts to both widgets, we will select both of them.

![Setting up filter](https://res.cloudinary.com/holistics/image/upload/v1590378521/drill_hgmlnq.png)

We are doing this so that when we click on the revenue field of Category **T-shirts** in `Category revenue by country`, we will be able to navigate to `Category Analysis` with filter **Category Name = T-shirts**

![select widgets to apply filter](https://res.cloudinary.com/holistics/image/upload/v1589787699/Tuan/update_reports_l7wfuf.png)

&#8291;2. In **Enable drill-through**, toggle on. After you complete this step, you can start drilling through from any widget (in any dashboard) that contain the field **Category.**

![enable drill-through toggle](https://res.cloudinary.com/holistics/image/upload/v1590376543/drill-through_t6qdvf.png)

> *At the moment, Holistics only supports fields that belong to the same dataset and has Field Type equals to **Field.** Therefore, if we change Field Type from **Field** to other types, it will automatically disable drill-through. To resolve this, simply change the Field Type to **Field**, then you can toggle drill-through on.*

![drill-through filter type](https://res.cloudinary.com/holistics/image/upload/v1590655087/warning_vmd5oc.gif)

&#8291;3. Repeat this in other target dashboards.

Suppose that when you are looking at sales revenue by city, you notice one that is under-performing. You might want to explore the `Customer Demographics` of that city to find customer's contacts, so that you can launch a segmented marketing campaign to boost sales.

Now, the dashboard `Category Analysis` becomes a source dashboard and the dashboard `Customer Demographic` becomes a target dashboard.

We will repeat all the above steps at the target dashboard. Since you want to see the Customer Demographics of people who bought T-shirts and are in a certain city, you will need to set up two filters at `Customer Demographics` dashboard: **Category Name** and **City Name.**

### Use drill-through from the source dashboard

Now that you have enabled drill-through for filter **Category** at target dashboard, let's try drilling from the source dashboard `Category revenue by country`

&#8291;1. At dashboard `Category revenue by country`, right-click on any field that relates to Category **T-Shirts.** Choose **Drill-through**, then click on **Category Analysis.** A pop-up opens, showing you a dashboard of `Category analysis` with **Category** = **T-Shirts.**

![drill through from source to target dashboard ](https://res.cloudinary.com/holistics/image/upload/v1590655802/category_qso44o.gif)

T-shirts, despite being one of the top performers when it comes to revenue, actually has its sales going down in recent years.

&#8291;2. You see that Medan is performing slightly more poorly than other cities. Right-click on Medan's column to drill through one more time. You will navigate to the `Customer Demographic` dashboard where **Category = T-shirts** and **City = Medan** are applied as filters.

![drill through one more time ](https://res.cloudinary.com/holistics/image/upload/v1590656034/guide_mzyx0s.gif)

&#8291;3. Click the **left arrow button** (**←**) to go back to the previous `Category Analysis` dashboard. If you want to revisit `Customer Demographic` dashboard again, click the **right arrow button (→).** You can easily download or edit the drill-through dashboard by using the corresponding icons on the upper right.

![navigate between drilled dashboards ](https://res.cloudinary.com/holistics/image/upload/v1590656177/guide_-_navigate_gapp6r.gif)

Remember that once you set up drill-through filter at the target dashboard, you can drill from any source dashboard, as long as (for now) the source and the target contains reports that are created from the same dataset.

That's all for data drill-through! If you have any feedback or special use-case that you want us to cover, [let us know!](https://form.jotform.com/201550651125444)
