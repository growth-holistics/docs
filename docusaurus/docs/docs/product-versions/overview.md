---
title: "Product Versions"
description: "Understand the different active versions currently available in Holistics, and a high-level comparison between them."
slug: "/docs/product-versions/"
---

This document aims to give an overview of all active product versions in Holistics.

**👉 [Check your current version](/docs/product-versions/check-version)**


## Main Versions

There are three main Holistics versions:

- **Version 2.0 (SQL Reporting)**: This version involves building reports directly by writing SQL. This version is no longer being actively developed.
- **Version 3.0 (Modelling-based Reporting)**: The key differences in this version are our modeling-centric layer, self-service analytics, modelling/datasets-based reports. This version is no longer being actively developed.
- **Version 4.0 (3.0 + Analytics-as-code)**: Our latest, actively developing version. Its key concepts include Analytics-as-code (with AMQL development, Holistics's Modeling & Querying languages), Holistics AI, Git Version Control, and dbt Integration.

Both version 2.0 and 3.0 are currently in maintainence mode (no new feature development). If you're on these 2 versions, consider [migrating to the latest version](/as-code/3.0-to-4.0-migration.md).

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
    <td><p><strong>Development Status</strong></p></td>
    <td></td>
    <td>🟠 <strong>Maintain</strong></td>
    <td>🟠 <strong>Maintain</strong></td>
    <td>✅ <strong>Active</strong></td>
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
    <td>✅</td>
    <td>✅ (from CSV, Google Sheets)</td>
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
    <td>Build reports by drag-and-drop & natural language querying (AI)</td>
  </tr>
  <tr>
    <td><p><strong>Holistics AI</strong></p></td>
    <td>AI capabilities that support analytics workflows, including natural language querying for report creation.</td>
    <td>❌</td>
    <td>❌</td>
    <td>✅</td>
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
    <td>Utilizes Git for code management, allowing users to track changes, create branches, and review code for quality and collaboration.</td>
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
    <td><p><strong>User Roles</strong></p></td>
    <td><p><a href="https://docs.holistics.io/docs/admin/user-roles">Learn more about User Roles in Holistics</a></p></td>
    <td>Admin, Analyst, Viewer</td>
    <td>Added: Explorer</td>
    <td>
      Added: Explorer
    </td>
  </tr>
</table>

## Transitional Versions (Holistics 2.5 and 2.7)

In the past, Holistics developed the two transitional versions to provide a stable release for 2.0 customers who were not yet ready to migrate to version 3.0.

- **Version 2.5**: A combination of 2.0 and 3.0 where you can both keep the old way to create reports from SQL and experience our Data Modeling Layer.
- **Version 2.7:** A more stable and upgraded version than Holistics 2.5, where 2.0 and 3.0 features are used and managed separately. Hence, it provides 2.0 customers a clearer migration path to 3.0 version.

Both of our transitional versions are **no longer active** and **not stable long-term**. If you're on one of these plans, to request an upgrade to **Holistics 3.0**, please [fill in this form](https://form.jotform.com/210551703814448).
