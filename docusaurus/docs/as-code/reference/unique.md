---
title: 'unique'
description: 'AQL Syntax: To return unique values'
---

:::info
This is part of our beta expression language AQL.
[Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533).
[Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::

## Definition
Return a new table with all unique combination of values in the specified dimensions. It is similar to [group](/as-code/reference/group) but without the need to specify a source table. The difference is that [group](/as-code/reference/group) will only return combination of values that exist with respect to the source table, while [unique](/as-code/reference/unique) will choose the source table with the most number of rows.

**Syntax**
```jsx
unique(dimension, dimension, ...)
```

```jsx title="Examples"
unique(orders.id, products.id) // -> Table(orders.id, products.id)

unique(orders.id, products.id, customers.id) // -> Table(orders.id, products.id, customers.id)
```

**Input**
- `dimension` (**repeatable**): A fully-qualified reference to a dimension. The output table will have one row for each unique combination of values in the specified dimensions.

**Output**

A new table with one row for each unique combination of values in the specified dimensions.

## Sample Usages

import SampleCode from '@site/src/components/SampleCode';

import { example1 } from './unique.js';

<SampleCode title="Unique orders.id and products.id" rawResult={example1} />

Using [unique](/as-code/reference/unique) with [select](/as-code/reference/select) just like [group](/as-code/reference/group):

import { example2 } from './unique.js';

<SampleCode title="Total product by product category" rawResult={example2} />
