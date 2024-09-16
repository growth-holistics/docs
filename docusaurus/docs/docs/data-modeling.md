---
title: "Data Modeling"
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


_This is an old modeling page. Please refer to [the new modeling page](/docs/modeling/)_

Data modeling refers to the process of applying business logic to make sense of physical data. This process aims to:

- Consolidate data from multiple data sources
- Transform data, produce business-friendly data units, in other words, easier to query and to interpret
- Give business meaning to raw data generated from your system with metadata
- Promote data self-service and collaboration

## Holistics's Data Modeling Layer
Holistics's propriety Data Modeling layer is an extension of this concept. It is **a part of the semantic layer** that sits on top of your physical database/data warehouse. It acts as the single source of truth containing all data definitions, including metrics, dimensions, metadata... of your organization.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/5391dc8-Grab_On-Premise_3.0-layers.png" width="960" height="540" />

Holistics's Data Modeling can seamlessly connect to your data warehouse, map your data with your business logic, expose enriched datasets to relevant end-users for self-exploration or push reports directly to various channels:


<img alt="" title="" src="https://cdn.holistics.io/docs/readme/a29dd19-data-workflow.png" width="1032" height="535" />

Some of the benefits that you can reap using the Data Modeling layer:

- It helps Analysts prepare reusable data models and datasets for exploration and access control.
- It makes the works of different Analysts in the team visible, which encourages collaboration and analytics quality assurance.
- It helps Business users perform self-service analytics with minimal help from data team.
- It decouples business logic and physical data, which enables everyone in your organization to understand internal business & data logic just by looking at the modeling layer.

## Key Concepts

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/ef0d7f1-Data_Modeling_Components.png" width="1320" height="960" />

- [Data Model](/docs/data-model) is the core component of Holistics's approach. It is the "building block" for your Reports, Dashboards or [Dataset](/docs/datasets).
- Data Models contain [Fields & Measures](/docs/model-fields).
- Data Models are linked together by [Relationships](/docs/relationships). Models that have relationships with one another can form a Dataset.
- Data Models also contains other Metadata like:
    - Model & Field descriptions, to give more context to your data
    - Data unit test for the models, or model fields
    - Dependency between models (specified by the [Data Modeling Syntax](/docs/modeling/query-syntax))

## The Holistics Workflow
How the workflows look like with Holistics:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/de88ca3-Holistics_work_flow.png" width="1800" height="1597" />

