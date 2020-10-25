---
title: "Shareable Links"
id: shareable-links
---
Shareable Links is a feature that **allows everyone with the link to access** reports/dashboards **without a Holistics login account.**
This is especially useful when you want to **share data to external stakeholders (merchants, clients, investors, partners)** by simply sending them a customized, password-protected link to the reports/dashboards.

To create a sharable link, simply go to the report (or dashboard) and click on menu **Share → Get Shareable Link**
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/7f46637-get-shareable-links.gif",
        "get-shareable-links.gif",
        1416,
        900,
        "#e7ebea"
      ]
    }
  ]
}
[/block]
## Password Protection
Since the link is publicly accessible, anyone with the link can access the underlying data, and this is not secure. To overcome this, Holistics allow you to set a password for the shareable link.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f442ef5-Screen_Shot_2020-02-25_at_5.37.15_PM.png",
        "Screen Shot 2020-02-25 at 5.37.15 PM.png",
        594,
        471,
        "#f8f9fa"
      ]
    }
  ]
}
[/block]
When a public user visit the a password-protected link, he/she will have to enter the password to proceed.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/08ad2fa-password-protection-login.png",
        "password-protection-login.png",
        699,
        583,
        "#eaeef0"
      ]
    }
  ]
}
[/block]
## Note 
For future reference, you can add some notes to differentiate your shareable links with others. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/5e64534-Screen_Shot_2020-02-25_at_5.42.48_PM.png",
        "Screen Shot 2020-02-25 at 5.42.48 PM.png",
        716,
        329,
        "#f4f5f7"
      ]
    }
  ]
}
[/block]
## Manage Shareable Links
When you have many shareable links and need to keep track of every sharing, you can manage your shareable links via the dropdown menu in **Holistics toolbar (Tools > [Shareable Links](https://secure.holistics.io/tools/shareable_links))**. You can quickly search, sort and visit the reports and dashboards.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/0b7158f-manage-shareable-links.png",
        "manage-shareable-links.png",
        1199,
        485,
        "#f8f9f9"
      ]
    }
  ]
}
[/block]
## Row-level permission (Permission Settings)
There are some cases where you want to set Permission for your dashboard viewer (for example, Vietnam users access link 1 can only see Vietnam data, Singapore users access link 2 can only see Singapore data, etc.). 

Our permission is currently Row-based/horizontal data access meaning that you can control which records a user can retrieve from your organization's database.

When you add the row-level permission to your Shareable Link, you will be asked to select the exact path to the field that you want your permission to be applied. The path includes `Dataset > Data Model > Field`
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/bc745e9-rlp-shareable.png",
        "rlp-shareable.png",
        1107,
        676,
        "#faf9fa"
      ]
    }
  ]
}
[/block]
For example, let's say I have an eCommerce Dashboard like this
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/61160ad-dashboard.png",
        "dashboard.png",
        1863,
        831,
        "#f8f9f9"
      ]
    }
  ]
}
[/block]
If I want whoever access my Shareable Link can only see data from Vietnam (because this Link is meant to send to my Vietnam Manager), I will set the country_name in Countries model inside Ecommerce Dataset to `Vietnam`. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/3c03040-rlp-vietnam.png",
        "rlp-vietnam.png",
        1115,
        751,
        "#faf7f8"
      ]
    }
  ]
}
[/block]
And vòila, when viewing the Shareable Link, only data in Vietnam is presented  
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/ea61fe2-rlp-dashboard.png",
        "rlp-dashboard.png",
        1906,
        848,
        "#f9f7f5"
      ]
    }
  ]
}
[/block]
## Filter Display Settings
If you want to set the hard-set the filter value for your dashboard, you can just do that in Shareable Link Settings.
Let's say, for example, you don't want your dashboard viewers to see the data earlier than the last 3 months, you can just set the default value for the Order Date filter under Filter Settings.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/83a1589-filter_settings.png",
        "filter_settings.png",
        1218,
        872,
        "#c1c0c0"
      ]
    }
  ]
}
[/block]
Please note that if you don't check Hide Filter, you viewers can still change that field value when viewing the Shareable Dashboard.
