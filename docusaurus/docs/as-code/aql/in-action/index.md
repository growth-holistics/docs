---
title: "AQL in Action: E-commerce Examples"
description: "A guided walkthrough of AQL's capabilities using practical e-commerce queries, from basic filtering to advanced nested aggregations."
sidebar_label: "AQL in Action"
slug: /as-code/aql/in-action
---

This guide demonstrates AQL (Analytics Query Language) capabilities through practical queries on a simplified e-commerce data model. Each pattern page builds on the same shared model defined below.

## E-commerce data model

Our examples use this e-commerce schema:

<iframe width="900" height="500" src='https://dbdiagram.io/e/65a4f089ac844320aeec4355/68834853cca18e685cb640b1'> </iframe>

<!-- Schema reference for documentation maintenance:
-- Geographic hierarchy
Table countries {
  code text [pk]          -- Country code (US, CA, UK, etc.)
  name text               -- Country name
  continent_name text     -- Continent name
}

Table cities {
  id int [pk]            -- City identifier
  name text              -- City name
  country_code text      -- References countries.code
}

-- Business models
Table merchants {
  id int [pk]            -- Merchant identifier
  city_id int            -- References cities.id
  merchant_name text     -- Merchant business name
  created_at text        -- Merchant registration date
}

Table users {
  id int [pk, increment] -- Auto-increment user ID
  full_name text         -- User's full name
  created_at timestamp   -- User registration timestamp
  city_id int            -- References cities.id (user location)
}

-- Product catalog
Table products {
  id int [pk]            -- Product identifier
  name text              -- Product name
  merchant_id int        -- References merchants.id
  category_id int        -- References categories.id
  price int              -- Product price
  created_at datetime    -- Product creation date
}

Table categories {
  id int [pk]            -- Category identifier
  name text              -- Category name
  parent_id int          -- References categories.id (for subcategories)
}

-- Order management
Table orders {
  id int [pk]            -- Order identifier
  user_id int            -- References users.id
  status text            -- Order status (delivered, cancelled, refunded)
  created_at text        -- Order creation timestamp
}

Table order_items {
  order_id int           -- References orders.id
  product_id int         -- References products.id
  quantity int           -- Quantity ordered
}
-->

### Models

The foundation of AQL is built on **[models](/as-code/aml/model)**, which represent business entities as tables in your data warehouse.

- **users** — each row is a unique customer.
- **orders** — each row is a unique order.
- **products** — each row is a unique product.
- **merchants** — each row is a unique merchant.
- **cities** — each row is a unique city.
- **countries** — each row is a unique country.
- **categories** — each row is a unique product category.
- **order_items** — each row is a unique line item within an order.

### Relationships

Models become powerful when connected through **[relationships](/as-code/aml/relationship)**. These tell AQL how to join models and enable cross-model analysis without writing complex SQL.

Each order item connects to both an order and a product. The `order_items` → `orders` relationship (many:1) links line items to their parent order via `order_items.order_id = orders.id`. Similarly, `order_items` → `products` (many:1) connects each line item to its product through `order_items.product_id = products.id`.

## Pattern pages

These pages walk through ten queries (Q01–Q10), grouped by the AQL concept they teach. The queries progress in difficulty, but each pattern page is self-contained — start with whichever pattern matches your current need.

| Page | Queries | What you'll learn |
|------|---------|-------------------|
| **[Reusable Metrics, Dimensions & Filters](/as-code/aql/in-action/reusable-metrics-and-filters)** | Q01, Q02 | Slicing metrics by dimensions, defining reusable metrics and AQL dimensions, applying filters |
| **[Cross-Model Metrics & Ratios](/as-code/aql/in-action/cross-model-and-ratios)** | Q03, Q04 | Combining models, cross-model aggregations, filtered metrics with `where()`, ratio metrics |
| **[Aggregated Dimensions with `dimensionalize`](/as-code/aql/in-action/dimensionalize)** | Q05, Q06 | Using [`dimensionalize`](/reference/dimensionalize) for VIP segmentation, frequency buckets, and distributions |
| **[Level of Detail & Nested Aggregation](/as-code/aql/in-action/level-of-detail-and-nesting)** | Q07, Q08 | [`of_all()`](/reference/of_all) for percent-of-total; [`group()`](/reference/group) + [`select()`](/reference/select) for multi-level aggregation |
| **[Window Functions & Period Comparison](/as-code/aql/in-action/windows-and-time)** | Q09, Q10 | [`rank()`](/reference/rank), [`ntile()`](/reference/ntile) for performance tiers; [`relative_period()`](/reference/relative_period) for time comparisons |

In Holistics, data exploration is typically done through the UI, which generates AQL queries in the [`explore { }`](/reference/explore-expression) format shown throughout these pages. For learning and brevity, we show the raw `explore` blocks — but in practice, you'll define metrics and dimensions in AML models and the UI will generate the explore syntax for you.
