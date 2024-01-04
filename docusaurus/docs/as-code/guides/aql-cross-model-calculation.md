---
title: "Cross-model Calculation"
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

export const aql_embed = {
  "fields": [
    "Sign Up Year",
    "Total Value",
    "Total Value with Low Price",
    "Count Total Orders",
    "Count Users Having Orders"
  ],
  "records": [
    [
      "2023-01-01",
      "78147",
      "2567",
      "14",
      "30"
    ],
    [
      "2022-01-01",
      "1350423",
      "51141",
      "370",
      "598"
    ],
    [
      "2021-01-01",
      "1143337",
      "45040",
      "337",
      "534"
    ],
    [
      "2020-01-01",
      "1485717",
      "61245",
      "471",
      "701"
    ],
    [
      "2019-01-01",
      "534136",
      "22166",
      "174",
      "236"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions { \n    users.sign_up_date | year()\n  }\n\n  measures {\n    total_value,\n    total_value_with_low_price,\n    count_order_items,\n    count_users_having_orders\n  }\n}",
    "executed_sql": "WITH \"aql__t3\" AS (\n  SELECT\n    (\"order_items\".\"quantity\" * \"products\".\"price\") AS \"value\",\n    \"order_items\".\"order_id\" AS \"order_id\",\n    \"order_items\".\"product_id\" AS \"product_id\"\n  FROM\n    \"demo\".\"order_items\" \"order_items\"\n    LEFT JOIN \"demo\".\"products\" \"products\" ON \"order_items\".\"product_id\" = \"products\".\"id\"\n), \"aql__t1\" AS (\n  SELECT\n    DATE_TRUNC ( 'year', \"users\".\"sign_up_date\" ) AS \"users->sign_up_date->year\",\n    SUM(\"order_items\".\"value\") AS \"sum_order_items->value\"\n  FROM\n    \"aql__t3\" \"order_items\"\n    LEFT JOIN \"demo\".\"orders\" \"orders\" ON \"order_items\".\"order_id\" = \"orders\".\"id\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n  GROUP BY\n    1\n), \"aql__t4\" AS (\n  SELECT\n    DATE_TRUNC ( 'year', \"users\".\"sign_up_date\" ) AS \"users->sign_up_date->year\",\n    SUM(\"order_items\".\"value\") AS \"sum_order_items->value\"\n  FROM\n    \"aql__t3\" \"order_items\"\n    LEFT JOIN \"demo\".\"products\" \"products\" ON \"order_items\".\"product_id\" = \"products\".\"id\"\n    LEFT JOIN \"demo\".\"orders\" \"orders\" ON \"order_items\".\"order_id\" = \"orders\".\"id\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n  WHERE\n    \"products\".\"price\" < 50\n  GROUP BY\n    1\n), \"aql__t5\" AS (\n  SELECT\n    DATE_TRUNC ( 'year', \"users\".\"sign_up_date\" ) AS \"users->sign_up_date->year\",\n    COUNT(\"order_items\".\"order_id\") AS \"count_order_items->order_id\"\n  FROM\n    \"aql__t3\" \"order_items\"\n    LEFT JOIN \"demo\".\"orders\" \"orders\" ON \"order_items\".\"order_id\" = \"orders\".\"id\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n  WHERE\n    \"users\".\"gender\" = 'm'\n  GROUP BY\n    1\n), \"aql__t6\" AS (\n  SELECT\n    DATE_TRUNC ( 'year', \"users\".\"sign_up_date\" ) AS \"users->sign_up_date->year\",\n    COUNT(\"users\".\"id\") AS \"count_users->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n  GROUP BY\n    1\n)\nSELECT\n  COALESCE(\"aql__t1\".\"users->sign_up_date->year\", \"aql__t4\".\"users->sign_up_date->year\", \"aql__t5\".\"users->sign_up_date->year\", \"aql__t6\".\"users->sign_up_date->year\") AS \"users->sign_up_date->year\",\n  MAX(\"aql__t1\".\"sum_order_items->value\") AS \"total_value\",\n  MAX(\"aql__t4\".\"sum_order_items->value\") AS \"total_value_with_low_price\",\n  MAX(\"aql__t5\".\"count_order_items->order_id\") AS \"count_order_items\",\n  MAX(\"aql__t6\".\"count_users->id\") AS \"count_users_having_orders\"\nFROM\n  \"aql__t1\"\n  FULL JOIN \"aql__t4\" ON \"aql__t1\".\"users->sign_up_date->year\" = \"aql__t4\".\"users->sign_up_date->year\"\n  FULL JOIN \"aql__t5\" ON \"aql__t1\".\"users->sign_up_date->year\" = \"aql__t5\".\"users->sign_up_date->year\"\n  FULL JOIN \"aql__t6\" ON \"aql__t1\".\"users->sign_up_date->year\" = \"aql__t6\".\"users->sign_up_date->year\"\nGROUP BY\n  1\n",
    "url": "https://play.amql.org/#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"
  }
}

Combine all the defined cross-model metrics defined above, along with the `Sign Up Year` dimension from the `users` model. The result is rendered as shown below.

<SampleCode rawResult={aql_embed}/>
