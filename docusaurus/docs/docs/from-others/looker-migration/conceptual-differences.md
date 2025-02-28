---
title: "Conceptual Differences"
description: "If you come from Looker background, learn the difference and similarities between Looker and Holistics."
---

If you come from Looker background, learn the difference and similarities between Looker and Holistics.

## Views and Explores (Looker) vs. Models and Datasets (Holistics)

A single **Looker view corresponds to a model in Holistics**, while a **Looker explore aligns with a dataset in Holistics**. However, there are certain nuances that prevent them from being exactly equivalent on a conceptual level, which we will clarify with examples later on.

Here's how Looker concepts map to the equivalent Holistics concepts:

| Looker file | Holistics equivalent | Purpose & difference |
|------------------------|-------------------------|------------------|
| [Looker view](https://cloud.google.com/looker/docs/lookml-terms-and-concepts#view) (.view.lkml) | [Holistics model](/docs/data-model) (.model.aml) | Similar purpose, different syntax. Looker views (Holistics models) are your basic building blocks for defining business logic. Both represent a database table or a derived table. |
| [Looker model](https://cloud.google.com/looker/docs/lookml-terms-and-concepts#model) (.model.lkml) | [Holistics dataset](/docs/datasets) (.dataset.aml) | Both represent an abstraction on top of a database to enable self-service exploration. Holistics datasets are more flexible - they don't require a root view and use automatic join paths. |
| [Looker explore](https://cloud.google.com/looker/docs/lookml-terms-and-concepts#explore) (inside model file) | [Holistics dataset](/docs/datasets)     | Looker defines `explore` as a `view` user can query. Unlike Looker, in Holistics, user can query from any model in a dataset. |
| [Looker project](https://cloud.google.com/looker/docs/what-is-lookml#lookml_projects)    | [Holistics module](/as-code/aml/module) | Holistics only contain one "project" but can segregate code through use of `module`.                                          |



**Looker view to Holistics model:**

![Looker View to Holistics Models](https://cdn.holistics.io/product/modeling-looker-view-holistics-model-20250211-611.png)

**Looker explore to Holistics dataset:**

![Looker Explore to Holistics Dataset](https://cdn.holistics.io/product/modeling-looker-explore-holistics-dataset-20250211-610.png)

## Dynamic Root Models vs. Root Models

:::info TLDR
In Looker, your explores always start from a root view, generating JOINs from there. In Holistics, the starting point is dynamic, chosen based on the fields selected.
:::


Looker's explore feature is a SQL generation interface that creates a series of JOINs based on the fields you select. The first table in the FROM clause of the generated query represents the initial view in Looker’s explore (or in Holistics, we call it root model).

![Looker root model](https://cdn.holistics.io/product/modeling-looker-root-model-20250211-612.png)

This means that, even when you only select fields in `users` view (via Field Picker UI), Looker will always generate the SQL starting from the root model `events` to `users` via your specified joins.

<video src="https://cdn.holistics.io/product/modeling-looker-root-model-20250211-614.mp4" width="100%" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/modeling-looker-root-model-20250211-614.mp4">download it</a>
  and watch it with your favorite video player!
</video>

<br/><br/><br/>
In Holistics, the table in the from clause is dynamic based on which fields are selected in the our Explore UI

<video src="https://cdn.holistics.io/product/modeling-holistics-dynamic-root-model-20250211-615.mp4" width="100%" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/product/modeling-holistics-dynamic-root-model-20250211-615.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## Relationships over Joins

:::info TLDR
In Looker, you define explicit JOIN clauses in your explores. In Holistics, you define relationships between models, and Holistics automatically generates optimal join paths
:::

A key distinction between Looker and Holistics lies in how they handle joins. Holistics uses relationships to automatically generate appropriate joins, whereas Looker requires users to pre-define the joins in advance within their explores.

![Relationships over Joins](https://cdn.holistics.io/product/modeling-relationship-over-join-20250211-613.png)


For example, this Looker explore:
```tsx
explore: orders {
  join: users {
    sql_on: ${orders.user_id} = ${users.id} ;;
    relationship: many_to_one
  }
}
```

Becomes this in Holistics:
```tsx
Dataset ecommerce {
  models: [orders, users]
  
  relationships: [
    relationship(orders.user_id > users.id, true)  // The '>' indicates many-to-one
  ]
}
```

## Data Source Connection

In Looker and Holistics, data source connections work differently, affecting how you develop and preview your models.

### Looker's Approach

Looker requires you to define connections at the model file level only. This means all views and explores within a model must use the same database connection.


```tsx title="Looker Model file"
connection: "warehouse"
include: "views/*.view"

explore: orders {
  join: users { ... }
}

explore: products {
  join: categories { ... }
}
```

When developing in Looker, you cannot preview data directly after creating a new dimension or measure in a view. The process requires:

1. First defining the view
2. Including that view in a model file
3. Creating an explore for that view in the model file
4. Navigating to the Explore page to preview your changes

This creates a longer feedback loop during development.

### Holistics' Approach

Holistics offers more flexibility by allowing you to specify data source connections at either the dataset or model level:

```tsx title="Holistics"
Dataset ecommerce {
  data_source_name: 'warehouse'
  models: [orders, products]
}

Model orders {
  data_source_name: 'warehouse'
}

Model products {
  data_source_name: 'warehouse'
}
```

This flexibility enables immediate data previewing in the context of your data model. When you add a new dimension or measure to a model, you can instantly preview its output, creating a faster development cycle.

### Key Differences

| Feature | Looker | Holistics |
|---------|--------|----------|
| **Connection definition** | ❌ In Model file only | ✅ Both dataset and model level |
| **Preview capability** | ❌ Requires explore setup | ✅ Immediate in-context preview |
| **Development workflow** | ❌ Multi-step process | ✅ Direct feedback loop |

This approach in Holistics leads to a more streamlined modeling experience with faster iteration cycles.
