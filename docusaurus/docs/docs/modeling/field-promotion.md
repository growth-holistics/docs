---
title: "Promote Ad-hoc Fields"
description: "Learn how to promote ad-hoc fields into dataset fields for reusability"
---

## Introduction

In Holistics, not every metric needs to be pre-defined by analysts in the dataset. Users can create [ad-hoc fields](/docs/ad-hoc-fields) on the fly while exploring data, avoiding the bottleneck of waiting for the data team.

After working with these ad-hoc fields, analysts may identify calculations that are valuable enough to share with everyone. Instead of recreating the same formulas across multiple dashboards, you can **promote** them to become permanent [Dataset Metrics](/docs/metrics-in-datasets) or [Dataset Dimensions](/docs/dimensions-in-datasets).

![](https://media.holistics.io/2bd14bca-promote-fields-intro.png)

This opens up two powerful workflows:

- **Business users and analysts can collaborate**: business users propose new metrics by creating ad-hoc fields, and analysts review and promote the good ones. Everyone moves faster without sacrificing data quality.
- **Analysts can iterate safely**: test calculations in a real dashboard, see results immediately, and only promote fields once they're proven useful.


## Typical Workflow

![](https://media.holistics.io/7a464db4-field-promotion-workflow.png)

Field promotion follows a natural progression from exploration to standardization:

1. **Explore data**: Start by [exploring a dataset](/docs/data-exploration) or [building a visualization](/docs/dashboards/visualization-blocks) in a dashboard.

2. **Create ad-hoc fields**: During exploration, create [ad-hoc dimensions or metrics](/docs/ad-hoc-fields) to answer specific questions or test new calculations.

3. **Review the logic**: Before promoting, analysts review the ad-hoc field's formula and validate it makes sense for broader use.

4. **Promote valuable fields**: Once approved, promote them to become permanent [Dataset Metrics](/docs/metrics-in-datasets) or [Dataset Dimensions](/docs/dimensions-in-datasets).

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/8aiLn8p-L5o?si=o1TxJoCPWC6tBte7&autoplay=1&loop=1&mute=1&playlist=8aiLn8p-L5o" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

This workflow lets anyone experiment freely while ensuring only validated, valuable fields become part of the official dataset.

## How to Promote an Ad-hoc Field

Once you have an ad-hoc field in a dashboard that you want to make permanent, you can promote it from the Development workspace.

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
