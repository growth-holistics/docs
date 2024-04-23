---
title: "Data Modeling Layer"
slug: /docs/modeling/
---

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/KTIwG7MYPzM" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>


## Introduction

At the core of Holistics is a **Data Modeling** layer. This modeling layer is where the data producers translate business logic into data logic, for example, dictating how metrics should be calculated from certain tables, or what tables can be joined together...

Based on these mappings of business and data logic, when a non-technical user accesses certain metrics, Holistics uses them to construct SQL queries against your data warehouse.


<img alt="" title="" src="https://cdn.holistics.io/guidebook/data-modeling-layer.png" width="2048" height="1204" />

## Overall Architecture

Holistics's Data Modeling Layer is the interface between your SQL database and the data exploration/reporting surface.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/a29dd19-data-workflow.png" width="1032" height="535" />

Please follow these links to learn more about the core concepts of Holistics:
- [Data Models](/docs/data-model.md)
- [Datasets](/docs/datasets.md)

<!-- ### Data Model

A [**data model**](/docs/data-model.md) is an abstract representation on top of a SQL database table that you may manipulate without directly affecting the underlying data. You can also store additional metadata that enrich the underlying data in the data table.

Data model contains metadata information such as: calculated dimensions, calculated measures, textual descriptions and relationships to other models.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/modeling/data-model.png" width="445" height="559" />

[Learn more](/docs/data-model.md) about data model. -->


<!-- ### Dataset

A **[dataset](/docs/datasets.md)** contains metadata about which data models (tables) to use and how they're joined together (relationships).

Dataset is needed to perform further reporting-related work: **data exploration** and **building visualizations**

* **Data Exploration:** Dataset can be shared to Explorers (non-technical users) to do self-service exploration of the data.
* **Creating Charts:** All Charts in Holistics have to be created from a dataset. This is done either by the Analyst or the Explorer

Conceptually, think of dataset as as a collection of models.

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/v3/modeling/dataset-concept.png" width="452" height="324" /> -->
