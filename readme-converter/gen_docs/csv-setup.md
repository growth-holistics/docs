---
title: "CSV Setup"
id: csv-setup
---
[block:api-header]
{
  "title": "Model your CSV data"
}
[/block]

[block:callout]
{
  "type": "warning",
  "body": "Please note that you need a [Data Warehouse](data-warehouse#section-supported-data-warehouse.md) to load your CSV file into. If you don't have any, please create one or contact us via [support@holistics.io](mailto:support@holistics.io)."
}
[/block]
## 1. Go to Data Modeling page
At this step, you must already have a modeling-support source. Select the source that you want to load your CSV file into.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/89eb400-choose-dw.png",
        "choose-dw.png",
        928,
        616,
        "#eceded"
      ]
    }
  ]
}
[/block]
##2. Create Data Model from Other Sources
Click on Create, choose Other Sources and select **CSV**.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/6868144-step2.png",
        "step2.png",
        1468,
        696,
        "#fcfcfc"
      ]
    }
  ]
}
[/block]
##3. Upload and Preview your CSV file
You can click, or simply drag your CSV file into the blank space to upload your file. Click Create to start loading data, or proceed to Advance Setting section to modify the destination table.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/dbbf8c8-preview-csv.png",
        "preview-csv.png",
        892,
        676,
        "#fbfbfb"
      ]
    }
  ]
}
[/block]
##4. Advance Settings
From [Advanced Settings](third-party-models#section-advanced-settings.md) you can modify the destination table from Destination Settings, and control how column types will be cast from Sync Configuration. Please visit the dedicated page for more details.

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/1252448-sync-config-csv.png",
        "sync-config-csv.png",
        888,
        674,
        "#fafafb"
      ]
    }
  ]
}
[/block]
