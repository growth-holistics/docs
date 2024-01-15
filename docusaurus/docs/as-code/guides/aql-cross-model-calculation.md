---
title: "Cross-Model Calculation (Guide)"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SampleCode from '@site/src/components/SampleCode';

:::info
This is part of our beta expression language AQL. [Learn more](https://community.holistics.io/t/upcoming-our-brand-new-analytics-query-language-aql/1533). [Request beta](https://form.jotform.com/230511857392457?betaFeature=AQL%20Expression).
:::


## Introduction
AMQL brings the capability to perfrom calculation across different data models or tables that are interconnected through relationships.

In traditional data analysis, calculations might be affected by the complexity of join relationships. Cross-model calculation in AQL ensures aggregation and metric calculation stay accurate without worrying about this complexity 


## Setup
Before performing cross-model calculations, you need to have the following 3 components set up beforehand

1. _Data models_ 
2. _Data set_ that includes the (1) data models
3. _The relationships_ between (1) data models 

```jsx
// (1) Define data models
// users.model.aml
Model users {
  ...
}
// products.model.aml
Model products {
  ...
}

// order_items.model.aml
Model order_items {
  ...
}

// e_commerce.dataset.aml
Dataset e_commerce {
  ...

  // (2) Models are included in the dataset
  models: [users, products]

  // (3) Relationships between models
  relationships: [
    relationship(order_items.user_id > users.id, true),
    relationship(order_items.product_id > product.id, true)
  ]
}
```


## Examples

```jsx
Dataset e_commerce {
  ...

  // Dimension order_item's value  
  dimension value {
    ...
    model: order_items
    definition: @aql order_items.quantity * products.price;;
  }

  // Metric total value 
  metric total_value {
    ...
    definition: @aql sum(order_items.value) ;;
  } 

  // Metric total value with product's price condition
  metric total_value_with_low_price {
    ...
    definition: @aql sum(order_items.value) | where(products.price < 50);;
  }

  // Metric count order_items with user's gender condition 
  metric count_order_items {
    ...
    definition: @aql count(order_items.id) | where(users.gender == 'm') ;;
  }

  // Source table is inferred from field's model 
  // Changing source table means changing the join direction of the expression
  // Metric count users that have record in order_items model 
  metric count_users_having_orders {
    ...
    // This expression will join from orders to users, instead of from users to order_items as default 
    definition: @aql orders | count(users.id) ;; 
  }

}
```

import { aql_embed } from './aql_cross_model_calculation.js';

Combine all the defined cross-model metrics defined above, along with the `Sign Up Year` dimension from the `users` model. The result is rendered as shown below.

<SampleCode rawResult={aql_embed}/>
