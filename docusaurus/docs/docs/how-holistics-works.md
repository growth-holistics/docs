---
title: "How Holistics works"
---

This page gives a quick high-level understanding of how Holistics works, what are different components and how they interact with each other.


## How Holistics works

Here's a quick concept on how Holistics works:

1. Holistics connect directly to your SQL database
2. Data Teams build and maintain **data models** and **datasets**. These are reusable data components with predefined definitions of business logic.
3. Non-technical Teams can **build reports off datasets** without the need to write code.
4. Dashboards are **shared** with other users internally and externally.


![Holistics Workflow](https://cdn.holistics.io/docs/v3/intro/holistics-mechanism.png)



## Quickstarts



1. **Connect:** You connect Holistics to an existing SQL data warehouse.
2. **Model & Transform**: You use Holistics Data Modeling to model and transform analytics data.
3. **Dataset Building:** You build datasets (a combination of data models) 
4. **Self-service Analytics:** Non-technical users can self-service explore data based on datasets prepared by data teams, or build interactive reporting dashboards.
5. **Sharing:** Dashboards can be shared with others, or pushed to other platforms (email, Slack, webhooks, etc)

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/KwXBbJ9srwU" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>


## How Holistics Fits In Your Data Stack

A modern data stack will follow these steps:

1. **Data Loading**: Loading data from various sources into a central repository, usually a data-warehouse.
2. **Data Warehouse:** a powerful analytics database that hosts all your data.
3. **Data Modeling & Transformation:** Raw data is being transformed and modelled inside your data-warehouse to be ready for consumptions.
4. **BI/Visualization:** Transformed data is visualized and presented to business decision-makers.

Holistics handles (3) and (4) in the list above. Namely the transformation, modeling and BI layer.

In short, your data stack will contain:

1. **A SQL database** - This can be your existing production database (not recommended), or a common data-warehouse (Snowflake, BigQuery, Redshift, etc).
2. **Holistics** - the modeling & BI layer
3. **An ETL/EL tool** - Optional, needed when you have data from multiple application sources and need to move into your data-warehouse.

![Holistics Workflow](https://res.cloudinary.com/holistics/image/upload/co_rgb:ffffff/v1586755213/Group_1722_exysih.png "Holistics Workflow")
