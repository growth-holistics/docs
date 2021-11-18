---
title: "How Holistics works"
---

This page gives a quick high-level understanding of how Holistics works, what are different components and how they interact with each other.

## Holistics connects directly to SQL database

Holistics **require a SQL database that can run analytics workload**. Holistics build SQL queries and execute them against your SQL database. The resultset is then formatted and visualized to the end users.

Think of Holistics as a thin client on top of your SQL data warehouse. This approach this will allow you to utilize your data warehouse's storage and processing capabilities.

Because of this, Holistics also **does not store or process your raw data**. Your raw data sits securely within your system at all times. You retain full ownership and control over your data. [Learn more](/docs/data-security.md).

## Holistics Modeling Layer

Unlike other common BI tools where it allows you to write and run a SQL query and turn the result into a chart (aka *SQL-to-chart BI* tools), Holistics introduces a **modeling layer**, where metrics and data logics are defined once.

While this approach takes more setup time, the benefits are:
- **Self-service**: Non-technical users can build their own reports without relying on data teams.
- **Central definitions**: All business logic are centralized and organized in one place.


## Holistics Modeling Layer


## Full Setup of Holistics

A full Holistics workflow will contain 5 steps:

1. **Connecting**: You connect Holistics to an existing SQL data warehouse.
2. **Modeling**: Data teams use Holistics Data Modeling to model and transform analytics data. This model layer is reusable across reports & datasets.
3. **Self-service**: Non-technical users can self-service explore data based on predefined datasets prepared by data teams. They can save their explorations into dashboards for future use.
4. **Sharing**: Dashboards can be shared with others, or pushed to other platforms (email, Slack, web hooks, etc).


![Holistics Workflow](https://cdn.holistics.io/docs/Intro/Holistics_mechanism_edited.png)
