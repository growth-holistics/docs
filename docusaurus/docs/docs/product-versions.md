---
title: "Product Versions"
description: "This documentation helps you stay current with the latest product updates and releases"
---
This document aims to give an overview of all active product versions in Holistics. 

<!-- Our latest version is Holistics 3.0 which evolves around the Data Modeling Layer, emphasizing on maintainability, reusability, and scalability of an analytics tool. It not only gives data teams more control on their analytics stack but also enables self-service exploration for non-technical teams. 

## Why did Holistics decide to make a move to version 3.0?  
Since we realized that creating reports directly from SQL can cause report sprawl scenario. Although they are seemingly quick and easy to generate, SQL-based reports are non-reusable and hard to manage, especially when your team has to deal with a huge amount of data. That's why we came up with version 3.0.

As we mentioned above, the core value of our latest version is [Data Modeling Layer](/docs/modeling): 
- If you are a Data Analyst, our semantic layer can help you match your organization’s physical data with business logic, build reusable Data Models for future complex analyses and reports, or share them with the business teams to explore. 
- If you are a non-technical person with keen eyes for numbers, you might want to explore data yourself without relying too much on data analysts, but are still intimidated by SQL. In that case, our [Datasets](/docs/datasets.md) and [Explore Data feature](/docs/explore-data) will be most useful for you. -->

## How many versions are there in Holistics?  
In brief, there are three main versions.

### Main Versions
- **Version 2.0 (SQL Reporting)**: This version involves building reports directly by writing SQL. This version is no longer being actively developed.
- **Version 3.0 (Modelling-based Reporting)**: The key differences in this version are our modeling-centric layer, self-service analytics, modelling/datasets-based reports.
- **Version 4.0 (3.0 + Analytics-as-code)**: Our latest, actively developing version. Its key concepts include Analytics-as-code (with AMQL development, Holistics’s Modeling & Querying languages), Git Version Control, and dbt Integration.

To differentiate these three main versions in details, please take a glance at the following table:

<table>
  <tr>
    <th>Concept</th>
    <th>Description</th>
    <th>Version 2.0</th>
    <th>Version 3.0</th>
    <th>Version 4.0</th>
  </tr>
  <tr>
    <td><p><strong>Data Modeling Layer</strong></p></td>
    <td>A real-time layer above the database that centralizes all data components and logics of an organization</td>
    <td>❌</td>
    <td>✅</td>
    <td>✅</td>
  </tr>
  <tr>
    <td><p><strong>Data Importing</strong></p></td>
    <td>The process of transferring data from other source into SQL database</td>
    <td>✅</td>
    <td>❌</td>
    <td>❌</td>
  </tr>
  <tr>
    <td><p><strong>Data Transformation</strong></p></td>
    <td>The process of centralizing and optimizing SQL logic by pre-transforming data</td>
    <td>✅</td>
    <td>✅</td>
    <td>✅</td>
  </tr>
  <tr>
    <td><p><strong>Self-service Analytics</strong></p></td>
    <td>The process of analyzing and examining data sets to discover patterns, relationships, and other insights</td>
    <td>❌</td>
    <td>✅</td>
    <td>✅</td>
  </tr>
  <tr>
    <td><p><strong>Reporting</strong></p></td>
    <td>The process of preparing and presenting reports, allowing users to share actionable insights and make informed decisions</td>
    <td>Build reports by writing SQL queries</td>
    <td>Build reports by drag-and-drop</td>
    <td>Build reports by drag-and-drop</td>
  </tr>
  <tr>
    <td><p><strong>Analytics As-Code</strong></p></td>
    <td>The ability to do analytics work using Holistics's code language (AMQL)</td>
    <td>❌</td>
    <td>❌</td>
    <td>✅</td>
  </tr>
  <tr>
    <td><p><strong>Git Version Control</strong></p></td>
    <td>Holistics' code base now runs on Git, enabling users to track changes, create branches, and review code</td>
    <td>❌</td>
    <td>❌</td>
    <td>✅</td>
  </tr>
  <tr>
    <td><p><strong>dbt Integration</strong></p></td>
    <td>Connects dbt transformations with BI tools, improving metadata consistency and reporting accuracy</td>
    <td>❌</td>
    <td>❌</td>
    <td>✅</td>
  </tr>
  <tr>
    <td><p><strong>User Role</strong></p></td>
    <td><p><a href="https://docs.holistics.io/docs/manage-users#user-roles">Learn more about User Roles in Holistics</a></p></td>
<td><ul>
  <li>Admin</li>
  <li>Analyst</li>
  <li>Viewer / Business User</li>
</ul>
</td>
<td><ul>
  <li>Admin</li>
  <li>Analyst</li>
  <li>Explorer (Optional)</li>
  <li>Viewer</li>
</ul>
</td>
<td><ul>
  <li>Admin</li>
  <li>Analyst</li>
  <li>Explorer</li>
  <li>Viewer</li>
</ul>
</td>
<td><ul>
  <li>Admin</li>
  <li>Analyst</li>
  <li>Explorer</li>
  <li>Viewer</li>
</ul>
</td>
  </tr>
</table>

### Transitional Versions (Holistics 2.5 and 2.7)

In the past, Holistics developed the two transitional versions to provide a stable release for 2.0 customers who were not yet ready to migrate to version 3.0.

- **Version 2.5**: A combination of 2.0 and 3.0 where you can both keep the old way to create reports from SQL and experience our Data Modeling Layer.
- **Version 2.7:** A more stable and upgraded version than Holistics 2.5, where 2.0 and 3.0 features are used and managed separately. Hence, it provides 2.0 customers a clearer migration path to 3.0 version.

:::info
Both of our transitional versions are **no longer being actively developed**. To request an upgrade to **Holistics 3.0**, please fill in this [form](https://form.jotform.com/210551703814448).
:::