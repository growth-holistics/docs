export const example_1a = {
  "fields": [
    "Count Orders",
    "Count Orders Previous Year",
    "Percent Change"
  ],
  "records": [
    [
      "408",
      "1102",
      "-0.62976406533575317604"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  measures {\n    orders.count_orders,\n    orders.count_orders_previous_year,\n    orders.percent_change_previous_year\n  }\n  filters {\n    orders.created_at matches @(last year)\n  }\n}",
    "executed_sql": "WITH \"aql__t2\" AS (\n  SELECT\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2024-01-01T00:00:00.000+07:00' AS timestamptz ))\n), \"aql__t3\" AS (\n  SELECT\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= (((CAST ( CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz ) AS timestamptz )) AT TIME ZONE 'Asia/Saigon' + ((-1) * INTERVAL '1 year'))) AT TIME ZONE 'Asia/Saigon') AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < (((CAST ( CAST ( '2024-01-01T00:00:00.000+07:00' AS timestamptz ) AS timestamptz )) AT TIME ZONE 'Asia/Saigon' + ((-1) * INTERVAL '1 year'))) AT TIME ZONE 'Asia/Saigon')\n)\nSELECT\n  \"aql__t2\".\"count_orders->id\" AS \"orders->count_orders\",\n  \"aql__t3\".\"count_orders->id\" AS \"orders->count_orders_previous_year\",\n  (((\"aql__t2\".\"count_orders->id\" - \"aql__t3\".\"count_orders->id\") * 1.0) / \"aql__t3\".\"count_orders->id\") AS \"orders->percent_change_previous_year\"\nFROM\n  \"aql__t2\"\n  CROSS JOIN \"aql__t3\"\n",
    "url": "https://play.amql.org/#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"
  }
} 

export const example_1b = {
  "fields": [
    "Continent",
    "Count Orders",
    "Count Orders Previous Year",
    "Percent Change"
  ],
  "records": [
    [
      "America",
      "43",
      "129",
      "-0.66666666666666666667"
    ],
    [
      "Australia",
      "52",
      "119",
      "-0.56302521008403361345"
    ],
    [
      "Asia",
      "170",
      "516",
      "-0.67054263565891472868"
    ],
    [
      "Europe",
      "143",
      "338",
      "-0.57692307692307692308"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    countries.continent_name\n  }\n\n  measures {\n    orders.count_orders,\n    orders.count_orders_previous_year,\n    orders.percent_change_previous_year\n  }\n  filters {\n    orders.created_at matches @(last year)\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    \"countries\".\"continent_name\" AS \"countries->continent_name\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n    LEFT JOIN \"demo\".\"cities\" \"cities\" ON \"users\".\"city_id\" = \"cities\".\"id\"\n    LEFT JOIN \"demo\".\"countries\" \"countries\" ON \"cities\".\"country_code\" = \"countries\".\"code\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2024-01-01T00:00:00.000+07:00' AS timestamptz ))\n  GROUP BY\n    1\n), \"aql__t3\" AS (\n  SELECT\n    \"countries\".\"continent_name\" AS \"countries->continent_name\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n    LEFT JOIN \"demo\".\"cities\" \"cities\" ON \"users\".\"city_id\" = \"cities\".\"id\"\n    LEFT JOIN \"demo\".\"countries\" \"countries\" ON \"cities\".\"country_code\" = \"countries\".\"code\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= (((CAST ( CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz ) AS timestamptz )) AT TIME ZONE 'Asia/Saigon' + ((-1) * INTERVAL '1 year'))) AT TIME ZONE 'Asia/Saigon') AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < (((CAST ( CAST ( '2024-01-01T00:00:00.000+07:00' AS timestamptz ) AS timestamptz )) AT TIME ZONE 'Asia/Saigon' + ((-1) * INTERVAL '1 year'))) AT TIME ZONE 'Asia/Saigon')\n  GROUP BY\n    1\n)\nSELECT\n  COALESCE(\"aql__t1\".\"countries->continent_name\", \"aql__t3\".\"countries->continent_name\") AS \"countries->continent_name\",\n  MAX(\"aql__t1\".\"count_orders->id\") AS \"orders->count_orders\",\n  MAX(\"aql__t3\".\"count_orders->id\") AS \"orders->count_orders_previous_year\",\n  MAX((((\"aql__t1\".\"count_orders->id\" - \"aql__t3\".\"count_orders->id\") * 1.0) / \"aql__t3\".\"count_orders->id\")) AS \"orders->percent_change_previous_year\"\nFROM\n  \"aql__t1\"\n  FULL JOIN \"aql__t3\" ON \"aql__t1\".\"countries->continent_name\" = \"aql__t3\".\"countries->continent_name\"\nGROUP BY\n  1\nHAVING\n  (MAX(\"aql__t1\".\"count_orders->id\") IS NOT NULL) OR\n  (MAX(\"aql__t3\".\"count_orders->id\") IS NOT NULL) OR\n  (MAX((((\"aql__t1\".\"count_orders->id\" - \"aql__t3\".\"count_orders->id\") * 1.0) / \"aql__t3\".\"count_orders->id\")) IS NOT NULL)\n",
    "url": "https://play.amql.org/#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"
  }
}


export const example_2a = {
  "fields": [
    "Count Orders Last Year",
    "Count Orders 2022",
    "Percent Change"
  ],
  "records": [
    [
      "408",
      "1102",
      "-0.62976406533575317604"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  measures {\n    orders.count_orders_last_year,\n    orders.count_orders_2022,\n    orders.percent_change_2022_this_year\n  }\n}",
    "executed_sql": "WITH \"aql__t2\" AS (\n  SELECT\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2024-01-01T00:00:00.000+07:00' AS timestamptz ))\n), \"aql__t3\" AS (\n  SELECT\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2022-01-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz ))\n)\nSELECT\n  \"aql__t2\".\"count_orders->id\" AS \"orders->count_orders_last_year\",\n  \"aql__t3\".\"count_orders->id\" AS \"orders->count_orders_2022\",\n  (((\"aql__t2\".\"count_orders->id\" - \"aql__t3\".\"count_orders->id\") * 1.0) / \"aql__t3\".\"count_orders->id\") AS \"orders->percent_change_2022_this_year\"\nFROM\n  \"aql__t2\"\n  CROSS JOIN \"aql__t3\"\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example_2b = {
  "fields": [
    "Continent Name",
    "Count Orders Last Year",
    "Count Orders 2022",
    "Percent Change"
  ],
  "records": [
    [
      "America",
      "43",
      "129",
      "-0.66666666666666666667"
    ],
    [
      "Australia",
      "52",
      "119",
      "-0.56302521008403361345"
    ],
    [
      "Asia",
      "170",
      "516",
      "-0.67054263565891472868"
    ],
    [
      "Europe",
      "143",
      "338",
      "-0.57692307692307692308"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    countries.continent_name\n  }\n  measures {\n    orders.count_orders_last_year,\n    orders.count_orders_2022,\n    orders.percent_change_2022_this_year\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    \"countries\".\"continent_name\" AS \"countries->continent_name\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n    LEFT JOIN \"demo\".\"cities\" \"cities\" ON \"users\".\"city_id\" = \"cities\".\"id\"\n    LEFT JOIN \"demo\".\"countries\" \"countries\" ON \"cities\".\"country_code\" = \"countries\".\"code\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2024-01-01T00:00:00.000+07:00' AS timestamptz ))\n  GROUP BY\n    1\n), \"aql__t3\" AS (\n  SELECT\n    \"countries\".\"continent_name\" AS \"countries->continent_name\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n    LEFT JOIN \"demo\".\"cities\" \"cities\" ON \"users\".\"city_id\" = \"cities\".\"id\"\n    LEFT JOIN \"demo\".\"countries\" \"countries\" ON \"cities\".\"country_code\" = \"countries\".\"code\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2022-01-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz ))\n  GROUP BY\n    1\n)\nSELECT\n  COALESCE(\"aql__t1\".\"countries->continent_name\", \"aql__t3\".\"countries->continent_name\") AS \"countries->continent_name\",\n  MAX(\"aql__t1\".\"count_orders->id\") AS \"orders->count_orders_last_year\",\n  MAX(\"aql__t3\".\"count_orders->id\") AS \"orders->count_orders_2022\",\n  MAX((((\"aql__t1\".\"count_orders->id\" - \"aql__t3\".\"count_orders->id\") * 1.0) / \"aql__t3\".\"count_orders->id\")) AS \"orders->percent_change_2022_this_year\"\nFROM\n  \"aql__t1\"\n  FULL JOIN \"aql__t3\" ON \"aql__t1\".\"countries->continent_name\" = \"aql__t3\".\"countries->continent_name\"\nGROUP BY\n  1\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example_3a = {
  "fields": [
    "Count Orders",
    "Count Orders Holiday 2022",
    "Percent Difference"
  ],
  "records": [
    [
      "76",
      "175",
      "0.43428571428571428571"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  measures {\n    orders.count_orders,\n    orders.count_orders_holiday_season_2022,\n    orders.percent_difference_to_holiday_2022\n  }\n  filters {\n    orders.created_at matches @(last month)\n  }\n}",
    "executed_sql": "WITH \"aql__t2\" AS (\n  SELECT\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2023-03-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2024-02-01T00:00:00.000+07:00' AS timestamptz ))\n), \"aql__t3\" AS (\n  SELECT\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2022-07-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2022-09-02T00:00:00.000+07:00' AS timestamptz ))\n)\nSELECT\n  \"aql__t2\".\"count_orders->id\" AS \"orders->count_orders\",\n  \"aql__t3\".\"count_orders->id\" AS \"orders->count_orders_holiday_season_2022\",\n  ((\"aql__t2\".\"count_orders->id\" * 1.0) / \"aql__t3\".\"count_orders->id\") AS \"orders->percent_difference_to_holiday_2022\"\nFROM\n  \"aql__t2\"\n  CROSS JOIN \"aql__t3\"\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example_3b = {
  "fields": [
    "Continent Name",
    "Count Orders",
    "Count Orders Holiday 2022",
    "Percent Difference"
  ],
  "records": [
    [
      "America",
      "7",
      "24",
      "0.29166666666666666667"
    ],
    [
      "Australia",
      "12",
      "22",
      "0.54545454545454545455"
    ],
    [
      "Asia",
      "31",
      "71",
      "0.43661971830985915493"
    ],
    [
      "Europe",
      "26",
      "58",
      "0.44827586206896551724"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    countries.continent_name\n  }\n  measures {\n    orders.count_orders,\n    orders.count_orders_holiday_season_2022,\n    orders.percent_difference_to_holiday_2022\n  }\n  filters {\n    orders.created_at matches @(last month)\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    \"countries\".\"continent_name\" AS \"countries->continent_name\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n    LEFT JOIN \"demo\".\"cities\" \"cities\" ON \"users\".\"city_id\" = \"cities\".\"id\"\n    LEFT JOIN \"demo\".\"countries\" \"countries\" ON \"cities\".\"country_code\" = \"countries\".\"code\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2023-03-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2024-02-01T00:00:00.000+07:00' AS timestamptz ))\n  GROUP BY\n    1\n), \"aql__t3\" AS (\n  SELECT\n    \"countries\".\"continent_name\" AS \"countries->continent_name\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    LEFT JOIN \"demo\".\"users\" \"users\" ON \"orders\".\"user_id\" = \"users\".\"id\"\n    LEFT JOIN \"demo\".\"cities\" \"cities\" ON \"users\".\"city_id\" = \"cities\".\"id\"\n    LEFT JOIN \"demo\".\"countries\" \"countries\" ON \"cities\".\"country_code\" = \"countries\".\"code\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2022-07-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2022-09-02T00:00:00.000+07:00' AS timestamptz ))\n  GROUP BY\n    1\n)\nSELECT\n  COALESCE(\"aql__t1\".\"countries->continent_name\", \"aql__t3\".\"countries->continent_name\") AS \"countries->continent_name\",\n  MAX(\"aql__t1\".\"count_orders->id\") AS \"orders->count_orders\",\n  MAX(\"aql__t3\".\"count_orders->id\") AS \"orders->count_orders_holiday_season_2022\",\n  MAX(((\"aql__t1\".\"count_orders->id\" * 1.0) / \"aql__t3\".\"count_orders->id\")) AS \"orders->percent_difference_to_holiday_2022\"\nFROM\n  \"aql__t1\"\n  FULL JOIN \"aql__t3\" ON \"aql__t1\".\"countries->continent_name\" = \"aql__t3\".\"countries->continent_name\"\nGROUP BY\n  1\nHAVING\n  (MAX(\"aql__t1\".\"count_orders->id\") IS NOT NULL) OR\n  (MAX(\"aql__t3\".\"count_orders->id\") IS NOT NULL) OR\n  (MAX(((\"aql__t1\".\"count_orders->id\" * 1.0) / \"aql__t3\".\"count_orders->id\")) IS NOT NULL)\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example_3c = {
  "fields": [
    "Date",
    "Count Orders",
    "Count Orders Holiday 2022",
    "Percent Difference"
  ],
  "records": [
    [
      "2022-10-01 00:00:00.000000",
      "4",
      "4",
      "1.00000000000000000000"
    ],
    [ 
      "2022-10-02 00:00:00.000000",
      "2",
      "5",
      "0.40000000000000000000"
    ],
    [
      "2022-10-03 00:00:00.000000",
      "5",
      "8",
      "0.62500000000000000000"
    ],
    [
      "2022-10-04 00:00:00.000000",
      "4",
      "4",
      "1.00000000000000000000"
    ],
    [
      "2022-10-05 00:00:00.000000",
      "2",
      "3",
      "0.66666666666666666667"
    ],
    [
      "2022-10-06 00:00:00.000000",
      "6",
      "5",
      "1.2000000000000000"
    ],
    [
      "2022-10-07 00:00:00.000000",
      "1",
      "2",
      "0.50000000000000000000"
    ],
    [
      "2022-10-08 00:00:00.000000",
      "2",
      "7",
      "0.28571428571428571429"
    ],
    [
      "2022-10-09 00:00:00.000000",
      null,
      "4",
      null
    ],
    [
      "2022-10-10 00:00:00.000000",
      "2",
      "4",
      "0.50000000000000000000"
    ],
    [
      "2022-10-11 00:00:00.000000",
      "4",
      "6",
      "0.66666666666666666667"
    ],
    [
      "2022-10-12 00:00:00.000000",
      "1",
      "7",
      "0.14285714285714285714"
    ],
    [
      "2022-10-13 00:00:00.000000",
      "4",
      "7",
      "0.57142857142857142857"
    ],
    [
      "2022-10-14 00:00:00.000000",
      "12",
      "5",
      "2.4000000000000000"
    ],
    [
      "2022-10-15 00:00:00.000000",
      "5",
      "3",
      "1.6666666666666667"
    ],
    [
      "2022-10-16 00:00:00.000000",
      "2",
      "2",
      "1.00000000000000000000"
    ],
    [
      "2022-10-17 00:00:00.000000",
      "3",
      "6",
      "0.50000000000000000000"
    ],
    [
      "2022-10-18 00:00:00.000000",
      null,
      "6",
      null
    ],
    [
      "2022-10-19 00:00:00.000000",
      "4",
      "5",
      "0.80000000000000000000"
    ],
    [
      "2022-10-20 00:00:00.000000",
      "3",
      "6",
      "0.50000000000000000000"
    ],
    [
      "2022-10-21 00:00:00.000000",
      "4",
      "2",
      "2.0000000000000000"
    ],
    [
      "2022-10-22 00:00:00.000000",
      "6",
      "3",
      "2.0000000000000000"
    ],
    [
      "2022-10-23 00:00:00.000000",
      "3",
      "5",
      "0.60000000000000000000"
    ],
    [
      "2022-10-24 00:00:00.000000",
      "4",
      "3",
      "1.3333333333333333"
    ],
    [
      "2022-10-25 00:00:00.000000",
      "2",
      null,
      null
    ],
    [
      "2022-10-26 00:00:00.000000",
      "2",
      "5",
      "0.40000000000000000000"
    ],
    [
      "2022-10-27 00:00:00.000000",
      "4",
      "2",
      "2.0000000000000000"
    ],
    [
      "2022-10-28 00:00:00.000000",
      "3",
      "4",
      "0.75000000000000000000"
    ],
    [
      "2022-10-29 00:00:00.000000",
      "5",
      "6",
      "0.83333333333333333333"
    ],
    [
      "2022-10-30 00:00:00.000000",
      "1",
      "4",
      "0.25000000000000000000"
    ],
    [
      "2022-10-31 00:00:00.000000",
      "3",
      "8",
      "0.37500000000000000000"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    orders.created_at | day()\n  }\n  measures {\n    orders.count_orders,\n    orders.count_orders_holiday_season_2022,\n    orders.percent_difference_to_holiday_2022\n  }\n  filters {\n    orders.created_at matches @(last month)\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    (DATE_TRUNC ( 'day', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->day\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2022-10-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2022-11-01T00:00:00.000+07:00' AS timestamptz ))\n  GROUP BY\n    1\n), \"aql__t4\" AS (\n  SELECT\n    MIN((DATE_TRUNC ( 'day', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon') AS \"orders->created_at\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2022-10-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2022-11-01T00:00:00.000+07:00' AS timestamptz ))\n), \"aql__t3\" AS (\n  SELECT\n    ((CAST ( (DATE_TRUNC ( 'day', (CAST ( \"aql__t4\".\"orders->created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS timestamptz )) AT TIME ZONE 'Asia/Saigon' + ((EXTRACT(day from ((DATE_TRUNC ( 'day', (CAST ( (DATE_TRUNC ( 'day', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) - (DATE_TRUNC ( 'day', CAST ( '2022-12-01' AS date ) ))))) * INTERVAL '1 day')) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->day\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n    CROSS JOIN \"aql__t4\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2022-12-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz ))\n  GROUP BY\n    1\n)\nSELECT\n  TO_CHAR((CAST ( COALESCE(\"aql__t1\".\"orders->created_at->day\", \"aql__t3\".\"orders->created_at->day\") AS timestamptz )) AT TIME ZONE 'Asia/Saigon', 'YYYY-MM-DD HH24:MI:SS.US') AS \"orders->created_at->day\",\n  MAX(\"aql__t1\".\"count_orders->id\") AS \"orders->count_orders\",\n  MAX(\"aql__t3\".\"count_orders->id\") AS \"orders->count_orders_holiday_season_2022\",\n  MAX(((\"aql__t1\".\"count_orders->id\" * 1.0) / \"aql__t3\".\"count_orders->id\")) AS \"orders->percent_difference_to_holiday_2022\"\nFROM\n  \"aql__t1\"\n  FULL JOIN \"aql__t3\" ON \"aql__t1\".\"orders->created_at->day\" = \"aql__t3\".\"orders->created_at->day\"\nGROUP BY\n  1\nHAVING\n  (MAX(\"aql__t1\".\"count_orders->id\") IS NOT NULL) OR\n  (MAX(\"aql__t3\".\"count_orders->id\") IS NOT NULL) OR\n  (MAX(((\"aql__t1\".\"count_orders->id\" * 1.0) / \"aql__t3\".\"count_orders->id\")) IS NOT NULL)\n",
    "url": "https://play.amql.org/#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"
  }
}



export const example_4a = {
  "fields": [
    "Month",
    "Count Orders",
    "Count Orders Holiday 2022",
    "Percent Difference"
  ],
  "records": [
    [
      "2022-01-01 00:00:00.000000",
      "58",
      "141",
      "0.41134751773049645390"
    ],
    [
      "2022-02-01 00:00:00.000000",
      "52",
      "141",
      "0.36879432624113475177"
    ],
    [
      "2022-03-01 00:00:00.000000",
      "63",
      "141",
      "0.44680851063829787234"
    ],
    [
      "2022-04-01 00:00:00.000000",
      "92",
      "141",
      "0.65248226950354609929"
    ],
    [
      "2022-05-01 00:00:00.000000",
      "86",
      "141",
      "0.60992907801418439716"
    ],
    [
      "2022-06-01 00:00:00.000000",
      "92",
      "141",
      "0.65248226950354609929"
    ],
    [
      "2022-07-01 00:00:00.000000",
      "98",
      "141",
      "0.69503546099290780142"
    ],
    [
      "2022-08-01 00:00:00.000000",
      "77",
      "141",
      "0.54609929078014184397"
    ],
    [
      "2022-09-01 00:00:00.000000",
      "103",
      "141",
      "0.73049645390070921986"
    ],
    [
      "2022-10-01 00:00:00.000000",
      "103",
      "141",
      "0.73049645390070921986"
    ],
    [
      "2022-11-01 00:00:00.000000",
      "137",
      "141",
      "0.97163120567375886525"
    ],
    [
      "2022-12-01 00:00:00.000000",
      "141",
      "141",
      "1.00000000000000000000"
    ],
    [
      "2023-01-01 00:00:00.000000",
      "171",
      "141",
      "1.2127659574468085"
    ],
    [
      "2023-02-01 00:00:00.000000",
      "161",
      "141",
      "1.1418439716312057"
    ],
    [
      "2023-03-01 00:00:00.000000",
      "76",
      "141",
      "0.53900709219858156028"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    orders.created_at | month()\n  }\n  measures {\n    orders.count_orders,\n    orders.count_orders_fixed_holiday_season_2022,\n    orders.percent_difference_fixed_holiday_season_2022\n  }\n  filters {\n    orders.created_at matches @(last 2 years)\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    (DATE_TRUNC ( 'month', (CAST ( \"orders\".\"created_at\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon' )) AT TIME ZONE 'Asia/Saigon' AS \"orders->created_at->month\",\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2022-01-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2024-01-01T00:00:00.000+07:00' AS timestamptz ))\n  GROUP BY\n    1\n), \"aql__t3\" AS (\n  SELECT\n    COUNT(\"orders\".\"id\") AS \"count_orders->id\"\n  FROM\n    \"demo\".\"orders\" \"orders\"\n  WHERE\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) >= CAST ( '2022-12-01T00:00:00.000+07:00' AS timestamptz )) AND\n    (CAST ( \"orders\".\"created_at\" AS timestamptz ) < CAST ( '2023-01-01T00:00:00.000+07:00' AS timestamptz ))\n)\nSELECT\n  TO_CHAR((CAST ( \"aql__t1\".\"orders->created_at->month\" AS timestamptz )) AT TIME ZONE 'Asia/Saigon', 'YYYY-MM-DD HH24:MI:SS.US') AS \"orders->created_at->month\",\n  \"aql__t1\".\"count_orders->id\" AS \"orders->count_orders\",\n  \"aql__t3\".\"count_orders->id\" AS \"orders->count_orders_fixed_holiday_season_2022\",\n  (\"aql__t1\".\"count_orders->id\" * 1.0) / NULLIF(\"aql__t3\".\"count_orders->id\", 0) AS \"orders->percent_difference_fixed_holiday_season_2022\"\nFROM\n  \"aql__t1\"\n  CROSS JOIN \"aql__t3\"\nWHERE\n  (\"aql__t1\".\"count_orders->id\" IS NOT NULL) OR\n  (\"aql__t3\".\"count_orders->id\" IS NOT NULL) OR\n  ((\"aql__t1\".\"count_orders->id\" * 1.0) / NULLIF(\"aql__t3\".\"count_orders->id\", 0) IS NOT NULL)\n",
    "url": "https://play.amql.org/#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"
  }
}