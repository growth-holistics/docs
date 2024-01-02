---
title: 'AQL Internal Concepts'
---

This page describes a few internal concepts used by AQL to analyze the input query and to compile the input into SQL. It is not necessary for you to fully understand these concepts if you just use AQL in your everyday work. However it will give you a deeper understanding of how AQL works internally and how the resulting SQL is generated.

### Iterate
In AQL, “iterate” on a table means going through all rows of that table, and apply the same operation on each row.
    
For example, in this transformation:

```jsx
orders | select(quantity_times_10: orders.quantity * 10)
```

Behind the scene, AQL goes through each row of the `orders` table, get the values of the `quantity` field, multiply it with 10, and assign the new values to a new field called `quantity_times_10`
    

<!-- ### Table’s origin model -->
<!-- In AQL, when you apply transformations on a Table or a Field (like `select` or `filter`), it outputs a new Table or a Field object that still retains information about the first model that you used.  -->

<!-- For a more detailed explanation, please check out the [Origin Model](/as-code/amql/aql-concepts-origin) page. -->


### Cross-model reference
This is one of the core features of AQL, that requires more reading to grasp. But in short, when you call `select`, `filter`, `sum`, or other functions that iterate on a `Table` with an origin model, you can reference other models that have relationships to that origin.

<!-- ### Cardinality -->
