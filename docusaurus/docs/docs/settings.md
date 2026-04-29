---
title: "Administration settings"
sidebar_label: "Workspace Settings"
description: "A centralized hub for configuring various aspects of your account. Learn how you can personalize your Holistics experience in this document."
---

## How to access Administration Settings

You can access the **Settings** dashboard by going to: Your home page -> Organization Settings -> [More Settings](https://secure.holistics.io/manage/settings).


Alternatively, you can navigate to:  <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> Settings. 

<img alt="" title="" src="https://cdn.holistics.io/docs/settings.png" width="1892" height="602" />


## General settings

<img alt="General Settings page in Holistics Administration" title="" src="https://media.holistics.io/869ca04b-general-settings.png"/>


### Organization timezone
Check out [Timezone](/docs/datetimes/timezones) for more information.

### Week start day
Check out [Week Start Day](/docs/datetimes/week-start-day) for more information.

### Enable using Gravatar
By default, Holistics displays users' initials as avatars. When enabled, users can upload their profile pictures through Gravatar, and Holistics will use those avatars instead. 

Learn more in [Personalize your Information](/docs/account-setting#personalize-your-information).

### Show metadata
This setting controls whether users can view [dataset and dashboard metadata](/docs/interactions/interact-with-canvas-dashboard#dashboard-metadata) in Reporting. 
Admins may want to disable this option for security reasons, especially when using Holistics account for multiple clients. 

### Special delights
When enabled, Holistics displays special animations and celebrations during special events like Christmas, New Year, and other holidays. This adds a festive touch to your workspace.

Disable this option if you prefer a consistent interface year-round.

### Friendly loading message
By default, Holistics displays friendly loading messages when a dashboard or report is being loaded. Disable it if you prefer a more minimalistic interface.

<img alt="Example of a friendly loading message in Holistics" title="" src="https://cdn.holistics.io/docs/readme/2ef80d2-funnyLoading.gif" width="1364" height="768" />

## Data delivery settings

<img alt="Data Delivery Settings in Holistics Administration" title="" src="https://media.holistics.io/0f9d0161-data-delivery-settings.png"/>

This setting allows you to:
- **Edit the default sender name**: By default, the sender name for data delivery emails is Holistics. You can change it to your own name or company name. However, we recommend avoiding this if possible, as it may sometimes result in emails being sent to the Spam box.
- **Configure who receives failure notifications when data delivery fails**. Learn more in [Global Failure Recipients List](/docs/delivery/notify-failed-deliveries#global).

## Colors 
### Chart color palettes

<img alt="" title="" src="https://cdn.holistics.io/docs/color-settings.png" width="2392" height="770" />

Please refer to [Color Palettes](/docs/charts/themes-and-colors#color-palettes) for more information.



## Chart visualization settings

### Set limit on visualization records

This setting allows you to set a cap on maximum records to be rendered into visualizations. This prevents users' browsers from crashing due to fetching too many records. 

By default, the limit is 5000 records.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/c4f5956-Screenshot_2.png" width="527" height="167" />


## Cache settings

:::caution
**Bust Cache** is a legacy feature. It is available for **Holistics 2.0** tenants only.
:::


<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/0958ed6-Screenshot_3.png" width="740" height="231" />

In this setting, users could bust all cache stored (in reports, filters) by clicking **Bust Cache**. This will help them quickly get updated data without having to manually refresh each and every cache of all the reports, filters, etc. -->

### Default cache duration settings

You can set a default cache duration for your reports and dashboards. There are a range of pre-defined values to choose from. You can also define your custom values.

<img alt="" title="" src="https://cdn.holistics.io/docs/cache-settings.png" width="2252" height="768" />

## Persistence settings
* [Pre-Aggregate Persistence TTL](/docs/aggregate-awareness/persistence#cleanup-for-persisted-tables)

## Job queuing settings
In the **Job Queuing** section, you can find these Job Control settings:
* [Unused Job Timeout](/docs/jobs/job-controls#automatically-cancel-unused-jobs)
* [Report Jobs Per User Limit](/docs/jobs/job-controls#limit-number-of-report-jobs-run-per-user)


## Maintenance mode

Maintenance Mode is useful when you need to temporarily block non-admin members from accessing your Holistics workspace. 

You can also setup a custom message to visitors during this downtime. 

<img alt="" title="" src="https://cdn.holistics.io/docs/maintenance-mode/maintenance-mode.png" width="2752" height="738" />

A member with **Admin** role can perform operations in the workspace normally, with the exception of scheduled jobs being disabled. A notification bar will be displayed to remind them that this mode is on. 

<img alt="" title="" src="https://cdn.holistics.io/docs/maintenance-mode/maintenance-mode1.png" width="2812" height="330" />

Non-admin members will see a maintenance notice upon logging in. 

<img alt="" title="" src="https://cdn.holistics.io/docs/maintenance-mode/maintenance-mode2.png" width="904" height="352" />



## Security settings

<img alt="Security Settings" title="" src="https://cdn.holistics.io/product/settings-security-settings-20241210-474.png" width="861" height="393" />

### Login mechanism 

You can choose to allow password-based login and/ or (just) Google login by selecting the corresponding option.

### Allow support impersonation

Check the tickbox to enable Support Impersonation for Holistics agents. To learn more about this feature, please refer to [Support Impersonation doc](customer-support/support-impersonation).

### Enforce two-factor authentication (2FA)

Admins can enforce 2FA for password-based authentication across the entire organization by requiring all users to set it up. Learn more in the [Two-factor Authentication Enforcement doc](/docs/two-factor-authentication#enforcement).


## Single sign-on 

This setting is only available in our Professional plan.

<img alt="" title="" src="https://cdn.holistics.io/docs/single-sign-on.png" width="2240" height="756" />

Toggle this option on to enable Single Sign On for your team. 


## IP whitelisting


<img alt="" title="" src="https://cdn.holistics.io/docs/readme/f319f18-Screenshot_6.png" width="995" height="523" />


Please refer to [IP Whitelisting](/docs/connect/ip-whitelisting) for more information.


