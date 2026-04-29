---
title: "Migrating to Holistics 3.0"
slug: /docs/migrate-to-v3/
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


:::info 
To request an upgrade to **Holistics 3.0**, please fill in this [form](https://form.jotform.com/210551703814448).
:::

## Why am I here?

You're here because:

- If you signed up for Holistics before March 2020, your account is likely to be version 2.0 (or 2.5) of Holistics.
- You somehow heard about [Holistics 3.0](https://holistics.io/holistics-3) with all the self-service data reporting and data modeling capabilities. You're intrigued and wanted to try.
- This page explains to you about the difference between 2.0 and 3.0, and lay out details of migration for you.
<!-- - But 2.0 and 3.0 are not compatible, so a Holistics Account Manager put you on a hybrid version where you can maintain both 2.0 reports and create new 3.0 reports. We call this **version 2.7.** -->


## First, what is Holistics 3.0 and how is it better?

Holistics 3.0 is our next version of Holistics with a totally **different report-creation paradigm**.

Holistics 2.0 is designed as a "SQL to charts" BI tool. Where you write a SQL query (with some dynamic filters) and save it as a report.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/migration/2.0-mechanism.png" width="774" height="194" />

While simple, the downside of this approach is:

- **Fixed Reporting:** Non-technical users cannot build their own reports without knowing SQL.
- **SQL definitions sprawl:** As reports increase, reports definitions get duplicated all over the place.

Holistics 3.0 takes a different approach by introducing a data modeling layer:

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/migration/3.0-mechanism.png" width="953" height="164" />


With Holistics 3.0, you will get:

- **Self-service:** Non-technical users can build their own reports without relying on data teams.
- **Central definitions:** All business logic are centralized and organized in one place.

:::info
**3.0/2.7 and 2.0/2.5 are not directly compatible**: Because both took very different approach ("SQL to charts" vs "modeling-based"), it's hard to provide an automated migration/upgrade from 2.0 to 3.0
:::

## Ok I'm interested. How can I upgrade to this new version of Holistics?

In order to upgrade to the new version of Holistics, please fill in this [form](https://form.jotform.com/210551703814448).

After we received your request, we will enable Holistics 2.7 for you within a day.


## What is Holistics 2.7?

Think of it as a Holistics version where both 2.0 and 3.0 functionalities are available to you.

* You can keep your existing 2.0 reports
* You can create new 3.0 reports based on existing 2.0 reports

This approach provides an incremental upgrade path where you can keep your existing business operations (2.0 reports), while experimenting with the new 3.0 report creation paradigm.

[Learn more](/faqs/holistics-2.7)


## Can you tell me more about the impact between Holistics 2.7 and Holistics 3.0? 



Here's a [slide deck on the difference between Holistics 2.7 and Holistics 3.0.](https://docs.google.com/presentation/d/108kvhrTZHerOVj6uwbTWSSeORWjKcrPE1hmCB-ESuMM/edit#slide=id.gbbff7bc6d6_0_45) that we went through during the webinar on Feb 2021.

<figure>
<iframe width="560" height="315" src="https://www.youtube.com/embed/EbCHiY-k1fk" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

## Features not yet supported in 3.0

Not all features in 2.0 are available in 3.0 yet. These are features **not yet** present in Holistics 3.0:

- **Reporting:** No more Query Templates (replaced with Data Modeling)
- **Visualization** Inability to set [background color of widget](https://docs-v2.holistics.io/docs/widgets#widget-background) 
- **Data Imports:** Google Drive import
- **Filters:** List filter (type), no more filter templates (replaced by filters 3.0)
- **Data Sources**: Oracle, Druid
- **Data Imports Limitations:** Post Import Query and Apply Conditions, New Column Source Expression
- **Data Transform Limitations:** New Adhoc Column; Post Transform Query, Suffix Options for Create Table
- **[Cache Settings] Auto Preload:**  [Cache Auto Preload](https://docs-v2.holistics.io/docs/performance/data-caching#auto-preload) for dashboards and widgets.

## How do I check my current Holistics version?
You can click on the 'Help' button within Holistics and view the current version in the dropdown menu.
