export const example1 = {
  fields: ["users->gender", "users->age_group", "count_orders->id", "_rank"],
  records: [
    ["f", "Young Adult", "743", "1"],
    ["f", "Teen", "640", "2"],
    ["m", "Young Adult", "356", "3"],
    ["m", "Teen", "286", "4"],
    ["f", "Mature", "50", "5"],
    ["m", "Mature", "24", "6"],
  ],
  metadata: {
    aql: "explore {\n  dimensions {\n    users.gender, users.age_group\n  }\n  measures {\n    count(orders.id),\n    _rank: rank(order: count(orders.id) | desc())\n  }\n}",
    executed_sql:
      'WITH "aql__t1" AS (\n  SELECT\n    "users"."gender" AS "users->gender",\n    (case\n    when extract(year from age("users"."birth_date")) > 60 then \'Old\'\n    when extract(year from age("users"."birth_date")) > 30 then \'Mature\'\n    when extract(year from age("users"."birth_date")) > 19 then \'Young Adult\'\n    when extract(year from age("users"."birth_date")) > 13 then \'Teen\'\n    else \'Child\'\n    end) AS "users->age_group",\n    COUNT("orders"."id") AS "count_orders->id"\n  FROM\n    "demo"."orders" "orders"\n    LEFT JOIN "demo"."users" "users" ON "orders"."user_id" = "users"."id"\n  GROUP BY\n    1,\n    2\n)\nSELECT\n  "aql__t1"."users->gender" AS "users->gender",\n  "aql__t1"."users->age_group" AS "users->age_group",\n  "aql__t1"."count_orders->id" AS "count_orders->id",\n  RANK() OVER ( ORDER BY "aql__t1"."count_orders->id" DESC) AS "_rank"\nFROM\n  "aql__t1"\n',
    url: "https://play.amql.org/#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",
  },
};

export const example2 = {
  fields: ["users->gender", "users->age_group", "count_orders->id", "_rank"],
  records: [
    ["f", "Young Adult", "743", "1"],
    ["f", "Teen", "640", "2"],
    ["f", "Mature", "50", "3"],
    ["m", "Young Adult", "356", "1"],
    ["m", "Teen", "286", "2"],
    ["m", "Mature", "24", "3"],
  ],
  metadata: {
    aql: "explore {\n  dimensions {\n    users.gender, users.age_group\n  }\n  measures {\n    count(orders.id),\n    _rank: rank(order: count(orders.id) | desc(), partition: users.gender)\n  }\n}",
    executed_sql:
      'WITH "aql__t1" AS (\n  SELECT\n    "users"."gender" AS "users->gender",\n    (case\n    when extract(year from age("users"."birth_date")) > 60 then \'Old\'\n    when extract(year from age("users"."birth_date")) > 30 then \'Mature\'\n    when extract(year from age("users"."birth_date")) > 19 then \'Young Adult\'\n    when extract(year from age("users"."birth_date")) > 13 then \'Teen\'\n    else \'Child\'\n    end) AS "users->age_group",\n    COUNT("orders"."id") AS "count_orders->id"\n  FROM\n    "demo"."orders" "orders"\n    LEFT JOIN "demo"."users" "users" ON "orders"."user_id" = "users"."id"\n  GROUP BY\n    1,\n    2\n)\nSELECT\n  "aql__t1"."users->gender" AS "users->gender",\n  "aql__t1"."users->age_group" AS "users->age_group",\n  "aql__t1"."count_orders->id" AS "count_orders->id",\n  RANK() OVER (PARTITION BY "aql__t1"."users->gender" ORDER BY "aql__t1"."count_orders->id" DESC) AS "_rank"\nFROM\n  "aql__t1"\n',
    url: "https://play.amql.org/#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",
  },
};

export const example3 = {
  "fields": [
    "users->age",
    "users->ranking_by_age"
  ],
  "records": [
    [
      "23",
      "399"
    ],
    [
      "39",
      "2"
    ],
    [
      "26",
      "201"
    ],
    [
      "34",
      "22"
    ],
    [
      "22",
      "505"
    ],
    [
      "19",
      "963"
    ],
    [
      "37",
      "6"
    ],
    [
      "33",
      "27"
    ],
    [
      "31",
      "51"
    ],
    [
      "27",
      "160"
    ],
    [
      "20",
      "775"
    ],
    [
      "21",
      "623"
    ],
    [
      "18",
      "1165"
    ],
    [
      "24",
      "310"
    ],
    [
      "16",
      "1634"
    ],
    [
      "36",
      "10"
    ],
    [
      "38",
      "4"
    ],
    [
      "32",
      "38"
    ],
    [
      "25",
      "247"
    ],
    [
      "17",
      "1398"
    ],
    [
      "40",
      "1"
    ],
    [
      "28",
      "114"
    ],
    [
      "35",
      "15"
    ],
    [
      "29",
      "83"
    ],
    [
      "30",
      "68"
    ]
  ],
  "metadata": {
    "aql": "explore {\n  dimensions {\n    users.age,\n    users.ranking_by_age\n  }\n}",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    extract(year from age(\"users\".\"birth_date\")) AS \"age\",\n    \"users\".\"birth_date\" AS \"birth_date\",\n    RANK() OVER ( ORDER BY extract(year from age(\"users\".\"birth_date\")) DESC) AS \"ranking_by_age\"\n  FROM\n    \"demo\".\"users\" \"users\"\n)\nSELECT\n  \"users\".\"age\" AS \"users->age\",\n  \"users\".\"ranking_by_age\" AS \"users->ranking_by_age\"\nFROM\n  \"aql__t1\" \"users\"\nGROUP BY\n  1,\n  2\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example4 = {
  "fields": [
    "users->full_name",
    "_rank"
  ],
  "records": [
    [
      "Bacolor Hong",
      "1"
    ],
    [
      "Vea Maybelle",
      "1"
    ],
    [
      "Beattie Chana",
      "1"
    ],
    [
      "Tudman Kelly",
      "1"
    ],
    [
      "Paplow Dino",
      "1"
    ],
    [
      "Schepp Guan",
      "1"
    ],
    [
      "Sinkovich Tyron",
      "1"
    ],
    [
      "Westler Mark",
      "1"
    ],
    [
      "Goldberg Hermila",
      "1"
    ],
    [
      "Chatagnier Sondra",
      "1"
    ],
    [
      "Stepney Vuong",
      "1"
    ],
    [
      "Balcerzak Syed",
      "1"
    ],
    [
      "Madsen Gomez",
      "1"
    ],
    [
      "Vankammen Tressa",
      "1"
    ],
    [
      "Floras Milissa",
      "1"
    ],
    [
      "Olkowski Easter",
      "1"
    ],
    [
      "Gunsolus Sabra",
      "1"
    ],
    [
      "Leas Deb",
      "1"
    ],
    [
      "Carlone Saito",
      "1"
    ],
    [
      "Baptista Cherie",
      "1"
    ],
    [
      "Lieser Seki",
      "1"
    ],
    [
      "Miss Brice",
      "1"
    ],
    [
      "Doyer Bishop",
      "1"
    ],
    [
      "Nevala Hang",
      "1"
    ],
    [
      "Muszynski Sheilah",
      "1"
    ],
    [
      "Malatesta Kubo",
      "1"
    ],
    [
      "Villenas Willard",
      "1"
    ],
    [
      "Danser Raguel",
      "1"
    ],
    [
      "Houseman Verda",
      "1"
    ],
    [
      "Kuney Jerilyn",
      "1"
    ],
    [
      "Anecelle Roland",
      "1"
    ],
    [
      "Bauknight Mai",
      "1"
    ],
    [
      "Frericks Takagi",
      "1"
    ],
    [
      "Noonkester Pacheco",
      "1"
    ],
    [
      "Friess Euna",
      "1"
    ],
    [
      "Zakutney Hermelinda",
      "1"
    ],
    [
      "Burchill Elliott",
      "1"
    ],
    [
      "Dooney Odelia",
      "1"
    ],
    [
      "Zawislak Narayan",
      "1"
    ],
    [
      "Kernighan Angel",
      "1"
    ],
    [
      "Muschaweck Hannelore",
      "1"
    ],
    [
      "Castellaneta Arnold",
      "1"
    ],
    [
      "Shannonhouse Renae",
      "1"
    ],
    [
      "Plott Rose",
      "1"
    ],
    [
      "Kuechler Nelle",
      "1"
    ],
    [
      "Gurrero Kawashima",
      "1"
    ],
    [
      "Corigliano Josphine",
      "1"
    ],
    [
      "Fauske Matsuura",
      "1"
    ],
    [
      "Borsh Carmella",
      "1"
    ],
    [
      "Rout Pablo",
      "1"
    ],
    [
      "Berray Darrel",
      "1"
    ],
    [
      "Treglia Melissia",
      "1"
    ],
    [
      "Lanter Gilbert",
      "1"
    ],
    [
      "Venskoske Julietta",
      "1"
    ],
    [
      "Gulisano Brady",
      "1"
    ],
    [
      "Leighty Kelley",
      "1"
    ],
    [
      "Vandale Maggie",
      "1"
    ],
    [
      "Werderman Florene",
      "1"
    ],
    [
      "Dolinsky Eugena",
      "1"
    ],
    [
      "Ped Emmett",
      "1"
    ],
    [
      "Whitehill Mui",
      "1"
    ],
    [
      "Ruple Evelia",
      "1"
    ],
    [
      "Sulloway Cammie",
      "1"
    ],
    [
      "Prieur Nick",
      "1"
    ],
    [
      "Goetze Allison",
      "1"
    ],
    [
      "Bonnet Otilia",
      "1"
    ],
    [
      "Drey Elfreda",
      "1"
    ],
    [
      "Coggeshall Prom",
      "1"
    ],
    [
      "Birdsey Choudhry",
      "1"
    ],
    [
      "Aldape Courtney",
      "1"
    ],
    [
      "Raisley Petrina",
      "1"
    ],
    [
      "Pentek Reina",
      "1"
    ],
    [
      "Mizwicki Genevie",
      "1"
    ],
    [
      "Kunimitsu Daniel",
      "1"
    ],
    [
      "Shollenbarger Cruz",
      "1"
    ],
    [
      "Liebler Chawla",
      "1"
    ],
    [
      "Lehrer Margarito",
      "1"
    ]
  ],
  "metadata": {
    "aql": "users \n| select(users.full_name, _rank: rank(order: users.age))\n| filter(_rank == 1)",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    \"users\".\"full_name\" AS \"users->full_name\",\n    RANK() OVER ( ORDER BY extract(year from age(\"users\".\"birth_date\")) ASC) AS \"_rank\"\n  FROM\n    \"demo\".\"users\" \"users\"\n)\nSELECT\n  \"aql__t1\".\"users->full_name\" AS \"users->full_name\",\n  \"aql__t1\".\"_rank\" AS \"_rank\"\nFROM\n  \"aql__t1\"\nWHERE\n  \"aql__t1\".\"_rank\" = 1\n",
    "url": "https://play.amql.org/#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"
  }
}
