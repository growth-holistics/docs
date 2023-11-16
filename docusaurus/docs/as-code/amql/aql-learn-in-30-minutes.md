---
title: 'Learn AQL in 30 minutes'
---

AQL is a metrics-centric query language that both allows users to query to get a data table output like SQL,
and defining independent metrics (aggregation definitions) to be reused in later table queries


### Prerequisites
First we need to define models/datasets with [AML](/as-code/aml-quick-reference). Given that we already defined data models in AML, we can use AQL to query those models

An AQL expression only works within the context of a dataset as it requires knowledge of the models and relationships between them defined in the dataset

```jsx 
// Define users model 
Model users {
  ...
  dimension id {...}
  dimension users {...}
  dimension age {...}
  dimension country_id {...}
}

// Define countries model
Model countries {
  ...
  dimension id {...}
  dimension name {...}
}

// Define e_commerce dataset
Dataset e_commerce {
  models: [users, countries]
  relationships: [relationship(users.country_id > countries.id, true)]
}
```


### The Basic 
```jsx
// Querying a table/model
users // equivalent to `select * from {{#users}}`

// Select only subset of columns/fields
select(users, users.id, users.gender)

// Aggregation (without grouping)
avg(users, users.age)
```


### Pipe operator
Unlike SQL where the whole query requires to be a fixed pattern (select...from...where...group by...), AQL allows a query to be broken down into smaller components joined by the "pipe operator". We believe this syntax allows for a more natural way to map user's mental model to the resulting query. Generally pipe works like this: `users | avg(users.age)` is equivalent to `avg(users, users.age)` 

The part before the part is fed into the first argument of the function behind the pipe.

```jsx
// Same select expression but with pipe 
users | select(users.id, users.gender)

// Same average aggregation with pipe 
users | avg(users.age)

// Filtering data
users
| filter(gender == 'Female')
| select(id, name)

// returns a single number representing average age of all users in the table
```



### Cross-model calculation
The key difference between AQL and SQL is that since we already defined relationships in the dataset with AML, user doesn't need to explicit join the required table to get desired result. Examples:

```jsx
// Select users with country name from joined "country" model
users
| select(users.name, country.name)
// There is no need for explicitly joined country like in SQL

// Filtering on another joined model
users
| filter(country.name == 'Singapore')
| select(id, name)

// Grouping and aggregation
// Without grouping, aggregation is evaluated on the whole table
// e.g. users | avg(users.age) will returns a single number representing the average age of all users in users table
// With grouping, aggregation is evaluated in groups
users
| group(users.gender)
| select(users.gender, count(users.id))

// Grouping works across models, too
users
| group(countries.name)
| select(countries.name, count(users.id))

// The way group works is pretty similar to SQL's "group by". Your subsequent `select` must match the grouping previously
// used in `group`. For example the following will throw an error:
users
| group(users.gender)
| select(users.gender, countries.name, count(users.id))

// However, there is a difference:
// Grouping without aggregation
users
| group(users.gender)
// will, for example, returns a table with 2 rows "Male" and "Female"

// Reusing aggregation with measure
// We want to reuse count(users.id) for later use
Model users {
  ...
  measure user_count {
      definition: @aql count(users.id);;
  }
}
// Then we can replace previous query with the following
users
| group(users.gender)
| select(users.gender, users.user_count)

// The previous change doesn't seem to gain much benefit for us given the hassle of modifying the AML code
// We will see, however, the benefits in subsequent examples.
```
### Table expression vs Metrics expression
In the previous query examples, we always start with a table and results in a table. Those are a kind of AQL expression called _Table expression_. 

We also saw how an aggegration i.e. `count(users.id)` can be reused by putting it into the AML measure definition. This kind of aggregation code is call _Metrics expression_. We will learn more complex examples of _Metrics expression_ in the next examples.


Functions like `select`, `filter`, `group` works on table and returns new table and so they are called table functions. There are also functions that work on metrics and returns new metrics that are called metrics functions. 

```jsx
// Filtering aggregation with `where`
// Let's say we want to count number of female users, grouped by country
// You can use table expression like so
users
| filter(users.gender == 'Female')
| group(countries.name)
| select(countries.name, count(users.id))
// This works fine, but what if we want to reuse the metrics similar to example above?
// With metrics functions, we can do it like this
users
| group(countries.name)
| select(countries.name, count(user.id) | where(users.gender == 'Female'))
// And make it reusable
Model users {
  ...
  measure female_user_count {
      definition: @aql count(users.id) | where(users.gender == 'Female') ;;
  }
}
// And resulting query becomes
users
| group(countries.name)
| select(countries.name, users.female_user_count)
// Can you see the benefits? By pushing the logic into the reused measure definition,
// you don't need to worry about where to put the `filter` function later on, especially
// when the query gets more complicated
```
### Level of Detail
A metrics by itself is basically just an a piece of aggregation calculation logic and can't returns data. Only when used in the context of a query with accompanying `group` and `select` that we can get a table data result. When we allow  defining an independent metrics with metrics expression, however, sometimes it makes sense to add a fixed "grouping" to  that metrics, which we call "grains". 
```jsx
// Percentage of users by country over total users
users
| group(countries.name)
| select(
    countries.name,
    count(users.id) / (count(users.id) | of_all(countries)
  )

// 2 notable things:
// - we can create a new aggregation by creating a ratio of two aggregations
// - `of_all` is a metrics function that allow an aggregation to "ignore" all the grouping/filtering part of the query
//   in this case, it allows the users count to be calculated across all countries and makes percentage calculation possible.
// Let's make it reusable
Model users {
  ...
  measure user_count {
    definition: @aql count(users.id) ;;
	}
  measure user_count_across_countries {
    definition: @aql user_count | of_all(countries) ;;
  }
  measure pct_user_count_across_countries {
    definition: @aql user_count / users.user_count_across_countries ;;
  }
}
```