---
title: "Add Filters to the Dashboard"
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Holistics Dashboard concept](../docs/dashboard-intro)
- [Dashboard component: Filters](docs/filters/what-is-filter)
:::

A static dashboard may be good for a quick overview of the matter, but **it is not useful enough if your viewers cannot interact with it to explore the data themselves**. Let's add some [filters](docs/filters/what-is-filter) to help them do that!

<!-- comment this out as I'm not sure what this pic do -->
<!-- ![](https://cdn.holistics.io/docs/v3/tutorials/add-filters-00.png) -->

In Holistics, there are two filter categories: **[Field Filters](../docs/filters/field-filters.md)**, and **Manual Filters** **([Text](../docs/filters/text-filters.md), [Number](../docs/filters/number-filters.md), [Date](../docs/filters/date-filters), [True/False](../docs/filters/truefalse-filters.md)).** 

- **[Field Filter](../docs/filters/field-filters.md)** works in a streamlined way: it gets filter values from a field in a Dataset, on the data type of that field, and automatically map to widgets using that Dataset. 

- On the other hand, with **Manual Filter**, we specify the filter data type manually, and have to manually map it to the desired widgets. 

:::info Field Filters or Manual Filters?
Field Filter works best when your dashboard has multiple widgets created from the same Dataset, while Manual Filter suits the situation when you have widgets coming from different Datasets.
:::

<!-- To learn more about Holistics Filters, head over to [What is a Filter?](docs/filters/what-is-filter) -->


<!-- comment this out as I'm not sure what this pic do -->
<!-- ![](https://cdn.holistics.io/docs/v3/tutorials/add-filters-01.png) -->

Without further ado, let's try adding a `Release Date filter` to our dashboard! 

1. From the dashboard page click **Add → Add Filter**. 

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-filters-02.png)

    The **Add Filter** modal will appear with **Field Filter Type** pre-selected.

2. Cllick on the **Field** area, and select **Movies Analysis** Dataset to use fields in this dataset as a filter.

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-filters-03.png)

3. The field **Release Date** is in the **Metadata** model, so we will select that. 

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-filters-04.png)

4. Click **OK**, and you will see the filter being mapped to all the widgets in the dashboard since they are all created from the **Movies Analysis** dataset.

    Enter the Filter Label, and select *"Last 20 Years"* as the default filter condition.

    ![](https://cdn.holistics.io/docs/v3/tutorials/add-filters-05.png)

5. Click **Submit** to finish. Since we have a default filter condition, the dashboard will be refreshed to show the filtered result.
    <!-- TODO: add annotation to pic -->
    ![](https://cdn.holistics.io/docs/v3/tutorials/add-filters-06.png)