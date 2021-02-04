---
title: "Product Versions"
---
This document aims to give an overview of all active product versions in Holistics. 

Our latest version is Holistics 3.0 which evolves around the Data Modeling Layer, emphasizing on maintainability, reusability, and scalability of an analytics tool. It not only gives data teams more control on their analytics stack but also enables self-service exploration for non-technical teams. 

## Why did Holistics decide to make a move to version 3.0?  
Since we realized that creating reports directly from SQL can cause report sprawl scenario. Although they are seemingly quick and easy to generate, SQL-based reports are non-reusable and hard to manage, especially when your team has to deal with a huge amount of data. That's why we came up with version 3.0.

As we mentioned above, the core value of our latest version is [Data Modeling Layer](https://docs.holistics.io/docs/data-modeling): 
- If you are a Data Analyst, our semantic layer can help you match your organization’s physical data with business logic, build reusable Data Models for future complex analyses and reports, or share them with the business teams to explore. 
- If you are a non-technical person with keen eyes for numbers, you might want to explore data yourself without relying too much on data analysts, but are still intimidated by SQL. In that case, our [Datasets](https://docs.holistics.io/docs/datasets) and [Explore Data feature](https://docs.holistics.io/docs/explore-data) will be most useful for you.

## How many versions are there in Holistics?  
In brief, there are four different versions with different :
- **Version 2.0:** This version requires you strong technical knowledge since all reports are built directly from scratch by using SQL.
- **Version 2.5:** A combination of 2.0 and 3.0 where you can both keep the old way to create reports from SQL and experience our Data Modeling Layer.
- **Version 2.7:** A more stable and upgraded version than Holistics 2.5, where 2.0 and 3.0 features are used and managed separately. Hence, it provides 2.0 customers a clearer migration path to 3.0 version.
- **Version 3.0**

To differentiate these four versions in details, please take a glance at the following table:
<table>
  <thead>
    <th>Item</th>
<th>Description</th>
<th>Version 2.0</th>
<th>Version 2.5</th>
<th>Version 2.7</th>
<th>Version 3.0</th>
  </thead>
  <tbody>
    <tr><td><p><strong>Data Modeling Layer</strong></p>
</td>
<td><p>A real-time <a href="https://docs.holistics.io/docs/data-modeling">semantic layer</a> above the database that centralizes all data components and logics of an organization</p>
</td>
<td><p>Not supported</p>
</td>
<td><p>Supported</p>
</td>
<td><p>Supported</p>
</td>
<td><p>Supported</p>
</td></tr>
<tr><td><p><strong>Data Import / Transform</strong></p>
</td>
<td>
</td>
<td><p>Managed via <a href="https://docs.holistics.io/v2.0/docs/data-manager">Data Manager</a></p>
</td>
<td><p>Managed via Data Manager and Data Modeling</p>
</td>
<td><ul>
  <li>Managed via Data Manager and Data Modeling</li>
  <li>Able to convert a import/transform to a data model</li>
</ul>
</td>
<td><p>Managed via <a href="https://docs.holistics.io/docs/data-model">Data Modeling</a></p>
</td></tr>
<tr><td><p><strong>Data Exploration</strong></p>
</td>
<td>
</td>
<td><p>Not supported</p>
</td>
<td><p>Supported</p>
</td>
<td><p>Supported</p>
</td>
<td><p>Supported</p>
</td></tr>
<tr><td><p><strong>Metric Sheet</strong></p>
</td>
<td><p>• <strong><a href="https://docs.holistics.io/v2.0/docs/holistics-metric-sheets">Metric Sheet 2.0</a></strong></p>

<p>• <strong>Metric Sheet 3.0 (coming soon)</strong>: Supports filtering, email schedule,…</p>
</td>
<td><ul>
  <li>Metric Sheet 2.0</li>
</ul>
</td>
<td><ul>
  <li>Metric Sheet 2.0</li>
</ul>
</td>
<td><ul>
  <li>Metric Sheet 2.0</li>
  <li>Metric Sheet 3.0</li>
</ul>
</td>
<td><ul>
  <li>Metric Sheet 3.0</li>
</ul>
</td></tr>
<tr><td><p><strong>Report</strong></p>
</td>
<td><p>• <strong><a href="https://docs.holistics.io/v2.0/docs/reports">SQL Report (Report 2.0)</a></strong>: Reports created from pure SQL
• <strong><a href="https://docs.holistics.io/docs/reporting">Dataset Report (Report 3.0)</a></strong>: Created by exploring dataset, easily performed by non-tech users.</p>
</td>
<td><p>SQL Report</p>
</td>
<td><ul>
  <li>SQL Report</li>
  <li>Dataset Report</li>
</ul>
</td>
<td><ul>
  <li>SQL Report</li>
  <li>Dataset Report</li>
</ul>
</td>
<td><p>Dataset Report</p>
</td></tr>
<tr><td><p><strong>Dashboard</strong></p>
</td>
<td><p>• <strong>Dashboard 2.0</strong>: Compatible with SQL Reports. 
• <strong>Dashboard 3.0</strong>: Compatible with Dataset Reports.</p>
</td>
<td><p>Dashboard 2.0</p>
</td>
<td><p>Dashboard 2.0</p>

<p><strong>Note:</strong> If a dashboard 2.0 stores a report 3.0, this report cannot be applied filter due to the version conflict</p>
</td>
<td><ul>
  <li>Dashboard 2.0</li>
  <li>Dashboard 3.0</li>
</ul>
</td>
<td><p>Dashboard 3.0</p>
</td></tr>
<tr><td><p><strong>Filter</strong></p>
</td>
<td><p>• <strong><a href="https://docs.holistics.io/v2.0/docs/filters">Filter 2.0</a></strong>: Created from SQL, used in dashboard 2.0
• <strong><a href="https://docs.holistics.io/docs/filters">Filter 3.0</a></strong>: Created from datasets, used in dashboard 3.0</p>
</td>
<td><p>Filter 2.0</p>
</td>
<td><p>Filter 2.0</p>
</td>
<td><ul>
  <li>Filter 2.0</li>
  <li>Filter 3.0</li>
</ul>
</td>
<td><p>Filter 3.0</p>
</td></tr>
<tr><td><p><strong>Standalone Report</strong></p>
</td>
<td><p>Users can save tables/charts as independent reports</p>
</td>
<td><p>Supported</p>
</td>
<td><p>Supported</p>
</td>
<td><ul>
  <li>Only supported for SQL Reports</li>
  <li>Dataset Reports have to be stored in a dashboard</li>
</ul>
</td>
<td><p>All reports have to be stored in a dashboard</p>
</td></tr>
<tr><td><p><strong>User Role</strong></p>
</td>
<td><p><a href="https://docs.holistics.io/docs/manage-users#user-roles">Learn more about User Roles in Holistics</a></p>
</td>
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
</td></tr>
  </tbody>
</table>

## How do I check my product version? 
If you signed up after 18 February 2020, you mostly are on our latest version 3.0. However, to check it again, please click on **Help button** at the top right corner and you'll find your product version at the last row. 

![](https://cdn.holistics.io/docs/readme/d8fd890-Screen_Shot_2020-09-16_at_11.21.25_AM.png)

## My company is using Holistics version 2.0 / 2.5 , how can we upgrade to Holistics 3.0?
Existing Holistics customers on version 2.0 and 2.5 can upgrade to a special version, Holistics 2.7.  Holistics 2.7 is a hybrid version that allows users to get the full functionality of both Holistics 3.0 and Holistics 2.0/2.5.

We prepared an <a href = "https://docs.holistics.io/faqs/holistics-2.7"> FAQ on Holistics 2.7 </a> to answer some of those questions. If you have more questions, feel free to reach out to our team for more information!

## Features not yet supported in 3.0

Not all features in 2.0 are available in 3.0 yet. These are features **not yet** present in Holistics 3.0:

- **Reporting:** No more Query Templates (replaced with Data Modeling), KPI Comparison Time Period
- **Data Imports:** Google Drive import
- **Data Delivery:** Data Alerts
- **Filters:** Parent-child Filters, List filter (type), no more filter templates (replaced by filters 3.0)
- **Data Sources**: Oracle, Druid
- **Data Imports Limitations:** Post Import Query and Apply Conditions, New Column Source Expression
- **Data Transform Limitations:** New Adhoc Column; Post Transform Query, Suffix Options for Create Table
