---
title: "Promote Ad-hoc Fields"
description: "Learn how to promote ad-hoc fields into dataset fields for reuse and consistency"
---

## Introduction

In Holistics, not every metric needs to be predefined in the dataset. Users can create [ad-hoc fields](/docs/ad-hoc-fields) on the fly while exploring data, so they can answer questions quickly without waiting for the data team.

When an ad-hoc field proves useful, analysts can turn it into a shared, reusable definition. Instead of recreating the same formula across multiple dashboards, you can **promote** it into a permanent [Dataset Metric](/docs/metrics-in-datasets) or [Dataset Dimension](/docs/dimensions-in-datasets). This helps teams standardize trusted definitions while keeping exploration fast.

![](https://media.holistics.io/2bd14bca-promote-fields-intro.png)

This unlocks two practical workflows:

- **Collaboration without sacrificing governance**: business users propose metrics by creating ad-hoc fields; analysts review and promote the best ones. Teams move faster while keeping shared definitions consistent and trustworthy.
- **Safe iteration for analysts**: test calculations in real dashboards, validate results immediately, and promote only when the definition is ready to standardize.

## Typical Workflow

![](https://media.holistics.io/7a464db4-field-promotion-workflow.png)

Field promotion follows a natural progression from exploration to standardization:

1. **Explore**: Start by [exploring a dataset](/docs/data-exploration) or [building a visualization](/docs/dashboards/visualization-blocks) in a dashboard.
2. **Create**: Add [ad-hoc dimensions or metrics](/docs/ad-hoc-fields) to answer specific questions or test new calculations.
3. **Review**: Analysts review the ad-hoc field’s formula and validate **that** it makes sense for broader use (for example, the right filters, grain, and edge cases).
4. **Promote**: Promote the field into a permanent [Dataset Metric](/docs/metrics-in-datasets) or [Dataset Dimension](/docs/dimensions-in-datasets) so it can be reused consistently.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/8aiLn8p-L5o?si=o1TxJoCPWC6tBte7&autoplay=1&loop=1&mute=1&playlist=8aiLn8p-L5o" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

This workflow lets anyone experiment freely while ensuring only validated, valuable fields become part of the official dataset.

## How to Promote an Ad-hoc Field

Once you have an ad-hoc field you want to make permanent, you can promote it from the Development workspace.

1. Open the dashboard containing the ad-hoc field in **Development mode**.
2. Locate the ad-hoc field in the visualization settings or data panel.
3. Click the `...` menu next to the ad-hoc field.
4. Select **Promote** to convert it into a permanent dataset field.

![](https://media.holistics.io/9434a221-promote-ad-hoc.png)

After promotion, the field becomes part of the dataset and can be used across all reports and dashboards built on that dataset.

## See Also

- [Ad-hoc Fields](/docs/ad-hoc-fields) - How to create ad-hoc metrics and dimensions
- [Dataset Metrics](/docs/metrics-in-datasets) - Understanding dataset-level metrics
- [Dataset Dimensions](/docs/dimensions-in-datasets) - Understanding dataset-level dimensions