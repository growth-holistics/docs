---
title: "Promote Ad-hoc Fields"
description: "Learn how to promote ad-hoc fields into dataset fields for reusability"
---

## Introduction

When business users or analysts create [ad-hoc fields](/docs/ad-hoc-fields) while exploring data, those calculations often turn out to be valuable beyond a single report. Instead of recreating the same formulas across multiple dashboards, you can **promote** them to become permanent [Dataset Metrics](/docs/metrics-in-datasets) or [Dataset Dimensions](/docs/dimensions-in-datasets).

![](https://media.holistics.io/6quf2u-field-promotion-development.png)

## Use Cases

### Business User and Analyst Collaboration

This workflow enables business users to propose new metrics that analysts can review and promote.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/8aiLn8p-L5o?si=o1TxJoCPWC6tBte7&autoplay=1&loop=1&mute=1&playlist=8aiLn8p-L5o" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

**Scenario:** A sales manager needs a "Revenue per Active Customer" metric that doesn't exist in the dataset.

1. **Business user creates the ad-hoc field**: In Reporting, they [explore a dataset](/docs/data-exploration) or open a dashboard, create an ad-hoc metric with the formula, and save it to a dashboard.

2. **Analyst reviews in Development**: The analyst opens the dashboard in Development, reviews the ad-hoc field's logic, and validates it makes sense for broader use.

3. **Analyst promotes the field**: If approved, the analyst promotes the ad-hoc field to the dataset. The metric is now available for everyone across all dashboards.

This creates a natural "propose → review → approve" workflow. Business users can self-serve without waiting for the data team, while analysts maintain data quality by acting as gatekeepers.

### Analyst Testing Before Committing

This workflow lets analysts experiment with calculations in a real dashboard context before adding them to the data model.

**Scenario:** An analyst is building a new dashboard and needs to test several metric variations.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/cpuAysid-9Q?si=DcPpz5mExLn0kTUX" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

1. **Create a dashboard with a visualization block**: The analyst creates a new dashboard and adds a visualization block to test their ideas.

2. **Iterate with ad-hoc fields**: They create multiple ad-hoc metrics and dimensions, tweaking formulas until the results look correct in context.

3. **Build more visualization blocks**: Once satisfied, they need to add more charts to the dashboard - all using the same metrics.

4. **Promote for reuse**: Instead of recreating the same ad-hoc fields in each visualization block, they promote the proven fields to the dataset and reference them across all blocks.

This approach reduces risk - you see results immediately in your actual report before committing to the data model.

## How to Promote an Ad-hoc Field

Once you have an ad-hoc field in a dashboard that you want to make permanent, you can promote it from the Development workspace.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/cpuAysid-9Q?si=DcPpz5mExLn0kTUX" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

Here's how:

1. Open the dashboard containing the ad-hoc field in **Development mode**.
2. Locate the ad-hoc field in the visualization settings or data panel.
3. Click the `...` menu next to the ad-hoc field.
4. Select **"Promote"** to convert it into a permanent dataset field.

![](https://media.holistics.io/9434a221-promote-ad-hoc.png)

Once promoted, the field becomes part of the dataset and can be used across all reports and dashboards that use that dataset.

## See Also

- [Ad-hoc Fields](/docs/ad-hoc-fields) - How to create ad-hoc metrics and dimensions
- [Dataset Metrics](/docs/metrics-in-datasets) - Understanding dataset-level metrics
- [Dataset Dimensions](/docs/dimensions-in-datasets) - Understanding dataset-level dimensions
