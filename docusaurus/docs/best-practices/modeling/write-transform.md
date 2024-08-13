---
title: "How to use Query Models"
description: General discussion and best practices on when to use Query Model
---

## Introduction

If you have specific business logic that cannot be simply captured using table models, relationships and custom fields, [Query Models](/docs/query-models) are usually the go-to answer. However, since Holistics does not aim to be a full-fledged data transformation tool, Query Models have several limitations and should not be over-used.



## Common use cases for Query Models

- Complicated joins of multiple models
- Certain pre-aggregations are required
- Window functions and regex
- Your base tables are too large it does not make sense to explore directly
- Persist the query results

:::info Note
Holistics's Query Model provides basic transformation and persistence functionality. If your business cases require many advanced transformation & data persistence capabilities, we recommend you use dedicated transformation tools to create efficient derived tables for direct querying.
:::

## Balance between fixed pre-aggregation models and explorable models

Commonly, pre-aggregation models caters to people who need a high-level view, with little need for exploration. Sometimes, pre-aggregation is needed to circumvent a missing feature in Holistics. Pre-aggregation also let analysts have more control over the calculations and can test the results easier, since they already have a fixed set of dimension - metrics combination, and they just need to test results on those sets.

On the other hand, this type of model will be restrictive for users who want to freely explore data and answer their own ad-hoc questions on the fly.

In other words, both types of models have their own places, their usages depends on the audience of your datasets and dashboards. There is no absolute right answer - deciding when and where to use these two models is a balancing act.

<!-- However, we can offer few directions to help you decide when to use which:

- For simple aggregations, you can use our **aggregation in our dataset exploration** interface.
    
    <img alt="" title="" src="https://cdn.holistics.io/docs/best-practices/modeling/aggre_ui.png" width="2000" height="1050" />
    
- Avoid creating overspecialized pre-aggregations for a single/few reports You should try to make the model more flexible by pushing filtering and grouping (WHERE and GROUP BY) to the reporting layer rather than defining it in the query model. -->
    
<!-- For example you want to build a funnel chart for 2020 and for 3 product types.

- With SQL-to-chart mindset, the analyst created an aggregated model with WHERE year = 2020 and WHERE product_type = a,b,c, also groups by product_type. Then in 2021, he will have to go and change the where + group conditions in the model and add/remove new product types every time the business user has a new product to consider or deprecate.
- In another way, you don’t need to create an aggregated model as above. Instead of that, just use the base model and push conditions/filters to insert and change the WHERE and GROUP BY conditions for them. -->

## Set up materialized views to automatically persist the results of complex query models

Complex query models can result in long query times. 

You may consider using [Model Persistence](/docs/query-models#model-persistence) to create a physical table in your data warehouse on a schedule.

So queries using the model will only need to query this single pre-transformed table instead of all the referred tables and then transform the data. This might help in some cases to speed up query time.