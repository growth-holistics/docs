---
title: "Shareable Links"
---

## Introduction

In Holistics, Shareable Links allow you to give dashboard access to other viewers **without needing a Holistics account**.

This is useful where you need to share one-off, auto-updated report data to **external stakeholders (merchants, clients, investors, partners)**.

With Shareable Links, you can:
- Set password protection for each view
- Restrict the data (by particular condition) for each view
- Customize the filters that viewer can interact with the view


## Creating Sharable Links

Go to the dashboard and click on menu **Share → Get Shareable Link**

![](https://cdn.holistics.io/docs/readme/7f46637-get-shareable-links.gif)

## Password Protection
Since the link is publicly accessible, anyone with the link can access the underlying data, and this is not secure. To overcome this, Holistics allow you to set a password for the shareable link.

![](https://cdn.holistics.io/docs/readme/f442ef5-Screen_Shot_2020-02-25_at_5.37.15_PM.png)

When a public user visit the a password-protected link, he/she will have to enter the password to proceed.

<!-- ![](https://cdn.holistics.io/docs/readme/08ad2fa-password-protection-login.png) -->

## Manage Shareable Links
When you have many shareable links and need to keep track of every sharing, you can manage your shareable links via the dropdown menu in **Holistics toolbar (Tools > [Shareable Links](https://secure.holistics.io/tools/shareable_links))**. You can quickly search, sort and visit the reports and dashboards.

![](https://cdn.holistics.io/docs/readme/0b7158f-manage-shareable-links.png)

## Restricting Data View (or Row-level Permission)

If you want to restrict the viewing of data per link. For example:
- Vietnam users access link 1 can only see Vietnam data
- Singapore users access link 2 can only see Singapore data
- etc.

You can do that by applying the proper "Permission Settings". 

![](https://cdn.holistics.io/docs/readme/bc745e9-rlp-shareable.png)

How this works:
- You apply a permission condition at the dataset/data model level (e.g. `Country.code == 'Vietnam'`)
- The Shareable Link will always apply that condition when viewers open the link.


<!-- The example below generate a shareable link that restricts data to only country Vietnam. -->

<!-- TODO: Change to a video -->

<!-- For example, let's say I have an eCommerce Dashboard like this

![](https://cdn.holistics.io/docs/readme/61160ad-dashboard.png)

If I want whoever access my Shareable Link can only see data from Vietnam (because this Link is meant to send to my Vietnam Manager), I will set the country_name in Countries model inside Ecommerce Dataset to `Vietnam`. 

![](https://cdn.holistics.io/docs/readme/3c03040-rlp-vietnam.png)

And vòila, when viewing the Shareable Link, only data in Vietnam is presented  

![](https://cdn.holistics.io/docs/readme/ea61fe2-rlp-dashboard.png) -->

## Filter Display Settings
If you want to set the hard-set the filter value for your dashboard, you can just do that in Shareable Link Settings.
Let's say, for example, you don't want your dashboard viewers to see the data earlier than the last 3 months, you can just set the default value for the Order Date filter under Filter Settings.

![](https://cdn.holistics.io/docs/readme/83a1589-filter_settings.png)

Please note that if you don't check Hide Filter, you viewers can still change that field value when viewing the Shareable Dashboard.
