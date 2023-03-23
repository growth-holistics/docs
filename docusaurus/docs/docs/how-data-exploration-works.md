---
title: "How Exploration works"
description: "Holistics offers two ways to explore data: drag-and-drop interface and SQL Editor. Learn more about the behind-the-scenes process"
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation: 
- [Dataset concept in Holistics](datasets)
:::

There are two ways you can explore the data: the first is exploring data from a dataset, and the second is using SQL editor.

The difference between these two methods is that the Dataset Exploration UI provides an interface with drag-and-drop experience to explore data and create charts. With SQL editor, you can write your own queries to create reports.


In Holistics, **exploring data from a [dataset](/docs/datasets.md)** is the starting point toward building a dashboard. Using datasets prepared by data analysts, business users can slice and dice your data with a drag-and-drop interface, as well as combining different data models to answer complex questions.

![](https://cdn.holistics.io/docs/readme/319316e-ExploreEverywhere_Explorer.gif)

<!-- Explore Data give users the flexibility to dig deeper into the data, ask questions and make adjustments to reports without Analysts' support. -->


<!-- For example, you are a country manager of an e-commerce company. Your analyst has made a pivot table showing the total revenue breakdown by countries through time, but you also want to see revenues by cities.

![](https://cdn.holistics.io/docs/readme/fa74200-coutries.png)

That is a minor change, but depending on a company's workflow, it can take 1 - 2 days for the request to be completed by the analyst.

Now, you can just simply explore and make that change.

![](https://cdn.holistics.io/docs/readme/35f14c5-explore_pivot.gif)

You can even perform aggregations and calculations on your numeric fields, without needing to involve your technical team. Just drag and drop your field into the editor, and click on the field to bring up a dropdown list of the available calculations.

![](https://cdn.holistics.io/docs/readme/50ddb70-explore-aggregations.PNG) -->

## Explore data from a dataset

On the surface level, you interact with your data using a familiar drag-and-drop interface. Behind the scene, Holistics uses your interactions and the metadata in the modeling layer to generate queries, and then runs it against your database. When the result set is returned from the database, Holistics combines it with the visualization settings to render the result to your browser. 
![](https://cdn.holistics.io/docs/explore_data/how_exploration_works_edit.jpg)

Please go [here](https://docs.holistics.io/docs/data-exploration-actions) to learn more about what you can do with Holistics Dataset Exploration tool.

<!--![](https://cdn.holistics.io/docs/v3/datasets/how-exploration-works.png) -->

<!-- ![](https://cdn.holistics.io/docs/v3/datasets/exploration-mechanism.png) -->
## Explore using SQL Editor

Beside the [Dataset](https://docs.holistics.io/docs/datasets), Holistics also has the **SQL Editor** as another way to explore your data.

In general, the dataset exploration UI is great for the less technical-inclined members. If you are well-versed in SQL, probably you would love to write your own queries in our [SQL Editor](https://docs.holistics.io/docs/query-editor).
