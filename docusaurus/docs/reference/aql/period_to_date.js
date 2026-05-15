export const example1 = {
  "fields": [
    "Quarter",
    "Year-to-date Orders"
  ],
  "records": [
    [
      "2020-01-01 00:00:00.000000",
      "12"
    ],
    [
      "2020-04-01 00:00:00.000000",
      "27"
    ],
    [
      "2020-07-01 00:00:00.000000",
      "49"
    ],
    [
      "2020-10-01 00:00:00.000000",
      "105"
    ],
    [
      "2021-01-01 00:00:00.000000",
      "94"
    ],
    [
      "2021-04-01 00:00:00.000000",
      "234"
    ],
    [
      "2021-07-01 00:00:00.000000",
      "374"
    ],
    [
      "2021-10-01 00:00:00.000000",
      "484"
    ],
    [
      "2022-01-01 00:00:00.000000",
      "173"
    ],
    [
      "2022-04-01 00:00:00.000000",
      "443"
    ],
    [
      "2022-07-01 00:00:00.000000",
      "721"
    ],
    [
      "2022-10-01 00:00:00.000000",
      "1102"
    ],
    [
      "2023-01-01 00:00:00.000000",
      "408"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    orders.created_at | quarter()\n  }\n  measures {\n    count(orders.id) | period_to_date('year', orders.created_at)\n  }\n}",
    "executed_sql": "WITH \"aql__t6\" AS (\n  SELECT\n    (DATE_TRUNC ( 'quarter', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->quarter\",\n    \"orders\".\"created_at\" AS \"orders->created_at\",\n    (DATE_TRUNC ( 'year', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->year\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  GROUP BY\n    1,\n    2,\n    3\n), \"aql__t2\" AS (\n  SELECT\n    (DATE_TRUNC ( 'quarter', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->quarter\",\n    MAX(\"orders\".\"created_at\") AS \"orders->created_at\",\n    MAX((DATE_TRUNC ( 'year', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon') AS \"orders->created_at->year\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  GROUP BY\n    1\n)\nSELECT\n  TO_CHAR((CAST ( \"aql__t2\".\"orders->created_at->quarter\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon', 'YYYY-MM-DD HH24:MI:SS.US') AS \"orders->created_at->quarter\",\n  SUM(\"aql__t2_window\".\"count_orders->id\") AS \"orders->count_orders_ytd\"\nFROM\n  \"aql__t6\" \"aql__t2_window\"\n  LEFT JOIN \"aql__t2\" ON (\"aql__t2_window\".\"orders->created_at->year\" = \"aql__t2\".\"orders->created_at->year\" OR (\"aql__t2_window\".\"orders->created_at->year\" IS NULL AND \"aql__t2\".\"orders->created_at->year\" IS NULL)) AND\n  (\n    (\"aql__t2\".\"orders->created_at\" IS NULL) OR\n    (\"aql__t2_window\".\"orders->created_at\" <= \"aql__t2\".\"orders->created_at\")\n  )\nGROUP BY\n  1\n",
    "url": "https://play.amql.org/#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"
  }
}