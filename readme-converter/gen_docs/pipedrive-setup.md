---
title: "Pipedrive Setup"
id: pipedrive-setup
---
[block:callout]
{
  "type": "info",
  "title": "Related Resources",
  "body": "[A Complete Guide to Build Reporting Analytics on MongoDB using Holistics for Free](https://www.holistics.io/blog/a-complete-guide-to-analyze-pipedrive-data-with-holistics-for-free/)"
}
[/block]
The **Pipedrive Data Model** lets you load data from your Pipedrive to your relational databases.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/9d2be12-pipedrive_integration.png",
        "pipedrive_integration.png",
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
  "title": "Model your Pipedrive data"
}
[/block]

[block:callout]
{
  "type": "warning",
  "title": "Requirement",
  "body": "Please note that you need a [Data Warehouse](data-warehouse#section-supported-data-warehouse.md) to load your Pipedrive data into. If you don't have any, please check out our guide [here](https://docs.holistics.io/docs/data-warehouses#section-check-out-these-guides-if-you-dont-have-a-data-warehouse-yet)."
}
[/block]

## 1. Go to Data Modeling page
At this step, you must already have a modeling-support source. Select the source that you want to load your Pipedrive into.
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
Click on Create, choose Data Import and select **Pipedrive**.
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
##3. Connect to Pipedrive
By default, your first Pipedrive connection in the list will be selected. If you want to choose another Pipedrive Connection, simply click on the Dropdown to **select another one** or **connect to new data source** 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/7c27ac9-pipedrive-integration.png",
        "pipedrive-integration.png",
        1190,
        681,
        "#faf9f9"
      ]
    }
  ]
}
[/block]
##4. Advanced Settings
From [Advanced Settings](third-party-models#section-advanced-settings.md) you can modify the destination table from Destination Settings, and control how column types will be cast from Sync Configuration. Please visit the dedicated page for more details.

# Additional Data
Here are the details for our supported API endpoints.

## Activities
[block:parameters]
{
  "data": {
    "h-0": "Column",
    "h-1": "Type",
    "0-0": "id",
    "0-1": "int",
    "1-0": "company_id",
    "1-1": "int",
    "2-0": "user_id",
    "2-1": "int",
    "3-0": "done",
    "3-1": "boolean",
    "4-0": "type",
    "4-1": "varchar",
    "5-0": "reference_type",
    "5-1": "varchar",
    "6-0": "reference_id",
    "6-1": "int",
    "7-0": "due_date",
    "7-1": "date",
    "8-0": "due_time",
    "8-1": "varchar",
    "9-0": "duration",
    "9-1": "varchar",
    "10-0": "add_time",
    "10-1": "timestamp",
    "11-0": "marked_as_done_time",
    "11-1": "timestamp",
    "12-0": "subject",
    "12-1": "varchar",
    "13-0": "deal_id",
    "13-1": "int",
    "14-0": "org_id",
    "14-1": "int",
    "15-0": "person_id",
    "15-1": "int",
    "16-0": "active_flag",
    "16-1": "boolean",
    "17-0": "update_time",
    "17-1": "timestamp",
    "18-0": "gcal_event_id",
    "18-1": "varchar",
    "19-0": "google_calendar_id",
    "19-1": "varchar",
    "20-0": "google_calendar_etag",
    "20-1": "varchar",
    "21-0": "note",
    "21-1": "varchar",
    "22-0": "participants",
    "22-1": "json",
    "23-0": "person_name",
    "23-1": "varchar",
    "24-0": "org_name",
    "24-1": "varchar",
    "25-0": "deal_title",
    "25-1": "varchar",
    "26-0": "assigned_to_user_id",
    "26-1": "int",
    "27-0": "created_by_user_id",
    "27-1": "int",
    "28-0": "owner_name",
    "28-1": "varchar",
    "29-0": "person_dropbox_bcc",
    "29-1": "varchar",
    "30-0": "deal_dropbox_bcc",
    "30-1": "varchar"
  },
  "cols": 2,
  "rows": 31
}
[/block]
## Deals
[block:parameters]
{
  "data": {
    "0-0": "id",
    "0-1": "int",
    "1-0": "creator_user_id",
    "1-1": "int",
    "2-0": "user_id",
    "2-1": "int",
    "3-0": "person_id",
    "3-1": "int",
    "4-0": "org_id",
    "4-1": "int",
    "5-0": "stage_id",
    "5-1": "int",
    "6-0": "title",
    "6-1": "varchar",
    "7-0": "value",
    "7-1": "double",
    "8-0": "currency",
    "8-1": "varchar",
    "9-0": "add_time",
    "9-1": "date",
    "10-0": "update_time",
    "10-1": "date",
    "11-0": "stage_change_time",
    "11-1": "date",
    "12-0": "active",
    "12-1": "boolean",
    "13-0": "deleted",
    "13-1": "boolean",
    "14-0": "status",
    "14-1": "varchar",
    "15-0": "next_activity_id",
    "15-1": "int",
    "16-0": "last_activity_id",
    "16-1": "int",
    "17-0": "lost_reason",
    "17-1": "varchar",
    "18-0": "visible_to",
    "18-1": "int",
    "19-0": "close_time",
    "19-1": "date",
    "20-0": "pipeline_id",
    "20-1": "int",
    "21-0": "won_time",
    "21-1": "date",
    "22-0": "first_won_time",
    "22-1": "date",
    "23-0": "lost_time",
    "23-1": "date",
    "24-0": "products_count",
    "24-1": "int",
    "25-0": "files_count",
    "25-1": "int",
    "26-0": "notes_count",
    "26-1": "int",
    "27-0": "followers_count",
    "27-1": "int",
    "28-0": "email_messages_count",
    "28-1": "int",
    "29-0": "activities_count",
    "29-1": "int",
    "30-0": "done_activities_count",
    "30-1": "int",
    "31-0": "undone_activities_count",
    "31-1": "int",
    "32-0": "reference_activities_count",
    "32-1": "int",
    "33-0": "participants_count",
    "33-1": "int",
    "34-0": "expected_close_date",
    "34-1": "date",
    "35-0": "last_incoming_mail_time",
    "35-1": "date",
    "36-0": "last_outgoing_mail_time",
    "36-1": "date",
    "37-0": "stage_order_nr",
    "37-1": "int",
    "38-0": "rotten_time",
    "38-1": "date",
    "39-0": "weighted_value",
    "39-1": "double",
    "40-0": "cc_email",
    "40-1": "varchar",
    "41-0": "org_hidden",
    "41-1": "boolean",
    "42-0": "person_hidden",
    "42-1": "boolean",
    "43-0": "average_time_to_won",
    "43-1": "numeric string",
    "44-0": "average_stage_progress",
    "44-1": "double",
    "45-0": "age",
    "46-0": "stay_in_pipeline_stages",
    "45-1": "numeric string",
    "46-1": "jsonb",
    "h-0": "Column",
    "h-1": "Type"
  },
  "cols": 2,
  "rows": 47
}
[/block]
## Organizations
[block:parameters]
{
  "data": {
    "0-0": "id",
    "1-0": "company_id",
    "12-0": "undone_activities_count",
    "2-0": "owner_id",
    "0-1": "int",
    "3-0": "name",
    "4-0": "open_deals_count",
    "5-0": "related_open_deals_count",
    "6-0": "closed_deals_count",
    "7-0": "related_closed_deals_count",
    "8-0": "email_messages_count",
    "9-0": "people_count",
    "10-0": "activities_count",
    "11-0": "done_activities_count",
    "13-0": "reference_activities_count",
    "14-0": "files_count",
    "15-0": "notes_count",
    "16-0": "followers_count",
    "17-0": "won_deals_count",
    "18-0": "related_won_deals_count",
    "19-0": "lost_deals_count",
    "20-0": "related_lost_deals_count",
    "21-0": "active_flag",
    "22-0": "category_id",
    "23-0": "country_code",
    "24-0": "update_time",
    "25-0": "add_time",
    "26-0": "visible_to",
    "27-0": "next_activity_id",
    "28-0": "last_activity_id",
    "29-0": "address_country",
    "30-0": "cc_email",
    "1-1": "int",
    "2-1": "int",
    "3-1": "varchar",
    "4-1": "int",
    "5-1": "int",
    "6-1": "int",
    "7-1": "int",
    "8-1": "int",
    "9-1": "int",
    "10-1": "int",
    "11-1": "int",
    "12-1": "int",
    "13-1": "int",
    "14-1": "int",
    "15-1": "int",
    "16-1": "int",
    "17-1": "int",
    "18-1": "int",
    "19-1": "int",
    "20-1": "int",
    "22-1": "int",
    "26-1": "int",
    "27-1": "int",
    "28-1": "int",
    "29-1": "varchar",
    "21-1": "boolean",
    "23-1": "varchar",
    "24-1": "date",
    "25-1": "date",
    "30-1": "varchar",
    "h-0": "Column",
    "h-1": "Type"
  },
  "cols": 2,
  "rows": 31
}
[/block]
## Persons
[block:parameters]
{
  "data": {
    "h-0": "Column",
    "h-1": "Type",
    "0-0": "id",
    "0-1": "int",
    "1-0": "company_id",
    "1-1": "int",
    "2-0": "owner_id",
    "2-1": "int",
    "3-0": "org_id",
    "3-1": "int",
    "4-0": "name",
    "4-1": "varchar",
    "5-0": "first_name",
    "5-1": "varchar",
    "6-0": "last_name",
    "6-1": "varchar",
    "7-0": "open_deals_count",
    "7-1": "int",
    "8-0": "related_open_deals_count",
    "8-1": "int",
    "9-0": "closed_deals_count",
    "9-1": "int",
    "10-0": "related_closed_deals_count",
    "10-1": "int",
    "11-0": "participant_open_deals_count",
    "11-1": "int",
    "12-0": "participant_closed_deals_count",
    "12-1": "int",
    "13-0": "email_messages_count",
    "13-1": "int",
    "14-0": "activities_count",
    "14-1": "int",
    "15-0": "done_activities_count",
    "15-1": "int",
    "16-0": "undone_activities_count",
    "16-1": "int",
    "17-0": "reference_activities_count",
    "17-1": "int",
    "18-0": "files_count",
    "18-1": "int",
    "19-0": "notes_count",
    "19-1": "int",
    "20-0": "followers_count",
    "20-1": "int",
    "21-0": "won_deals_count",
    "21-1": "int",
    "22-0": "related_won_deals_count",
    "22-1": "int",
    "23-0": "lost_deals_count",
    "23-1": "int",
    "24-0": "related_lost_deals_count",
    "24-1": "int",
    "25-0": "active_flag",
    "25-1": "boolean",
    "26-0": "phone",
    "26-1": "varchar",
    "27-0": "email",
    "27-1": "varchar",
    "28-0": "update_time",
    "28-1": "date",
    "29-0": "add_time",
    "29-1": "date",
    "30-0": "visible_to",
    "30-1": "int",
    "31-0": "next_activity_id",
    "31-1": "int",
    "32-0": "last_activity_id",
    "32-1": "int",
    "33-0": "last_incoming_mail_time",
    "33-1": "date",
    "34-0": "last_outgoing_mail_time",
    "34-1": "date",
    "35-0": "cc_email",
    "35-1": "varchar"
  },
  "cols": 2,
  "rows": 36
}
[/block]
## Stages
[block:parameters]
{
  "data": {
    "h-0": "Column",
    "h-1": "Type",
    "0-0": "id",
    "0-1": "int",
    "1-0": "order_nr",
    "1-1": "int",
    "2-0": "name",
    "2-1": "varchar",
    "3-0": "active_flag",
    "3-1": "boolean",
    "4-0": "deal_probability",
    "4-1": "int",
    "5-0": "pipeline_id",
    "5-1": "int",
    "6-0": "rotten_flag",
    "6-1": "boolean",
    "7-0": "rotten_days",
    "7-1": "int",
    "8-0": "add_time",
    "8-1": "date",
    "9-0": "update_time",
    "9-1": "date"
  },
  "cols": 2,
  "rows": 10
}
[/block]
