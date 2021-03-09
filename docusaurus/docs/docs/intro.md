---
title: "Introduction"
slug: /docs/
sidebar_label: 'What is Holistics?'
---

## What is Holistics?

Holistics is a **self-service BI & data modeling platform** that enables non-technical users to get access to analytics without bothering data teams.

Once raw data is stored in a data warehouse, data teams use Holistics to transform, model the data and prepare well-defined datasets and reports for key data consumers.

With Holistics:
- Data Analysts gain full control of their data pipeline & logic via Data Modeling layer.
- Non-technical users can answer their own business questions without relying too much on the analysts.

## What makes Holistics different?

One of the key innovations of Holistics is our **SQL-based data modeling layer**, where it allows data users to use familiar and powerful language (SQL) to define a central definition of metrics.

Most other BI platforms are designed to favor either the business users or the data analysts:
- Favor data analysts: Pure SQL approach with no visual drag-and-drop interface, which makes it difficult for business users to work with.
- Favor business users: Provide visual report builder interface with a custom-built modeling layer (not exposing SQL interface behind), making it less flexible for data teams to manage.

Holistics strikes the balance by making it both intuitive for business users to get data (**self-service**), and powerful/friendly for data analysts to work with (**SQL-based modeling**).

![](https://cdn.holistics.io/docs/v3/intro/sql-based-modeling-compare.png)


## How Holistics Works

![Holistics Workflow](https://res.cloudinary.com/holistics/image/upload/co_rgb:ffffff/v1586755213/Group_1722_exysih.png "Holistics Workflow")


These are the high-level steps in Holistics:

1. **Connect:** You connect Holistics to an existing SQL data warehouse.
2. **Model & Transform**: You use Holistics Data Modeling to model and transform analytics data.
3. **Dataset Building:** You build datasets (a combination of data models) 
4. **Self-service Analytics:** Non-technical users can self-service explore data based on datasets prepared by data teams, or build interactive reporting dashboards.
5. **Sharing:** Dashboards can be shared with others, or pushed to other platforms (email, Slack, webhooks, etc)


<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/KwXBbJ9srwU" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>


## How you interact with Holistics

The way you interact with Holistics depends on your role in the organization:

* If you are data analysts, data engineers, data leaders... you are **"data builders"** who will make full use of Holistics's functions to build data pipeline and prepare clean data sets ready to be consumed by the whole organization.
* If you are product managers, sales, marketing team members... who use data to make decisions daily but are less technically inclined, you are **"data consumers"** and have access to only the self-service exploration and reporting layer of Holistics.

<!-- For more details on what each role is capable of, you can check the following links:

* [**What data builders can do with Holistics**](/docs/for-data-teams.md)
* [**What data consumers can do with Holistics**](/docs/for-business-teams.md)
 -->


<!-- ## How Holistics caters different user roles

Holistics aims to empower both Data Analysts and Business Users, but how you use Holistics depends on your role in the organization. 

If you are a Data Analyst, you may want to make full use of Holistics's [**Data Modeling**](data-modeling.md) layer to match your organization's physical data with business logic, build reusable Data Models that can be reused in future complex analyses and reports, or share them with the business teams to explore. 

You may be a business person with keen eyes for numbers and a curious mind full of questions. You want to explore data yourself without relying too much on analysts, but are still intimidated by SQL. In that case, Holistics's [**Datasets**](datasets.md) and [**Explore Data**](explore-data.md) feature will be most useful for you. These features are also built to gently introduce users to SQL.

Management level folks who require regular, up-to-date numbers to make important decisions can also have data directly delivered to them via Email, Slacks.

Please visit the page about [Manage Users](manage-users.md) to have a formal definition of user roles in Holistics. -->


<!-- It means that Holistics can handle from ETL/ELT, data modeling to data visualization, data exploration and delivery. We aim to bring you from raw data to insights in the shortest amount of time and help you build up data culture by making data knowledge visible across the organization. -->

<!-- Every feature that we build in Holistics revolves around a single philosophy called **DataOps**.

The role of Holistics in an organization is discussed further [in this blog post](https://www.holistics.io/blog/how-holistics-fits-into-a-data-organisation/). -->
