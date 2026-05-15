> Archived 2026-05-15: original content of `docusaurus/docs/docs/modeling/index.md`
> before it was rewritten as the "AML & Semantic Layer" section overview
> in commit fc541f48. Kept here for reference in case anything is worth
> salvaging into other pages.

---
title: "Data Modeling Layer"
slug: /docs/modeling/
---

## Introduction

At the core of Holistics is a **Data Modeling** layer. This modeling layer is where the data producers translate business logic into data logic, for example, dictating how metrics should be calculated from certain tables, or what tables can be joined together...

Based on these mappings of business and data logic, when a non-technical user accesses certain metrics, Holistics uses them to construct SQL queries against your data warehouse.


![Data Modeling Layer](https://cdn.holistics.io/guidebook/data-modeling-layer.png)

## Overall architecture

Holistics's Data Modeling Layer is the interface between your SQL database and the data exploration/reporting surface.

![Data Workflow](https://cdn.holistics.io/docs/readme/a29dd19-data-workflow.png)


## Start modeling

To get started with modeling in Holistics, please refer to the following documents:
- [Development workspace](/docs/development/aml-studio): Overview of the workspace in which you will model your data
- [Data Models](/docs/data-model): Introducing the concept of Data Model in Holistics
- [Datasets](/docs/datasets): Introducing the concept of Dataset in Holistics
