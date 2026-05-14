export const example1 = {
  "fields": [
    "products->category_id",
    "products->name"
  ],
  "records": [
    [
      "16",
      "Coffee Table"
    ],
    [
      "15",
      "Single Bed"
    ],
    [
      "11",
      "LG Smart TV"
    ],
    [
      "3",
      "Samsung Tablet 2"
    ],
    [
      "8",
      "Chips 1"
    ],
    [
      "17",
      "Umbrella"
    ],
    [
      "11",
      "Panasonic Smart TV"
    ],
    [
      "10",
      "Xbox"
    ],
    [
      "2",
      "Nokia C2"
    ],
    [
      "20",
      "Adidas Shoes"
    ],
    [
      "22",
      "Gucci T-shirt"
    ],
    [
      "24",
      "Face Cleanser"
    ],
    [
      "16",
      "Sofa 2"
    ],
    [
      "3",
      "Samsung Tablet 1"
    ],
    [
      "8",
      "Chips 2. Dried Fruit"
    ],
    [
      "16",
      "TV Stand"
    ],
    [
      "20",
      "Reebox Shoes"
    ],
    [
      "22",
      "EPTM T-shirt"
    ],
    [
      "24",
      "Face Masks"
    ],
    [
      "22",
      "Lacoste T-shirt"
    ],
    [
      "18",
      "Shower curtains"
    ],
    [
      "7",
      "Lemon Candy"
    ],
    [
      "11",
      "Samsung Smart TV"
    ],
    [
      "17",
      "Outdoor Lighting"
    ],
    [
      "4",
      "Misfit Vapor"
    ],
    [
      "14",
      "Dining Table 2"
    ],
    [
      "3",
      "iPad 1"
    ],
    [
      "15",
      "Dresser"
    ],
    [
      "15",
      "Bedroom Mirror"
    ],
    [
      "12",
      "Samsung Bluetooth Earphone"
    ],
    [
      "4",
      "Ticwatch 1"
    ],
    [
      "15",
      "Wardrobe"
    ],
    [
      "3",
      "Kindle Fire 1"
    ],
    [
      "25",
      "Body Treatments"
    ],
    [
      "24",
      "Face Treatment"
    ],
    [
      "2",
      "Samsung Galaxy 2"
    ],
    [
      "17",
      "Outdoor Sofa"
    ],
    [
      "11",
      "Toshiba Smart TV"
    ],
    [
      "6",
      "Flour 2"
    ],
    [
      "6",
      "Chocolate Baking"
    ],
    [
      "2",
      "BlackBerry Key 1"
    ],
    [
      "8",
      "Cookies 1"
    ],
    [
      "24",
      "Face Moisturizers"
    ],
    [
      "22",
      "10 Deep T-shirt"
    ],
    [
      "7",
      "Chocolate 1"
    ],
    [
      "14",
      "Dining Chair 1"
    ],
    [
      "14",
      "Dining Chair 2"
    ],
    [
      "18",
      "Bathroom Slippers"
    ],
    [
      "4",
      "Apple Watch 2"
    ],
    [
      "10",
      "Playstation 3"
    ],
    [
      "20",
      "Puma Shoes"
    ],
    [
      "21",
      "Diesel Jeans"
    ],
    [
      "4",
      "Apple Watch 1"
    ],
    [
      "2",
      "iPhone X"
    ],
    [
      "15",
      "Smart Lighting"
    ],
    [
      "24",
      "Essence Lotions"
    ],
    [
      "16",
      "Sofa 1"
    ],
    [
      "15",
      "Bunk Bed"
    ],
    [
      "4",
      "Ticwatch 2"
    ],
    [
      "10",
      "Wii"
    ],
    [
      "12",
      "Sony Headphone 2"
    ],
    [
      "24",
      "Face Mask"
    ],
    [
      "2",
      "iPhone 7"
    ],
    [
      "16",
      "Fireplace"
    ],
    [
      "24",
      "Face Cream"
    ],
    [
      "3",
      "iPad 2"
    ],
    [
      "25",
      "Body Scrub"
    ],
    [
      "6",
      "Baking Soda 1"
    ],
    [
      "17",
      "Plant Pot"
    ],
    [
      "7",
      "Chocolate 2"
    ],
    [
      "15",
      "Queen Bed"
    ],
    [
      "25",
      "Body Cleanser"
    ],
    [
      "3",
      "Kindle Fire 2"
    ],
    [
      "24",
      "Face Serum"
    ],
    [
      "22",
      "H&M T-shirt"
    ],
    [
      "6",
      "Oil 1"
    ],
    [
      "21",
      "Guess Jeans"
    ],
    [
      "18",
      "Towels"
    ],
    [
      "20",
      "Jordan Shoes"
    ],
    [
      "21",
      "Wrangler Jeans"
    ],
    [
      "7",
      "KitKat 1"
    ],
    [
      "8",
      "Cookies 2"
    ],
    [
      "20",
      "Converse Shoes"
    ],
    [
      "22",
      "Lucky T-shirt"
    ],
    [
      "2",
      "Sony Xperia 1"
    ],
    [
      "2",
      "Nokia C1"
    ],
    [
      "12",
      "LG Bluetooth Earphone 1"
    ],
    [
      "20",
      "Nike Shoes"
    ],
    [
      "6",
      "Flour 1"
    ],
    [
      "18",
      "Bathroom Mirror"
    ],
    [
      "21",
      "Calvin Klein Jeans"
    ],
    [
      "24",
      "Face Oil"
    ],
    [
      "18",
      "High Cabinet"
    ],
    [
      "6",
      "Oil 2"
    ],
    [
      "10",
      "Playstation 4"
    ],
    [
      "14",
      "Dining Table 1"
    ],
    [
      "2",
      "Samsung Galaxy 1"
    ],
    [
      "11",
      "Sony Smart TV"
    ],
    [
      "10",
      "Xbox 360"
    ],
    [
      "12",
      "Sony Headphone 1"
    ],
    [
      "8",
      "AFC Biscuits"
    ]
  ],
  "metadata": {
    "aql": "products | group(products.category_id, products.name) ",
    "executed_sql": "SELECT\n  \"products\".\"category_id\" AS \"products->category_id\",\n  \"products\".\"name\" AS \"products->name\"\nFROM\n  \"demo\".\"products\" \"products\"\nGROUP BY\n  1,\n  2\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example2 = {
  "fields": [
    "products->category_id",
    "count_products->id"
  ],
  "records": [
    [
      "25",
      "28"
    ],
    [
      "4",
      "18"
    ],
    [
      "21",
      "16"
    ],
    [
      "14",
      "21"
    ],
    [
      "3",
      "14"
    ],
    [
      "17",
      "21"
    ],
    [
      "22",
      "23"
    ],
    [
      "20",
      "18"
    ],
    [
      "10",
      "13"
    ],
    [
      "7",
      "11"
    ],
    [
      "18",
      "13"
    ],
    [
      "2",
      "23"
    ],
    [
      "16",
      "16"
    ],
    [
      "15",
      "16"
    ],
    [
      "6",
      "19"
    ],
    [
      "12",
      "11"
    ],
    [
      "11",
      "20"
    ],
    [
      "8",
      "22"
    ],
    [
      "24",
      "12"
    ]
  ],
  "metadata": {
    "aql": "products | group(products.category_id) | select(products.category_id, count(products.id)) ",
    "executed_sql": "SELECT\n  \"products\".\"category_id\" AS \"products->category_id\",\n  COUNT(\"products\".\"id\") AS \"count_products->id\"\nFROM\n  \"demo\".\"products\" \"products\"\nGROUP BY\n  1\n",
    "url": "https://play.amql.org/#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"
  }
}

export const example3 = {
  "fields": [
    "avg_count_product"
  ],
  "records": [
    [
      "17.6315789473684211"
    ]
  ],
  "metadata": {
    "aql": "products \n| group(products.category_id) \n| select(count_product: count(products.id)) \n| avg(count_product)",
    "executed_sql": "WITH \"aql__t1\" AS (\n  SELECT\n    \"products\".\"category_id\" AS \"products->category_id\",\n    COUNT(\"products\".\"id\") AS \"count_product\"\n  FROM\n    \"demo\".\"products\" \"products\"\n  GROUP BY\n    1\n)\nSELECT\n  AVG(\"aql__t1\".\"count_product\") AS \"avg_count_product\"\nFROM\n  \"aql__t1\"\n",
    "url": "https://play.amql.org/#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"
  }
}
