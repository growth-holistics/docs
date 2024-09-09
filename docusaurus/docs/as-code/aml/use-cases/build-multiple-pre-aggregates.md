---
title: "Build multiple PreAggregates using AML Extend"
description: "How to use AML Extend to conveniently build multiple PreAggregates with different time granularities"
sidebar_label: "Build multiple PreAggregates"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Introduction

When setting up [Aggregate Awareness](/docs/aggregate-awareness/quick-start), it is a common need to create different PreAggregates for different _time granularities_ so that you can configure more _efficient_ persistence pipelines. For example:
* A PreAggregate with time granularity `month` only needs to be persisted once a month.
* While PreAggregate with time granularity `week` needs to be persisted once a week.

To conveniently generate multiple PreAggregates for different time granularities, you can leverage AML Reusability!  

<figure class='video-container'>
  <iframe
      src="https://www.youtube.com/embed/iyMLCsY2D-c?si=WfI_fQMlYhK1w_qt"
      frameborder="0"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen;"
      allowfullscreen
  >
  </iframe>
</figure>



## Without reusability

Here's how you define it without reusability.

<Tabs defaultValue="codes"
values={[
  {label: "Codes", value: 'codes'},
  {label: "Screenshots", value: 'screenshot'},
]}>

<TabItem value="screenshot">

<img src="https://cdn.holistics.io/docs/aggregate-awareness/multiple-pre-aggregates-before3.png" width="444" height="935" alt="Multiple PreAggregates - Before" />

</TabItem>

<TabItem value="codes">

```jsx
pre_aggregates: {
  aggr_movie_ratings_monthly: PreAggregate {
    persistence: IncrementalPersistence {
      schema: 'persisted'
      incremental_column: 'timestamp'
    }
    dimension timestamp {
      for: ref('public_ratings', 'timestamp')
      time_granularity: 'month'
    }
    measure highest_rating {
      for: ref('public_ratings', 'rating')
      aggregation_type: 'max'
    }
    measure lowest_rating {
      for: ref('public_ratings', 'rating')
      aggregation_type: 'min'
    }
    measure sum_rating {
      for: ref('public_ratings', 'rating')
      aggregation_type: 'sum'
    }
  }
  aggr_movie_ratings_weekly: PreAggregate {
    persistence: IncrementalPersistence {
      schema: 'persisted'
      incremental_column: 'timestamp'
    }
    dimension timestamp {
      for: ref('public_ratings', 'timestamp')
      time_granularity: 'week'
    }
    measure highest_rating {
      for: ref('public_ratings', 'rating')
      aggregation_type: 'max'
    }
    measure lowest_rating {
      for: ref('public_ratings', 'rating')
      aggregation_type: 'min'
    }
    measure sum_rating {
      for: ref('public_ratings', 'rating')
      aggregation_type: 'sum'
    }
  }
  aggr_movie_ratings_daily: PreAggregate {
    persistence: IncrementalPersistence {
      schema: 'persisted'
      incremental_column: 'timestamp'
    }
    dimension timestamp {
      for: ref('public_ratings', 'timestamp')
      time_granularity: 'day'
    }
    measure highest_rating {
      for: ref('public_ratings', 'rating')
      aggregation_type: 'max'
    }
    measure lowest_rating {
      for: ref('public_ratings', 'rating')
      aggregation_type: 'min'
    }
    measure sum_rating {
      for: ref('public_ratings', 'rating')
      aggregation_type: 'sum'
    }
  }
}
```
</TabItem>

</Tabs>

As shown in this example, we have to repeat many things: `persistence`, `highest_rating`, `lowest_rating`, `sum_rating`.  

* If we want to add more measures in the future, we have to add 3 times.
* If we want to create more pre-aggregates in, for example, `year`, we again have to repeat almost everything.

## Refactoring using AML Extend

Now let's refactor them more better reusability using [AML Extend](/as-code/aml/extend).

We can update the above codes using 2 steps:

**Step 1**: Pick one PreAggregate (e.g. `aggr_movie_ratings_daily`) and turn it into a variable.

:::info Notes
* To declare a variable, you need to do it _outside_ of your `Dataset` declaration.
* You can also declare this variable in a separate file!
:::

<Tabs defaultValue="codes"
values={[
  {label: "Codes", value: 'codes'},
  {label: "Screenshots", value: 'screenshot'},
]}>

<TabItem value="screenshot">
<img src="https://cdn.holistics.io/docs/aggregate-awareness/multiple-pre-aggregates-after1.png" width="388" height="440" alt="Multiple PreAggregates - After 1" />
</TabItem>

<TabItem value="codes">

```jsx
PreAggregate aggr_movie_ratings_daily {
  persistence: IncrementalPersistence {
    schema: 'persisted'
    incremental_column: 'timestamp'
  }
  dimension timestamp {
    for: ref('public_ratings', 'timestamp')
    time_granularity: 'day'
  }
  measure highest_rating {
    for: ref('public_ratings', 'rating')
    aggregation_type: 'max'
  }
  measure lowest_rating {
    for: ref('public_ratings', 'rating')
    aggregation_type: 'min'
  }
  measure sum_rating {
    for: ref('public_ratings', 'rating')
    aggregation_type: 'sum'
  }
}
```
</TabItem>
</Tabs>

**Step 2**: Create other PreAggregates by _extending_ the variable we just created.

<Tabs defaultValue="codes"
values={[
  {label: "Codes", value: 'codes'},
  {label: "Screenshots", value: 'screenshot'},
]}>

<TabItem value="screenshot">
<img src="https://cdn.holistics.io/docs/aggregate-awareness/multiple-pre-aggregates-after2.png" width="547" height="273" alt="Multiple PreAggregates - After 2" />
</TabItem>

<TabItem value="codes">

```jsx
pre_aggregates: {
  aggr_movie_ratings_monthly: aggr_movie_ratings_daily.extend({
    dimension timestamp {
      for: ref('public_ratings', 'timestamp')
      time_granularity: 'month'
    }
  })
  aggr_movie_ratings_weekly: aggr_movie_ratings_daily.extend({
    dimension timestamp {
      for: ref('public_ratings', 'timestamp')
      time_granularity: 'week'
    }
  })
  aggr_movie_ratings_daily: aggr_movie_ratings_daily
}
```

</TabItem>

</Tabs>

Just like that, we reduced 66 lines of codes into 35 lines of codes, making it **more maintainable** and **more readable** at the same time.

[AML Extend](/as-code/aml/extend) has made this so convenient!