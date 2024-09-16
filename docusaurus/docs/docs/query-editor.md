---
title: "SQL Editor"
description: "Streamline your data analysis workflow with Holistics's SQL Editor. Explore how to write and execute SQL queries within our platform"
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


Beside the [Dataset](/docs/datasets), Holistics also has the **SQL Editor** as another way to explore your data. This tool is great for running SQL queries for adhoc analysis, to understand the shape of your data, or to prototype a data model setup. Similar to the Dataset UI, it also has the visualization panel in case you want to visualize your query results:

<figure class='video-container'>

<video src="https://cdn.holistics.io/docs/v3/sql-editor.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Your browser doesn't support embedded video. 
  <a href="https://cdn.holistics.io/docs/v3/sql-editor.mp4">Download Video File</a>.
</video>

</figure>

## How to access SQL Editor tool

In your home page, simply click on the SQL Editor button in the Top Navigation Bar. 

<img alt="" title="" src="https://cdn.holistics.io/docs/updated-sql-editor1.png" width="2594" height="814" />



## Running non-select SQL queries

By default, Holistics only allows SELECT statements to run against your database. However, you can still run non-SELECT statements (like INSERT, UPDATE, DROP, CREATE, GRANT...) in the SQL Editor by toggling on **Non-select query** option:

<img alt="" title="" src="https://cdn.holistics.io/docs/updated-sql-editor.png" width="1856" height="606" />

If this is not toggled on, the non-SELECT query will be invalidated by Holistics.

This functionality is available to all account types that has access to Query Editor (i.e Admin & Analyst).

:::caution
Non-select statements may affect your database directly and cause irreversible changes. Please take great care when using this functionality.
:::
