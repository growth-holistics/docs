---
title: 'group'
description: 'AQL Syntax: Group data into one or multiple dimensions'
---


:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

### Definition
Group data by one or multiple dimensions. In AQL, the [group](#) function serves as an intermediate step for subsequent transformations. If used by itself, [group](#) will return a new table with all unique combination of values in the specified dimensions. To understand more about how [group](#) works, please refer to the [Concepts](/as-code/amql/aql-concepts-grouping) page.

**Syntax**
```jsx
group(table, dimension, dimension, ...)
```

```jsx title="Examples"
group(products, products.category_id, products.name) // -> Table(products.category_id, products.name)

// with pipe
products | group(products.category_id, products.name) // -> Table(products.category_id, products.name)
```

**Input**
- `table`: A model reference or the returned table from a previous expression.
- `dimension` (**repeatable**): A fully-qualified reference to a dimension. The output table will have one row for each unique combination of values in the specified dimensions.

**Output**

A new table with one row for each unique combination of values in the specified dimensions.

### Sample Usages

import SampleCode from '@site/src/components/SampleCode';

import { example1 } from './group.js';

<SampleCode rawResult={example1} />

The special thing about [group](#) is that, it allow you to use [Aggregation Functions](/as-code/reference/aggregator-functions) in the context of a row of the grouped table. For example, if you want to create a table with the Total Product for each Product Category, you can use [group](#) and then use the [sum](/as-code/reference/aggregator-functions#sum) function inside [select](/as-code/reference/select) to get the total product for each category:

import { example2 } from './group.js';

<SampleCode title="Total product by product category" rawResult={example2} />

This is especially useful when you want to create a metric with nested aggregation. For example, getting the Average of the above table:

import { example3 } from './group.js';

<SampleCode title="Average total product by product category" rawResult={example3} />
