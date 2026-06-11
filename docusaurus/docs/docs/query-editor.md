---
title: "Analyze Data with SQL Editor"
description: "Run ad-hoc SQL against your database to explore data, prototype models, or visualize results (non-SELECT statements like INSERT and DROP are also supported)."
sidebar_label: "SQL Editor"

---


:::info
SQL Editor is only available to **analysts** role.
:::

Beside the [Dataset](/docs/datasets), Holistics also has the **SQL Editor** as another way to explore your data. This tool is suitable for running simple SQL queries to do ad-hoc analysis, to understand the shape of your data, or to prototype a data model setup. 

Similar to the Dataset UI, it also has the visualization panel in case you want to visualize your query results:

<VideoPlayer src="https://cdn.holistics.io/docs/v3/sql-editor.mp4" />

The editor can be accessed from the top Navigation Bar:

<img alt="" title="" src="https://cdn.holistics.io/docs/updated-sql-editor1.png" width="2594" height="814" />


### Running non-select SQL queries

By default, Holistics only allows SELECT statements to run against your database. However, you can still run non-SELECT statements (like INSERT, UPDATE, DROP, CREATE, GRANT...) in the SQL Editor by toggling on **Non-select query** option:

<img alt="" title="" src="https://cdn.holistics.io/docs/updated-sql-editor.png" width="1856" height="606" />

If this is not toggled on, the non-SELECT query will be invalidated by Holistics.

This functionality is available to all account types that has access to Query Editor (i.e Admin & Analyst).

:::caution
Non-select statements may affect your database directly and cause irreversible changes. Please take great care when using this functionality.
:::