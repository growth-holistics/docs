---
title: "Data Modeling"
id: data-modeling
---
Data modeling refers to the process of applying business logic to make sense of physical data. This process aims to:

- Consolidate data from multiple data sources
- Transform data, produce business-friendly data units, in other words, easier to query and to interpret
- Give business meaning to raw data generated from your system with metadata
- Promote data self-service and collaboration
[block:api-header]
{
  "title": "Holistics's Data Modeling Layer"
}
[/block]
Holistics's propriety Data Modeling layer is an extension of this concept. It is **a part of the semantic layer** that sits on top of your physical database/data warehouse. It acts as the single source of truth containing all data definitions, including metrics, dimensions, metadata... of your organization.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/5391dc8-Grab_On-Premise_3.0-layers.png",
        "Grab On-Premise 3.0-layers.png",
        960,
        540,
        "#e6ede4"
      ]
    }
  ]
}
[/block]
Holistics's Data Modeling can seamlessly connect to your data warehouse, map your data with your business logic, expose enriched datasets to relevant end-users for self-exploration or push reports directly to various channels:

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/a29dd19-data-workflow.png",
        "data-workflow.png",
        1032,
        535,
        "#e5e7e9"
      ]
    }
  ]
}
[/block]
Some of the benefits that you can reap using the Data Modeling layer:

- It helps Analysts prepare reusable data models and datasets for exploration and access control.
- It makes the works of different Analysts in the team visible, which encourages collaboration and analytics quality assurance.
- It helps Business users perform self-service analytics with minimal help from data team.
- It decouples business logic and physical data, which enables everyone in your organization to understand internal business & data logic just by looking at the modeling layer.

# Key Concepts
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/ef0d7f1-Data_Modeling_Components.png",
        "Data Modeling Components.png",
        1320,
        960,
        "#f1f6ed"
      ]
    }
  ]
}
[/block]
- [Data Model](data-model.md) is the core component of Holistics's approach. It is the "building block" for your Reports, Dashboards or [Dataset](dataset.md).
- Data Models contain [Fields & Measures](fields-measures.md).
- Data Models are linked together by [Relationships](relationships.md). Models that have relationships with one another can form a Dataset.
- Data Models also contains other Metadata like:
    - Model & Field descriptions, to give more context to your data
    - Data unit test for the models, or model fields
    - Dependency between models (specified by the [Data Modeling Syntax](data-modeling-syntax.md))
[block:api-header]
{
  "title": "The Holistics Workflow"
}
[/block]
How the workflows look like with Holistics:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/de88ca3-Holistics_work_flow.png",
        "Holistics work flow.png",
        1800,
        1597,
        "#f5f7f3"
      ]
    }
  ]
}
[/block]
