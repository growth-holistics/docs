---
title: "FAQs"
description: "Aggregate Awareness - Frequently Asked Questions"
pagination_label: "Aggregate Awareness - FAQs"
slug: /docs/aggregate-awareness/faqs
image: "https://cdn.holistics.io/product/performance-aggregate-awareness-thumbnail-20240823-200.png"
---
<head>
  <title>FAQs - Aggregate Awareness</title>
</head>

### Why is pre-aggregate defined inside a dataset? Can I just define it in the model?

PreAggregate is defined in the dataset because it can reference fields from multiple different models.  
Thus, it needs to be defined in a dataset where it can use the dataset's relationships to join those models.

### I expected the query to use the pre-aggregated table, but it ended up using the original one.

There are many reasons for this issue. Here are the most common reasons:

- The tables in the query are finer-grained in granularity than the pre-aggregated tables that you defined in the dataset.
  - For example, you query Count total transactions by hour, but you just have pre-aggregated tables at day and week levels, which have higher granularity than hour. So the raw table will be used instead of the pre-aggregated table.
- You defined the pre-aggregated tables at the right level of granularity already, but you did not trigger the persistence. That is why your pre-aggregated tables are not there when you need them.

In any case, please check out the **Executed Query** which includes the exact reason and other debugging details.

### I expected the query to use pre-aggregate at this level of granularity because it is more optimal, but it turned out to use another one.

In the current version, if there are multiple pre-aggregates eligible for a query, the (eligible) pre-aggregate that is defined first in the dataset will be chosen to substitute into the query.

We recommend that you put the coarser-grained pre-aggregates before the finer-grained pre-aggregates in the dataset configuration. (e.g. “month” first, then “week”, then “day”)

### How can I use my existing AQL measure in PreAggregate measure?

Currently, Holistics does not allow putting an AQL measure directly inside a `PreAggregate.measure` definition. But instead, you can pre-aggregate by "decomposing" that AQL measure.

For example, the `transactions` model has an AQL measure named `count_transactions`:

```aml
Model transactions {
  measure count_transactions {
    type: 'number'
    definition: @aql count(transactions.id);;
  }
}
```

If we try to use `transactions.count_transactions` in a PreAggregate, we will see an error:

```aml
Dataset ecommerce {
  //... other settings
  models: [transactions]
  pre_aggregates: {
    agg_transactions: PreAggregate {
      // ...other settings
      measure count_transactions {
        for: r(transactions.count_transactions) // ❌ DO NOT use this
        aggregation_type: 'count'
      }
      persistence: FullPersistence {
        schema: 'persisted'
      }
    },
  }
}
```
<img src="https://cdn.holistics.io/performance/aggregate-awareness-faq-aql-compatibility.png" width="1600" height="1221" alt="FAQ - How can I use my existing AQL measure in pre-aggregate measure?" />

```
Invalid PreAggregate: `count_transactions` uses "count" aggregation
but `transactions.count_transactions` is not a dimension.
```

Instead, we can decompose the measure into `count` + `r(transactions.id)`:

```aml
Dataset ecommerce {
  //... other settings
  models: [transactions]
  pre_aggregates: {
    agg_transactions: PreAggregate {
      // ...other settings
      measure count_transactions {
        for: r(transactions.id) // ✅ DO use this
        aggregation_type: 'count'
      }
      persistence: FullPersistence {
        schema: 'persisted'
      }
    },
  }
}
```

Decomposing Measures and putting the base measures inside `PreAggregate` definitions will make your `PreAggregate` more robust.  
For example, a `sum` PreAggregate can be used to answer queries for:
* The Sum itself
* Running Sum
* Sum with Period Comparison
* etc.

#### What if my AQL measure composes of multiple AQL aggregations?
**Answer**: As long as you can decompose your AQL measure into the supported [aggregation types](/docs/aggregate-awareness/metric-awareness#measures-types-in-pre-aggregate), you can pre-aggregate it.

For example, if you have an AQL measure that has the formular `@aql sum(model.a) * sum(model.b)`, you can decompose it and make 2 measures in your Pre-Aggregate:
```aml
measure sum_a {
  for: r(model.a)
  aggregation_type: 'sum'
}
measure sum_b {
  for: r(model.b)
  aggregation_type: 'sum'
}
```

#### What if my measure is a SQL measure?
We would strongly recommend you to convert your SQL measure into an [AQL](/as-code/aql/getting-started) measure (i.e. using `@aql` syntax instead of `@sql` syntax):
```aml
// in Model definition
measure sum_x {
  label: 'Sum of X'
  type: 'number'
  definition: @aql sum(model.x);;
}

// in PreAggregate definition
measure sum_x {
  for: r(model.x)
  aggregation_type: 'sum'
}
```

(This is the recommended setup that we described [earlier](#how-can-i-use-my-existing-aql-measure-in-preaggregate-measure).)

Otherwise, you can still use `aggregation_type: 'custom'`, but **make sure to set explicit `aggregation_type` for your SQL measure**:
```aml
// in Model definition
measure sum_x {
  label: 'Sum of X'
  type: 'number'
  definition: @sql {{ x }};; // Do NOT aggregate within the SQL
  aggregation_type: 'sum' // Set explicit aggregation_type
}

// in PreAggregate definition
measure sum_x {
  for: r(model.x)
  aggregation_type: 'custom'
}
```

If you aggregate within your SQL `definition` instead of setting explicit `aggegation_type`,
**Metric awareness features won't apply and Holistics will always treat your measure as a [non-additive measure](/docs/aggregate-awareness/metric-awareness#non-additive-measures)**:
```aml
// in Model definition
measure sum_x {
  label: 'Sum of X'
  type: 'number'
  definition: @sql SUM({{ x }});;
}

// in PreAggregate definition
// This will work as a non-additive measure
measure sum_x {
  for: r(model.sum_x)
  aggregation_type: 'custom'
}
```

### How could I handle timezone when querying with pre-aggregated tables?
Currently, PreAggregates always use the [organization's timezone](/docs/datetimes/timezones#1-organization-timezone).

Therefore, Aggregate Awareness only works with queries/explorations/dashboards that are also using the organization's timezone.  
If the query/dashboard timezone is different from the organization's timezone, the engine won't be able to apply any PreAggregate.

_In later releases of Aggregate Awareness, we will allow configuring the timezone of PreAggregates._

## Other references

* Tutorial with more examples [Using Aggregate Awareness](/tutorials/using-aggregate-awareness).
* Discuss more on [Community Post](https://community.holistics.io/t/upcoming-aggregation-awareness-pre-aggregations/1944).

:::info Closed Beta
Aggregate Awareness is now in closed beta. [Request beta access](https://form.jotform.com/230511857392457/prefill/664c2fcc633961c7bed679d6969e) and try it out.
:::
