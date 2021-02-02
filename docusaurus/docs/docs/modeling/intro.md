---
title: "Data Modeling Layer"
---

## Introduction

At the heart of Holistics is a Data Modeling Layer. The modeling layer contains metadata about business logic and workflow.

![](https://cdn.holistics.io/guidebook/data-modeling-layer.png)

_TODO: Redraw the above_

At the modeling layer, you can:
* Define dimensions, measures and data relationships
* Add description/context to data fields
* Build aggregates to pre-define / transform existing data

Based on these definitions, Holistics use them to construct SQL queries against your data warehouse.

## Key Concepts

_TODO: Redraw the above_

At the foremost levels, there are only 2 key concepts we need to understand: data model and dataset.

### Data Model

A **data model** contains information about business logic for a specific table, including dimensions, measures, descriptions and relationships to other models.

Think of data model as a logical/abstraction representation on top of your physical table in SQL database. Although as we will see next, it is not mandatory to have a corresponding SQL table for every data model.


### Dataset

A **dataset** contains metadata about which tables to use and how they're joined together. Think of this as a selected collection of models.

Dataset is used for 2 purposes:
* Build charts and dashboards: All charts in Holistics have to be created from some dataset.
* Perform data exploration: Dataset can be shared to Explorers (non-technical users) to do self-service exploration of the data.

