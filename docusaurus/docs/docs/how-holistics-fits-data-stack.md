
---
title: "How Holistics Fits In Your Data Stack"
---

## What is a Modern Data Stack?

A modern data stack is built on the foundation of four main components:

1. **Extraction & Loading**: this is the part responsible for extracting data from source systems and replicating it to a central repository, usually a data warehouse. This is often abbreviated to EL(T).
2. **Data Warehouse**: this is the central analytics database where all the data now gets stored.
3. **Transformation**: this is where the raw data is turned into clean data and eventually insights.
4. **BI/Visualization**: this is where transformed data is turned into charts and dashboards to enable business decision-making.

![Modern Data Stack](https://cdn.holistics.io/docs/Intro/modern_data_stack.png)


## Implementing a Modern data Stack with Holistics

Holistics provides a centralized modeling layer for storing all your business logic and data transformation, as well as powerful exploration and sharing capabilities.

So, Holistics handles (3) and (4) in the list above. Namely the transformation, modeling and BI layer.

In short, your data stack will contain:

1. **An ETL/EL tool** - Optional, needed when you have data from multiple application sources and need to move into your data warehouse.
2. **A SQL database** - This can be your existing production database (not recommended), or a common data-warehouse (Snowflake, BigQuery, Redshift, etc).
3. **Holistics** - the modeling & BI layer

![How Holistics fits in your Data Stack](https://cdn.holistics.io/docs/Intro/holistics_fit_data_stack.png)