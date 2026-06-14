export const example1 = {
  "fields": [
    "orders->created_at->month",
    "cancelled_orders_pct",
    "_past_3_months_cancelled_rate"
  ],
  "records": [
    [
      "2020-02-01 00:00:00.000000",
      "50.0000000000000000",
      "50.0000000000000000"
    ],
    [
      "2020-03-01 00:00:00.000000",
      "33.3333333333333333",
      "41.6666666666666667"
    ],
    [
      "2020-04-01 00:00:00.000000",
      "14.2857142857142857",
      "31.5789473684210526"
    ],
    [
      "2020-05-01 00:00:00.000000",
      "0.00000000000000000000",
      "18.7500000000000000"
    ],
    [
      "2020-06-01 00:00:00.000000",
      "40.0000000000000000",
      "20.0000000000000000"
    ],
    [
      "2020-07-01 00:00:00.000000",
      "18.1818181818181818",
      "21.0526315789473684"
    ],
    [
      "2020-08-01 00:00:00.000000",
      "25.0000000000000000",
      "25.0000000000000000"
    ],
    [
      "2020-09-01 00:00:00.000000",
      "14.2857142857142857",
      "18.1818181818181818"
    ],
    [
      "2020-10-01 00:00:00.000000",
      "9.0909090909090909",
      "13.6363636363636364"
    ],
    [
      "2020-11-01 00:00:00.000000",
      "24.0000000000000000",
      "18.6046511627906977"
    ],
    [
      "2020-12-01 00:00:00.000000",
      "25.0000000000000000",
      "21.4285714285714286"
    ],
    [
      "2021-01-01 00:00:00.000000",
      "32.1428571428571429",
      "27.3972602739726027"
    ],
    [
      "2021-02-01 00:00:00.000000",
      "20.8333333333333333",
      "26.3888888888888889"
    ],
    [
      "2021-03-01 00:00:00.000000",
      "9.5238095238095238",
      "19.1489361702127660"
    ],
    [
      "2021-04-01 00:00:00.000000",
      "30.7692307692307692",
      "20.0000000000000000"
    ],
    [
      "2021-05-01 00:00:00.000000",
      "12.5000000000000000",
      "16.7883211678832117"
    ],
    [
      "2021-06-01 00:00:00.000000",
      "31.1111111111111111",
      "23.5714285714285714"
    ],
    [
      "2021-07-01 00:00:00.000000",
      "14.2857142857142857",
      "18.4713375796178344"
    ],
    [
      "2021-08-01 00:00:00.000000",
      "35.5932203389830508",
      "26.8750000000000000"
    ],
    [
      "2021-09-01 00:00:00.000000",
      "16.0000000000000000",
      "23.5714285714285714"
    ],
    [
      "2021-10-01 00:00:00.000000",
      "6.6666666666666667",
      "23.6842105263157895"
    ],
    [
      "2021-11-01 00:00:00.000000",
      "36.6666666666666667",
      "20.0000000000000000"
    ],
    [
      "2021-12-01 00:00:00.000000",
      "30.0000000000000000",
      "25.4545454545454545"
    ],
    [
      "2022-01-01 00:00:00.000000",
      "24.1379310344827586",
      "28.9855072463768116"
    ],
    [
      "2022-02-01 00:00:00.000000",
      "17.3076923076923077",
      "23.7500000000000000"
    ],
    [
      "2022-03-01 00:00:00.000000",
      "22.2222222222222222",
      "21.3872832369942197"
    ],
    [
      "2022-04-01 00:00:00.000000",
      "23.9130434782608696",
      "21.7391304347826087"
    ],
    [
      "2022-05-01 00:00:00.000000",
      "34.8837209302325581",
      "27.3858921161825726"
    ],
    [
      "2022-06-01 00:00:00.000000",
      "30.4347826086956522",
      "29.6296296296296296"
    ],
    [
      "2022-07-01 00:00:00.000000",
      "21.4285714285714286",
      "28.6231884057971014"
    ],
    [
      "2022-08-01 00:00:00.000000",
      "27.2727272727272727",
      "26.2172284644194757"
    ],
    [
      "2022-09-01 00:00:00.000000",
      "24.2718446601941748",
      "24.1007194244604317"
    ],
    [
      "2022-10-01 00:00:00.000000",
      "20.3883495145631068",
      "23.6749116607773852"
    ],
    [
      "2022-11-01 00:00:00.000000",
      "19.7080291970802920",
      "21.2827988338192420"
    ],
    [
      "2022-12-01 00:00:00.000000",
      "26.2411347517730496",
      "22.3097112860892388"
    ],
    [
      "2023-01-01 00:00:00.000000",
      "24.5614035087719298",
      "23.6080178173719376"
    ],
    [
      "2023-02-01 00:00:00.000000",
      "18.6335403726708075",
      "23.0443974630021142"
    ],
    [
      "2023-03-01 00:00:00.000000",
      "23.6842105263157895",
      "22.0588235294117647"
    ]
  ],
  "metadata": {
    "aql": "metric cancelled_orders_pct = \n  count_if(orders, orders.status == 'cancelled') * 100.0 / count(orders.id);\nexplore {\n  dimensions {\n    orders.created_at | month()\n  }\n  measures {\n    cancelled_orders_pct: cancelled_orders_pct,\n    _past_3_months_cancelled_rate: \n      cancelled_orders_pct | trailing_period(orders.created_at, interval(3 months))\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    (DATE_TRUNC ( 'month', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->month\",\n    SUM(CASE\n    WHEN (\"orders\".\"status\" = 'cancelled') THEN 1\n    ELSE 0\n    END) AS \"sum_79e42\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  GROUP BY\n    1\n), \"aql__t4\" AS (\n  SELECT\n    (DATE_TRUNC ( 'month', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->month\",\n    SUM(CASE\n    WHEN (\"orders\".\"status\" = 'cancelled') THEN 1\n    ELSE 0\n    END) AS \"sum_79e42\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  GROUP BY\n    1\n), \"aql__t5\" AS (\n  SELECT\n    \"aql__t4\".\"orders->created_at->month\" AS \"orders->created_at->month\",\n    SUM(\"aql__t4_window\".\"sum_79e42\") AS \"sum_79e42\"\n  FROM\n    \"aql__t4\" \"aql__t4_window\"\n    INNER JOIN \"aql__t4\" ON (\"aql__t4_window\".\"orders->created_at->month\" <= \"aql__t4\".\"orders->created_at->month\") AND\n    (\"aql__t4_window\".\"orders->created_at->month\" > ((((CAST ( \"aql__t4\".\"orders->created_at->month\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon') + ((-3) * INTERVAL '1 month'))) AT TIME ZONE 'Asia/Saigon')\n  GROUP BY\n    1\n), \"aql__t6\" AS (\n  SELECT\n    (DATE_TRUNC ( 'month', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->month\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  GROUP BY\n    1\n), \"aql__t7\" AS (\n  SELECT\n    \"aql__t6\".\"orders->created_at->month\" AS \"orders->created_at->month\",\n    SUM(\"aql__t6_window\".\"count_orders->id\") AS \"count_orders->id\"\n  FROM\n    \"aql__t6\" \"aql__t6_window\"\n    INNER JOIN \"aql__t6\" ON (\"aql__t6_window\".\"orders->created_at->month\" <= \"aql__t6\".\"orders->created_at->month\") AND\n    (\"aql__t6_window\".\"orders->created_at->month\" > ((((CAST ( \"aql__t6\".\"orders->created_at->month\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon') + ((-3) * INTERVAL '1 month'))) AT TIME ZONE 'Asia/Saigon')\n  GROUP BY\n    1\n)\nSELECT\n  TO_CHAR((CAST ( COALESCE(\"aql__t1\".\"orders->created_at->month\", \"aql__t5\".\"orders->created_at->month\", \"aql__t7\".\"orders->created_at->month\") AS timestamptz )) AT TIME ZONE 'Asia/Saigon', 'YYYY-MM-DD HH24:MI:SS.US') AS \"orders->created_at->month\",\n  ((MAX(\"aql__t1\".\"sum_79e42\") * 100.0) / MAX(\"aql__t1\".\"count_orders->id\")) AS \"cancelled_orders_pct\",\n  ((MAX(\"aql__t5\".\"sum_79e42\") * 100.0) / MAX(\"aql__t7\".\"count_orders->id\")) AS \"_past_3_months_cancelled_rate\"\nFROM\n  \"aql__t1\"\n  FULL JOIN \"aql__t5\" ON \"aql__t1\".\"orders->created_at->month\" = \"aql__t5\".\"orders->created_at->month\"\n  FULL JOIN \"aql__t7\" ON \"aql__t1\".\"orders->created_at->month\" = \"aql__t7\".\"orders->created_at->month\"\nGROUP BY\n  1\nHAVING\n  (((MAX(\"aql__t1\".\"sum_79e42\") * 100.0) / MAX(\"aql__t1\".\"count_orders->id\")) IS NOT NULL) OR\n  (((MAX(\"aql__t5\".\"sum_79e42\") * 100.0) / MAX(\"aql__t7\".\"count_orders->id\")) IS NOT NULL)\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example2 = {
  "fields": [
    "orders->created_at->month",
    "count_orders",
    "moving_3_months_avg"
  ],
  "records": [
    [
      "2020-02-01 00:00:00.000000",
      "6",
      "2.0000000000000000"
    ],
    [
      "2020-03-01 00:00:00.000000",
      "6",
      "4.0000000000000000"
    ],
    [
      "2020-04-01 00:00:00.000000",
      "7",
      "6.3333333333333333"
    ],
    [
      "2020-05-01 00:00:00.000000",
      "3",
      "5.3333333333333333"
    ],
    [
      "2020-06-01 00:00:00.000000",
      "5",
      "5.0000000000000000"
    ],
    [
      "2020-07-01 00:00:00.000000",
      "11",
      "6.3333333333333333"
    ],
    [
      "2020-08-01 00:00:00.000000",
      "4",
      "6.6666666666666667"
    ],
    [
      "2020-09-01 00:00:00.000000",
      "7",
      "7.3333333333333333"
    ],
    [
      "2020-10-01 00:00:00.000000",
      "11",
      "7.3333333333333333"
    ],
    [
      "2020-11-01 00:00:00.000000",
      "25",
      "14.3333333333333333"
    ],
    [
      "2020-12-01 00:00:00.000000",
      "20",
      "18.6666666666666667"
    ],
    [
      "2021-01-01 00:00:00.000000",
      "28",
      "24.3333333333333333"
    ],
    [
      "2021-02-01 00:00:00.000000",
      "24",
      "24.0000000000000000"
    ],
    [
      "2021-03-01 00:00:00.000000",
      "42",
      "31.3333333333333333"
    ],
    [
      "2021-04-01 00:00:00.000000",
      "39",
      "35.0000000000000000"
    ],
    [
      "2021-05-01 00:00:00.000000",
      "56",
      "45.6666666666666667"
    ],
    [
      "2021-06-01 00:00:00.000000",
      "45",
      "46.6666666666666667"
    ],
    [
      "2021-07-01 00:00:00.000000",
      "56",
      "52.3333333333333333"
    ],
    [
      "2021-08-01 00:00:00.000000",
      "59",
      "53.3333333333333333"
    ],
    [
      "2021-09-01 00:00:00.000000",
      "25",
      "46.6666666666666667"
    ],
    [
      "2021-10-01 00:00:00.000000",
      "30",
      "38.0000000000000000"
    ],
    [
      "2021-11-01 00:00:00.000000",
      "30",
      "28.3333333333333333"
    ],
    [
      "2021-12-01 00:00:00.000000",
      "50",
      "36.6666666666666667"
    ],
    [
      "2022-01-01 00:00:00.000000",
      "58",
      "46.0000000000000000"
    ],
    [
      "2022-02-01 00:00:00.000000",
      "52",
      "53.3333333333333333"
    ],
    [
      "2022-03-01 00:00:00.000000",
      "63",
      "57.6666666666666667"
    ],
    [
      "2022-04-01 00:00:00.000000",
      "92",
      "69.0000000000000000"
    ],
    [
      "2022-05-01 00:00:00.000000",
      "86",
      "80.3333333333333333"
    ],
    [
      "2022-06-01 00:00:00.000000",
      "92",
      "90.0000000000000000"
    ],
    [
      "2022-07-01 00:00:00.000000",
      "98",
      "92.0000000000000000"
    ],
    [
      "2022-08-01 00:00:00.000000",
      "77",
      "89.0000000000000000"
    ],
    [
      "2022-09-01 00:00:00.000000",
      "103",
      "92.6666666666666667"
    ],
    [
      "2022-10-01 00:00:00.000000",
      "103",
      "94.3333333333333333"
    ],
    [
      "2022-11-01 00:00:00.000000",
      "137",
      "114.3333333333333333"
    ],
    [
      "2022-12-01 00:00:00.000000",
      "141",
      "127.0000000000000000"
    ],
    [
      "2023-01-01 00:00:00.000000",
      "171",
      "149.6666666666666667"
    ],
    [
      "2023-02-01 00:00:00.000000",
      "161",
      "157.6666666666666667"
    ],
    [
      "2023-03-01 00:00:00.000000",
      "76",
      "136.0000000000000000"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    orders.created_at | month()\n  }\n  measures {\n    count_orders: count(orders.id),\n    moving_3_months_avg: \n    (count(orders.id) | trailing_period(orders.created_at, interval(3 months))) / 3\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    (DATE_TRUNC ( 'month', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->month\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  GROUP BY\n    1\n), \"aql__t3\" AS (\n  SELECT\n    (DATE_TRUNC ( 'month', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->month\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  GROUP BY\n    1\n), \"aql__t4\" AS (\n  SELECT\n    \"aql__t3\".\"orders->created_at->month\" AS \"orders->created_at->month\",\n    SUM(\"aql__t3_window\".\"count_orders->id\") AS \"count_orders->id\"\n  FROM\n    \"aql__t3\" \"aql__t3_window\"\n    INNER JOIN \"aql__t3\" ON (\"aql__t3_window\".\"orders->created_at->month\" <= \"aql__t3\".\"orders->created_at->month\") AND\n    (\"aql__t3_window\".\"orders->created_at->month\" > ((CAST ( \"aql__t3\".\"orders->created_at->month\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' + ((-3) * INTERVAL '1 month')) AT TIME ZONE 'Asia/Saigon')\n  GROUP BY\n    1\n)\nSELECT\n  TO_CHAR((CAST ( COALESCE(\"aql__t1\".\"orders->created_at->month\", \"aql__t4\".\"orders->created_at->month\") AS timestamptz )) AT TIME ZONE 'Asia/Saigon', 'YYYY-MM-DD HH24:MI:SS.US') AS \"orders->created_at->month\",\n  MAX(\"aql__t1\".\"count_orders->id\") AS \"count_orders\",\n  MAX((\"aql__t4\".\"count_orders->id\" / 3)) AS \"moving_3_months_avg\"\nFROM\n  \"aql__t1\"\n  FULL JOIN \"aql__t4\" ON \"aql__t1\".\"orders->created_at->month\" = \"aql__t4\".\"orders->created_at->month\"\nGROUP BY\n  1\nHAVING\n  (MAX(\"aql__t1\".\"count_orders->id\") IS NOT NULL) OR\n  (MAX((\"aql__t4\".\"count_orders->id\" / 3)) IS NOT NULL)\n",
    "url": "https://play.amql.org/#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"
  }
}
