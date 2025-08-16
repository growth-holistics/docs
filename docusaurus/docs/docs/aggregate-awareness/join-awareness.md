---
title: "Join Awareness"
description: "Holistics aggregate awareness can perform smart aggregations by utilizing existing relationship joins."
image: "https://cdn.holistics.io/product/performance-aggregate-awareness-highlight-join-awareness-20240906-252.png"
---

## Introduction

In many other BI platforms, Aggregate Awareness is limited to working with dimensions within the pre-aggregated tables only. In Holistics, Aggregate Awareness is smart enough to **perform aggregations with dimensions that can be retrieved via a relational join**.

For example, in the below example, the table aggr_movie_rating_count can be utilized even when you query "ratings by title", "ratings by genre", or "ratings by director", because those can be retrieved via a join query using movie_id.

<img src="https://cdn.holistics.io/product/performance-aggregate-awareness-highlight-join-awareness-20240906-252.png" width="2000" height="1573" alt="Highlights - Join Awareness" />

```aml
PreAggregate aggr_movie_ratings_count {
  dimension movie_id {
    for: r(movies.id)
  }
  measure count_rating { ... }
  persistence: { ... }
}
```

Querying "Count of ratings by Movie Genre" will join `aggr_movie_rating_count` with `movies` table on movie_id:

<VideoPlayer src="https://cdn.holistics.io/product/performance-aggregate-awareness-highlight-join-awareness-count-rating-by-genre-20240906-254.mp4" />



**Note:** The aggregation will be activated if the pre-aggregate.
* contains the foreign key of a Many-to-One relationship
* and is on the "Many" side of that relationship




## Video tutorial

<figure class='video-container'>
  <iframe
      src="https://www.youtube.com/embed/6zhdcwmNKmU?si=adDUQXxLtB33E8LZ"
      frameborder="0"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen;"
      allowfullscreen
  >
  </iframe>
</figure>




<!-- Comment this out. Example too complicated 


For example, let's say in our Pre-Aggregate, we add the dimension `transactions.user_id` which has a Many-To-One relationship to the `users` model.

<img src="https://cdn.holistics.io/performance/aggregate-awareness-join-awareness-add-users-table.png" width="1600" height="1195" alt="Awareness Capabilities - Join awareness - Add a foreign key to the pre-aggregated table" />

```aml
Dataset ecommerce {
  //... other settings
  models: [
    transactions,
    users
  ]

  pre_aggregates: {
    agg_transactions: PreAggregate {
      //... other settings
      dimension created_at_day {
        for: r(transactions.created_at),
        time_granularity: "day"
      }
      measure count_transactions {
        for: r(transactions.id)
        aggregation_type: 'count'
      }

      // ADD THIS
      dimension user_id {
        for: r(transactions.user_id)
      }

      persistence: FullPersistence {
        schema: 'persisted'
      }
    },
  }
}

//------------------------------------------------------------
// Existing setup

Model transactions {
  //... other settings
  table_name: 'raw_transactions'
}

Model users {
  //... other settings
  dimension gender
  dimension age_group
  table_name: 'users'
}

Relationship: transactions.user_id > users.id;
```

The following queries will automatically use the pre-aggregated table and perform a join with `users`:

- Count transactions by gender
- Count transactions by country, age_group

even when your pre-aggregate does not contain gender, country, or age_group dimensions!

<img src="https://cdn.holistics.io/performance/aggregate-awareness-join-awareness-query-with-pre-aggregate-and-join-kuzqdhgvxqbntwrj.png" width="1600" height="2018" alt="Awareness Capabilities - Join awareness - Query with pre-aggregate and join with foreign key to extend the dimension awareness capability" />

-->