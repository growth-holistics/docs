---
title: "Add Filters to Dashboard"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Holistics Dashboard concept](../docs/dashboard-intro)
- [Dashboard component: Filters](docs/filters/index.md)
:::

A static dashboard may be good for a quick overview of the matter, but **it is not useful enough if your viewers cannot interact with it to explore the data themselves**. Let's add some [filters](docs/filters/index) to help them do that!

<!-- comment this out as I'm not sure what this pic do -->
<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-00.png" width="1268" height="800" /> -->

In Holistics, there are two filter categories: **[Field Filters](../docs/filters/field-filters.md)**, and **Manual Filters** **([Text](../docs/filters/text-filters.md), [Number](../docs/filters/number-filters.md), [Date](../docs/filters/date-filters), [True/False](../docs/filters/truefalse-filters.md)).**

- **[Field Filter](../docs/filters/field-filters.md)** works in a streamlined way: it gets filter values from a field in a Dataset, on the data type of that field, and automatically map to widgets using that Dataset.

- On the other hand, with **Manual Filter**, we specify the filter data type manually, and have to manually map it to the desired widgets.

:::info Field Filters or Manual Filters?
Field Filter works best when your dashboard has multiple widgets created from the same Dataset, while Manual Filter suits the situation when you have widgets coming from different Datasets.
:::

<!-- To learn more about Holistics Filters, head over to [What is a Filter?](docs/filters/index) -->


<!-- comment this out as I'm not sure what this pic do -->
<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-01.png" width="597" height="752" /> -->

Without further ado, let's try adding a `Release Date filter` to our dashboard!

1. From the dashboard page click **Add → Add Filter**.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-02.png" width="745" height="476" />

    The **Add Filter** modal will appear with **Field Filter Type** pre-selected.

2. Cllick on the **Field** area, and select **Movies Analysis** Dataset to use fields in this dataset as a filter.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-03.png" width="721" height="753" />

3. The field **Release Date** is in the **Metadata** model, so we will select that.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-04.png" width="597" height="754" />

4. Click **OK**, and you will see the filter being mapped to all the widgets in the dashboard since they are all created from the **Movies Analysis** dataset.

    Enter the Filter Label, and select *"Last 20 Years"* as the default filter condition.

    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-05.png" width="595" height="756" />

5. Click **Submit** to finish. Since we have a default filter condition, the dashboard will be refreshed to show the filtered result.
    <!-- TODO: add annotation to pic -->
    <img alt="" title="" src="https://cdn.holistics.io/docs/v3/tutorials/add-filters-06.png" width="1266" height="867" />