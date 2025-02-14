---
title: "Modeling and Semantic Layer"
description: "If you come from Looker background, learn the difference and similarities between Looker and Holistics."
---

:::caution
Whenever Looker is mentioned in this document, we are talking about [Looker Core](https://cloud.google.com/looker/docs/looker-core-overview), which is a BI product [acquired by Google in 2020](https://techcrunch.com/2020/02/13/google-closes-2-6b-looker-acquisition/), and **not about** [Looker Studio](https://lookerstudio.google.com/u/0/) (previously known as Google Data Studio).
:::

## Understand the key conceptual difference

### Models and Datasets vs. Views and Explores

In principle, a single view in Looker corresponds to a model in Holistics, while an explore in Looker aligns with a dataset in Holistics.

However, there are certain nuances that prevent them from being exactly equivalent on a conceptual level, which I will clarify with an example later on.

![Looker View to Holistics Models](https://cdn.holistics.io/product/modeling-looker-view-holistics-model-20250211-611.png)

![Looker Explore to Holistics Dataset](https://cdn.holistics.io/product/modeling-looker-explore-holistics-dataset-20250211-610.png)

### Dynamic Root Models vs. Root Models

Looker's explore feature is a SQL generation interface that creates a series of JOINs based on the fields you select. The first table in the FROM clause of the generated query represents the initial view in Looker’s explore (or in Holistics, we call it root model).

![Looker root model](https://cdn.holistics.io/product/modeling-looker-root-model-20250211-612.png)

This means that, even when you only select fields in `users` view (via Field Picker UI), Looker will always generate the SQL starting from the root model `events` to `users` via your specified joins.

<video src="https://cdn.holistics.io/product/modeling-looker-root-model-20250211-614.mp4" width="100%" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/modeling-looker-root-model-20250211-614.mp4">download it</a>
  and watch it with your favorite video player!
</video>

<br/><br/><br/>
In Holistics, the table in the from clause is dynamic based on which fields are selected in the our Explore UI

<video src="https://cdn.holistics.io/product/modeling-holistics-dynamic-root-model-20250211-615.mp4" width="100%" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/modeling-holistics-dynamic-root-model-20250211-615.mp4">download it</a>
  and watch it with your favorite video player!
</video>

### Relationships over Joins

A key distinction between Looker and Holistics lies in how they handle joins. Holistics uses relationships to automatically generate appropriate joins, whereas Looker requires users to pre-define the joins in advance within their explores.

![Relationships over Joins](https://cdn.holistics.io/product/modeling-relationship-over-join-20250211-613.png)

## Step-by-Step Migration Process

1. Migrate [👉 Looker Views to Holistics Models](/docs/from-others/looker-migration/views-migration)
2. Inside the Views, migrate [👉 Dimensions](/docs/from-others/looker-migration/dimension-migration) and [👉 Measures](/docs/from-others/looker-migration/measure-migration)
3. Migrate [👉 Looker Explores to Holistics Datasets](/docs/from-others/looker-migration/explore-migration)

We're developing a automatic converter to help you quickly migrate your Looker projects to Holistics.
Check it out at [👉 Automatic Converter](/docs/from-others/looker-migration/looker2holistics_script)