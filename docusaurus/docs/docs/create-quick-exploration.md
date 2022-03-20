---
title: "Creating an exploration"
---

## Start exploring by dragging fields

You can start exploring and building charts/ reports by adding fields from the Data pane to the **Visualization Settings** panel, and click **Get Result**. As you build a chart, you can add as many fields as necessary, and then move those fields around as you explore your data.

Behind the scene, Holistics will use the metadata from the models and fields to construct a query to be run against your database.

![](https://cdn.holistics.io/docs/v3/datasets/add-fields.gif)

You can also add a new field by clicking on the **+ Add field** area and select the field from the dropdown list. From here you can also add new Business Calculations.

## Limiting data
Sometimes, to speed up the process of exploring data, you only want to see a subset of your complete results from your query. You can do this in Holistics by using our **Row Limit** feature: 

![](https://cdn.holistics.io/docs/row_limit.png)

Without a set row limit, Holistics supports up to 1,000,000 rows for Data Exploration / Report Creation and 100,000 rows for Data Modeling Preview. When you set a row limit, Holistics will only display up to the number of rows you have set, and let you know about your incomplete results. 

:::caution
- The Row Limit is directly applied on your query. 
- Our sort order is important in these situations: Holistics will first applies the limit, and then applies the sort.
::: 

## Troubleshooting

### Fan-out issue

:::info Note

This issue will not occur if you define your model measures using [Holistics AML](/docs/as-code/get-started#table-model)

:::

Please be mindful of possibilities that the `fan-out issue` may occur while you do data exploration. 

When you set relationships between models (many-to-one or one-to-one ), we assume that the fields at the "one" end is already unique.

If the field is not unique, when you drag in fields from those two models, a fan-out will happen. The result set will be a Cartesian product of the two models and may "explode" into millions of rows.

Visit [Cannot combine fields due to fan-out issues?](/faqs/fan-out-issue) to learn more about this error and how to troubleshoot it.

![](https://cdn.holistics.io/docs/explore_data/fan-out.png)


### AVG function results are casted into integer automatically

:::info Note

This section is applicable to **Redshift users** only. If you use other data sources and encounter this issue, please contact us for support. 

:::

**The problem:** When using AVG function in your Data Exploration, you notice that the results are displayed as whole numbers without their decimals. You try [configuring Data Format](format-data) into showing decimals, but to no avail. 

**Troubleshoot:** By default, [the return type for Redshift AVG function is BIGINT for any integer type argument](https://docs.aws.amazon.com/redshift/latest/dg/r_AVG.html#r_AVG-data-types). Therefore, Holistics would be unable to display decimals for those resultss (even if you have selected Decimal Number Format in Format setting).

To resolve this issue, we advise you to [create a custom dimension](model-fields#adding-custom-dimensions-to-data-model) that casts your integer field into decimals, such as:

```markdown
cast( {{ #THIS.my_field }} as double precision )
```

![](https://cdn.holistics.io/docs/redshift.png)

You can then use this dimension to calculate in your Redshift AVG function.
