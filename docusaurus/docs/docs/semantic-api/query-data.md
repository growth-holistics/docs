---
title: "Query data via API"
sidebar_label: "Query data via API"
description: "Step-by-step guide to querying your metrics and dimensions programmatically via REST API."
slug: "/docs/semantic-api/query-data"
---

This guide shows you how to query your metrics and dimensions programmatically. For background on why this matters, see [Open Semantic Layer](/docs/semantic-api/open-semantic-layer).

## How it works

You specify which dimensions and metrics you want. Holistics executes the query against your data warehouse and returns the aggregated results as JSON.

<img alt="A diagram showing the flow of querying data via API from an external tool. An external app sends an API request with a query to Holistics, which returns the data as JSON." title="Query data flow" src="https://media.holistics.io/ac3cf193-query-dataset-api-howto.png" />

The API handles all the complexity: joining tables, applying aggregations, respecting relationships, and enforcing permissions. Your external application just receives clean, governed data.

<figure class='video-container'>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/dZ-GqtS1w7c?si=RMJ8wou_FCD8KVRM&autoplay=1&mute=1&loop=1&playlist=dZ-GqtS1w7c" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

## Quick start

### 1. Get your API key

Go to **User Settings** in Holistics and generate an API key. You'll include this key in every API request using the `X-Holistics-Key` header.

### 2. Find your dataset ID

Your metrics and dimensions are organized in datasets. To query them, you'll need the dataset ID.

**Option A: From the URL**

Navigate to your dataset in Holistics. The ID is in the URL:

```
https://secure.holistics.io/data_sets/12345/explore
                                      ^^^^^
                                    Dataset ID
```

**Option B: Via API**

List all datasets you have access to:

```
GET /api/v2/data_sets
```

### 3. Build your query

Send a POST request specifying the dimensions and metrics you want:

```
POST /api/v2/data_sets/{id}/submit_query
```

The request body specifies what data you want:

```json
{
  "query": {
    "dimensions": [{"field": "model_name.field_name"}],
    "metrics": [{"field": "metric_name"}]
  }
}
```

- **dimensions**: Fields to group by (e.g., `countries.name`, `products.category`)
- **metrics**: Aggregated measures to calculate (e.g., `gmv`, `order_count`)

<details>
<summary>Example: curl</summary>

```bash
curl -X POST \
  -H "X-Holistics-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": {
      "dimensions": [{"field": "ecommerce_countries.name"}],
      "metrics": [{"field": "gmv"}]
    }
  }' \
  https://secure.holistics.io/api/v2/data_sets/12345/submit_query
```

</details>

<details>
<summary>Example: Python</summary>

```python
import requests

response = requests.post(
    "https://secure.holistics.io/api/v2/data_sets/12345/submit_query",
    headers={
        "X-Holistics-Key": "YOUR_API_KEY",
        "Content-Type": "application/json"
    },
    json={
        "query": {
            "dimensions": [{"field": "ecommerce_countries.name"}],
            "metrics": [{"field": "gmv"}]
        }
    }
)
response.raise_for_status()  # Raises an HTTPError for bad responses (4xx or 5xx)

data = response.json()
```

</details>

### 4. Get results

The API returns JSON with field names and row values:

```json
{
  "fields": ["Country Name", "GMV (Gross Merchandise Value)"],
  "values": [
    ["United States", "1341997"],
    ["India", "1181929"],
    ["Australia", "1241734"],
    ["United Kingdom", "1182956"],
    ["Germany", "1238578"]
  ],
  "meta": {"page": 1, "page_size": -1, "num_rows": 10}
}
```

## API reference

### Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/data_sets` | GET | List available datasets |
| `/data_sets/{id}` | GET | Get available dimensions and metrics |
| `/data_sets/{id}/submit_query` | POST | Query data |

### Query object

| Field | Type | Description |
|-------|------|-------------|
| `dimensions` | array | Fields to group by: `[{"field": "model.field_name"}]` |
| `metrics` | array | Measures to calculate: `[{"field": "metric_name"}]` |
| `filters` | array | Conditions to filter data |
| `limit` | number | Maximum rows to return |

### Query examples

#### Basic query

Query GMV by country:

```json
{
  "query": {
    "dimensions": [{"field": "countries.name"}],
    "metrics": [{"field": "gmv"}]
  }
}
```

#### Multiple dimensions

Break down by country and product category:

```json
{
  "query": {
    "dimensions": [
      {"field": "countries.name"},
      {"field": "products.category"}
    ],
    "metrics": [
      {"field": "gmv"},
      {"field": "order_count"}
    ]
  }
}
```

#### Filter by value

Only include orders from specific countries:

```json
{
  "query": {
    "dimensions": [{"field": "countries.name"}],
    "metrics": [{"field": "gmv"}],
    "filters": [
      {
        "field": "countries.name",
        "operator": "is",
        "value": ["United States", "United Kingdom"]
      }
    ]
  }
}
```

#### Filter by date range

Query data for a specific time period:

```json
{
  "query": {
    "dimensions": [{"field": "orders.created_date"}],
    "metrics": [{"field": "gmv"}],
    "filters": [
      {
        "field": "orders.created_date",
        "operator": "between",
        "value": ["2025-01-01", "2025-12-31"]
      }
    ]
  }
}
```

#### Limit results

Get top 10 results:

```json
{
  "query": {
    "dimensions": [{"field": "products.name"}],
    "metrics": [{"field": "gmv"}],
    "limit": 10
  }
}
```

#### Filter operators

| Operator | Description | Example value |
|----------|-------------|---------------|
| `is` | Equals any of the values | `["USA", "UK"]` |
| `isNot` | Not equal to any of the values | `["Unknown"]` |
| `contains` | Contains substring | `["phone"]` |
| `notContains` | Does not contain substring | `["test"]` |
| `greaterThan` | Greater than | `[100]` |
| `lessThan` | Less than | `[1000]` |
| `between` | Between two values (inclusive) | `["2025-01-01", "2025-12-31"]` |
| `isNull` | Value is null | `[]` |
| `isNotNull` | Value is not null | `[]` |

### Regional endpoints

| Region | Base URL |
|--------|----------|
| APAC | `https://secure.holistics.io/api/v2` |
| US | `https://us.holistics.io/api/v2` |
| EU | `https://eu.holistics.io/api/v2` |

:::tip Finding your region
Check the URL when you log into Holistics (`secure.holistics.io` is APAC, `us.holistics.io` is US, `eu.holistics.io` is EU).
:::

### Authentication

Include your API key in the `X-Holistics-Key` header with every request. See the [Quick start examples](#3-build-your-query) above for curl and Python implementations.

## Next steps

- **Full API reference**: Explore all endpoints in the [API documentation](/api/#tag/Data-Sets)
