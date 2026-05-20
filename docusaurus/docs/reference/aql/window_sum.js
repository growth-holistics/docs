export const example1 = {
  "fields": [
    "users->gender",
    "orders->status",
    "count_orders->id",
    "_running_sum"
  ],
  "records": [
    [
      "f",
      "cancelled",
      "329",
      "329"
    ],
    [
      "f",
      "delivered",
      "1045",
      "1374"
    ],
    [
      "f",
      "refunded",
      "59",
      "1433"
    ],
    [
      "m",
      "cancelled",
      "166",
      "166"
    ],
    [
      "m",
      "delivered",
      "455",
      "621"
    ],
    [
      "m",
      "refunded",
      "45",
      "666"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    users.gender,\n    orders.status\n  }\n  measures {\n    count(orders.id),\n    _running_sum: window_sum(count(orders.id), order: orders.status)\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    \"users\".\"gender\" AS \"users->gender\",\n    \"orders\".\"status\" AS \"orders->status\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n  GROUP BY\n    1,\n    2\n)\nSELECT\n  \"aql__t1\".\"users->gender\" AS \"users->gender\",\n  \"aql__t1\".\"orders->status\" AS \"orders->status\",\n  \"aql__t1\".\"count_orders->id\" AS \"count_orders->id\",\n  SUM(\"aql__t1\".\"count_orders->id\") OVER (PARTITION BY \"aql__t1\".\"users->gender\" ORDER BY \"aql__t1\".\"orders->status\" ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS \"_running_sum\"\nFROM\n  \"aql__t1\"\nWHERE\n  \"aql__t1\".\"count_orders->id\" IS NOT NULL\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example2 = {
  "fields": [
    "users->gender",
    "orders->status",
    "count_orders->id",
    "_running_sum"
  ],
  "records": [
    [
      "f",
      "cancelled",
      "329",
      "329"
    ],
    [
      "f",
      "delivered",
      "1045",
      "1374"
    ],
    [
      "f",
      "refunded",
      "59",
      "1433"
    ],
    [
      "m",
      "cancelled",
      "166",
      "1599"
    ],
    [
      "m",
      "delivered",
      "455",
      "2054"
    ],
    [
      "m",
      "refunded",
      "45",
      "2099"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    users.gender,\n    orders.status\n  }\n  measures {\n    count(orders.id),\n    _running_sum: window_sum(count(orders.id), order: users.gender, order: orders.status)\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    \"users\".\"gender\" AS \"users->gender\",\n    \"orders\".\"status\" AS \"orders->status\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n  GROUP BY\n    1,\n    2\n)\nSELECT\n  \"aql__t1\".\"users->gender\" AS \"users->gender\",\n  \"aql__t1\".\"orders->status\" AS \"orders->status\",\n  \"aql__t1\".\"count_orders->id\" AS \"count_orders->id\",\n  SUM(\"aql__t1\".\"count_orders->id\") OVER ( ORDER BY \"aql__t1\".\"users->gender\" ASC, \"aql__t1\".\"orders->status\" ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS \"_running_sum\"\nFROM\n  \"aql__t1\"\nWHERE\n  \"aql__t1\".\"count_orders->id\" IS NOT NULL\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example3 = {
  "fields": [
    "users->gender",
    "orders->status",
    "count_orders->id",
    "pct"
  ],
  "records": [
    [
      "f",
      "refunded",
      "59",
      "0.02810862315388280133"
    ],
    [
      "m",
      "delivered",
      "455",
      "0.21676989042401143402"
    ],
    [
      "m",
      "cancelled",
      "166",
      "0.07908527870414483087"
    ],
    [
      "m",
      "refunded",
      "45",
      "0.02143878037160552644"
    ],
    [
      "f",
      "cancelled",
      "329",
      "0.15674130538351595998"
    ],
    [
      "f",
      "delivered",
      "1045",
      "0.49785612196283944736"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    users.gender,\n    orders.status\n  }\n  measures {\n    count(orders.id),\n    pct: count(orders.id) / window_sum(count(orders.id), ..)\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    \"users\".\"gender\" AS \"users->gender\",\n    \"orders\".\"status\" AS \"orders->status\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n  GROUP BY\n    1,\n    2\n)\nSELECT\n  \"aql__t1\".\"users->gender\" AS \"users->gender\",\n  \"aql__t1\".\"orders->status\" AS \"orders->status\",\n  \"aql__t1\".\"count_orders->id\" AS \"count_orders->id\",\n  (\"aql__t1\".\"count_orders->id\" / (SUM(\"aql__t1\".\"count_orders->id\") OVER (  ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING))) AS \"pct\"\nFROM\n  \"aql__t1\"\nWHERE\n  \"aql__t1\".\"count_orders->id\" IS NOT NULL\n",
    "url": "https://play.amql.org/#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"
  }
}
