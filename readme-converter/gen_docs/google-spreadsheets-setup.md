---
title: "Google Spreadsheets Setup"
id: google-spreadsheets-setup
---
[block:api-header]
{
  "title": "What is Google Sheet Data"
}
[/block]
The **Google Spreadsheet Data Model** lets you load data from your Google Spreadsheets to your relational databases.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/b10776a-spreadsheet_integration.png",
        "spreadsheet_integration.png",
        795,
        628,
        "#fbfdfc"
      ]
    }
  ]
}
[/block]

[block:api-header]
{
  "title": "Model your Google Spreadsheet data"
}
[/block]

[block:callout]
{
  "type": "warning",
  "title": "Requirement",
  "body": "Please note that you need a [Data Warehouse](data-warehouse#section-supported-data-warehouse.md) to load your Google Spreadsheets data into. If you don't have any, please create one or contact us via [support@holistics.io](mailto:support@holistics.io)."
}
[/block]

## 1. Go to Data Modeling page
At this step, you must already have a modeling-support source. Select the source that you want to load your Google Spreadsheets into.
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
Click on Create, choose Other Sources and select **Google Spreadsheets**.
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
##3. Connect to Google Spreadsheet
Paste the URL of your Google Spreadsheet into the Google Source URL box, then click Validate to preview your data.

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/ee5c999-link-spreadsheets.png",
        "link-spreadsheets.png",
        1192,
        685,
        "#fafafa"
      ]
    }
  ]
}
[/block]
If this is the first time you connect to a spreadsheet, you will be prompted to grant Holistics permission to connect to your Google Account. Please make sure that Holistics's popup is allowed in your browser for the authentication to work.

##4. Advanced Settings
From [Advanced Settings](third-party-models#section-advanced-settings.md) you can modify the destination table from Destination Settings, and control how column types will be cast from Sync Configuration. Please visit the dedicated page for more details.

# Other Notes
## Google Spreadsheet's Sync Configuration
By default, all the columns in your Google Spreadsheet will be cast into TEXT/STRING type when loading to your databases. Please make sure to select the desired data types in the Sync Configuration section before starting loading your data.

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/52996d8-sync-config.png",
        "sync-config.png",
        1189,
        679,
        "#fafafa"
      ]
    }
  ]
}
[/block]
