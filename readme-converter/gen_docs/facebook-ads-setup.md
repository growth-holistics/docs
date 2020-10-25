---
title: "Facebook Ads Setup"
id: facebook-ads-setup
---
The **Facebook Ads Data Model** lets you load data from your Facebook Ads to your relational databases.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/95541fd-fbads.png",
        "fbads.png",
        795,
        628,
        "#fbfcfc"
      ]
    }
  ]
}
[/block]

[block:api-header]
{
  "title": "Model your Facebook Ads data"
}
[/block]

[block:callout]
{
  "type": "warning",
  "title": "Requirement",
  "body": "Please note that you need a [Data Warehouse](data-warehouse#section-supported-data-warehouse.md) to load your Facebook Ads data into. If you don't have any, please check out our guide [here](https://docs.holistics.io/docs/data-warehouses#section-check-out-these-guides-if-you-dont-have-a-data-warehouse-yet)."
}
[/block]
## 1. Go to Data Modeling page
At this step, you must already have a modeling-support source. Select the source that you want to load your Facebook Ads into.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/621b69d-choose-dw.png",
        "choose-dw.png",
        928,
        616,
        "#eceded"
      ]
    }
  ]
}
[/block]
##2. Create Data Model from Data Import
Click on Create, choose Data Import and select **Facebook Ads**.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/47a512c-createDMFromDI.png",
        "createDMFromDI.png",
        1362,
        765,
        "#f0f0f1"
      ]
    }
  ]
}
[/block]
##3. Connect to Facebook Ads
By default, your first Facebook Ads connection in the list will be selected. If you want to choose another Facebook Ads Connection, simply click on the Dropdown to **select another one** or **connect to new data source** 

### 3.1. Connect your facebook ads database
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/fc28733-fbadsadd.png",
        "fbadsadd.png",
        591,
        541,
        "#faf9f9"
      ]
    }
  ]
}
[/block]
So what you need for the connection are **Access Token** and **Ad Account ID**.

### 3.2. Get your Ad Account ID

Please login to the facebook account that manages the data you want to explore.

Then go to <a href="https://www.facebook.com/ads/manager/account_settings/information" target="_blank">your Ad Account Setup</a>

You will find your **Ad Account ID** as in the image:

![Ad Account ID](https://holistics-cdn.s3.amazonaws.com/docs/data_import/fb/fb_ads_account_id.png)<br><br>


### 3.3. Setup your facebook app

Create a new facebook app if you haven't got one: please refer <a href="https://developers.facebook.com/docs/apps/register#login" target="_blank">this guide</a> on how to do it.

Holistics is using API v5.0. Please set permitted API version to v5.0 in **Settings** -> **Advanced**:

![Facebook API version](https://holistics-cdn.s3.amazonaws.com/docs/data_import/fb/fb_ads_api.png)<br><br>


### 3.4. Add Marketing API to your app

In your app dashboard, add a new product called **Marketing API**:

![Add new product](https://holistics-cdn.s3.amazonaws.com/docs/data_import/fb/fb_ads_add_product.png)


Now go to tab **Tools** under **Marketing API**. In section **Get Access Token**, check **ads_read**, then click **Get Token**

![Add new product](https://holistics-cdn.s3.amazonaws.com/docs/data_import/fb/fb_ads_get_token.png)

You will see your generated token. Copy and paste it to field **Access Token** in your new data source form.

Now that you can click **Test Connection** and connect to your facebook ads data!


##4. Advanced Settings
From [Advanced Settings](third-party-models#section-advanced-settings.md) you can modify the destination table from Destination Settings, and control how column types will be cast from Sync Configuration. Please visit the dedicated page for more details.

##5. Additional data
Here are details of our supported tables.

### Campaign
| COLUMN      | TYPE           |
|-------------|----------------|
| id          | Numeric string |
| name        | varchar        |
| objective   | varchar        |
| account_id  | Numeric string |
| buying_type | varchar        |
| spend_cap   | int            |
| status      | varchar        |
| start_time  | date           |
| stop_time   | date           |
| update_time | date           |

### Adset

| COLUMN            | TYPE           |
|-------------------|----------------|
| id                | Numeric string |
| name              | varchar        |
| adlabels          | varchar        |
| account_id        | Numeric string |
| billing_event     | varchar        |
| daily_budget      | int            |
| budget_remaining  | int            |
| optimization_goal | varchar        |
| campaign_id       | numeric string |
| created_time      | date           |
| start_time        | date           |
| end_time          | date           |

### Ad 

| COLUMN           | TYPE           |
|------------------|----------------|
| id               | numeric string |
| name             | varchar        |
| adset_id         | numeric string |
| account_id       | numeric string |
| campaign_id      | numeric string |
| adlabels         | varchar        |
| bid_type         | varchar        |
| bid_info         | varchar        |
| created_time     | date           |
| effective_status | varchar        |
