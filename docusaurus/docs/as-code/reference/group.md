---
title: 'group'
description: 'AQL Syntax: Group data into one or multiple dimensions'
slug: '/reference/aql/group'
---

### Definition
Group data by one or multiple dimensions. In AQL, the [group](#) function serves as an intermediate step for subsequent transformations. If used by itself, [group](#) will return a new table with all unique combination of values in the specified dimensions. To understand more about how [group](#) works, please refer to the [Concepts](/as-code/aql/learn/grouping) page.

**Syntax**
```aml
group(table, dimension, dimension, ...)
```

```aml title="Examples"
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

The special thing about [group](#) is that, it allow you to use [Aggregation Functions](/reference/aql/aggregator-functions) in the context of a row of the grouped table. For example, if you want to create a table with the Total Product for each Product Category, you can use [group](#) and then use the [sum](/reference/aql/aggregator-functions#sum) function inside [select](/reference/aql/select) to get the total product for each category:

import { example2 } from './group.js';

<SampleCode title="Total product by product category" rawResult={example2} />

This is especially useful when you want to create a metric with nested aggregation. For example, getting the Average of the above table:

import { example3 } from './group.js';

<SampleCode title="Average total product by product category" rawResult={example3} />

## See also

- [`select()`](/reference/aql/select)
- [`filter()`](/reference/aql/filter)
- [`unique()`](/reference/aql/unique)
- [Pipe operator](/reference/aql/operator#pipe)
