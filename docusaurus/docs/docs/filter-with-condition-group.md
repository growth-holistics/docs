---
title: "Filter with Condition Group"
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:

- [Filter / Condition](/docs/charts/pivot-table#filter--condition)
- [How to filter by a measure](/guides/filter-by-measure)
:::

:::info Prerequisites for Condition Group functionality:

- **4.0 version**: If you are in 3.0 version, your team is required to [upgrade to 4.0 version](https://docs.holistics.io/as-code/3.0-to-4.0-migration) to use this feature.
- **AQL-enabled**: Once your version is in 4.0, make sure it has been enabled with our new, innovative Analytics Query Language (AQL). Find more details and request to enroll in our beta AQL [here](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
- **AQL-engine Dataset**: Currently, Condition Group is only available for datasets that use the AQL engine. Check out [how to enable it](https://docs.holistics.io/as-code/amql/enabling-aql) with a simple step.
:::>

## Introduction

[Conditions](/docs/charts/pivot-table#filter--condition) allows you to quickly filter data with simple questions. By default, the relationship between multiple conditions is always set to “AND.”

But when it comes to complex analyses, ever wished you could get more specific with your data filtering? Condition Group lets you:

- Create “OR” conditions between different fields;
- Nest multiple “AND”, “OR” conditions into groups.

## How to Use

**Step 1:** Check for the [prerequisites for Condition Group functionality](/docs/filter-with-condition-group).

**Step 2:** Go to a **Report** exploration or editing mode, then go to **Conditions** section under the Visualization Settings. Click **Add Condition Group** and start exploring!

<video src="https://holistics-cdn.s3.amazonaws.com/docs/best-practices-dataset/condition_group.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="http://cdn.holistics.io/report-annotation.mov">download it</a>
  and watch it with your favorite video player!
</video>


## FAQs

### 1. Is Condition Group also available for Dashboard, and Data Alert?
    - At the moment, Condition Group is only available at Report level. We are analyzing the use cases and an optimal solution for this kind of filtering on Dashboard and Data Alert. You can keep track of our progress on our [Public Product Roadmap](https://www.notion.so/8cdb082325c64dc9bcfc4c7701f9d9bc?pvs=21).
### 2. Why can’t I find the Condition Group feature?
    - If you cannot find the Condition Group or if the feature is disabled, it is likely that your dataset have not met all the [prerequisites](/docs/filter-with-condition-group). Check them out or contact us if you need any further assistance.