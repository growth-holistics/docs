---
title: "Administration Settings"
description: "A centralized hub for configuring various aspects of your account. Learn how you can personalize your Holistics experience in this documention."
---

## How to access Administration Settings

You can access the **Settings** dashboard by going to: Your home page -> Organization Settings -> [More Settings](https://secure.holistics.io/manage/settings).


Alternatively, you can navigate to:  <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> Settings. 

![](https://cdn.holistics.io/docs/settings.png)


## General Settings

![](https://cdn.holistics.io/docs/general-settings.png)


### Timezone

Please refer to [Timezone](datetimes/timezones) for more information. 


### Week Start Day


Please refer to [Week Start Day](datetimes/week-start-day) for more information.


### Friendly Loading Message

<!-- Please check [Friendly Loading Message](friendly-loading-messages.md) -->

By default, Holistics will display friendly messages when a Dashboard, Widget or Report is being loaded. 

![](https://cdn.holistics.io/docs/readme/2ef80d2-funnyLoading.gif)


Disable this feature by toggling off **Friendly Loading Messages** option under **General Settings**.

![](https://cdn.holistics.io/docs/readme/0fbb14c-51241806-2a3c2000-19b1-11e9-9fb2-126219664de6.png)


## Email Schedule Settings


![](https://cdn.holistics.io/docs/readme/1af8f81-Screenshot_2.png)

This setting will help you to edit Sender Name, Sender's Email Address and Inform users other than relevant owners when email scheduling fail.

However, for some technical reason, after changing the Sender's Name and Email, sometimes emails will be sent to the Spam box, so please avoid using this if possible.

## Colors 
### Chart Color Palettes

![](https://cdn.holistics.io/docs/color-settings.png)

<div>
<p>See <a href="https://docs.holistics.io/docs/themes-and-colors#color-palettes"> Color Palettes</a> for more information.</p>
</div>



## Chart Visualization Settings

### Set Limit on Visualization Records

This setting allows you to set a cap on maximum records to be rendered into visualizations. This prevents users' browsers from crashing due to fetching too many records. 

By default, the limit is 5000 records.

![](https://cdn.holistics.io/docs/readme/c4f5956-Screenshot_2.png)


## Cache Settings

:::caution
**Bust Cache** is a legacy feature. It is available for **Holistics 2.0** tenants only.
:::


<!-- ![](https://cdn.holistics.io/docs/readme/0958ed6-Screenshot_3.png)

In this setting, users could bust all cache stored (in reports, filters) by clicking **Bust Cache**. This will help them quickly get updated data without having to manually refresh each and every cache of all the reports, filters, etc. -->

### Default Cache Duration Settings

You can set a default cache duration for your reports and dashboards. There are a range of pre-defined values to choose from. You can also define your custom values.

![](https://cdn.holistics.io/docs/cache-settings.png)



## Job Queuing Settings
In the **Job Queuing** section, you can find these Job Control settings:
* [Unused Job Timeout](/docs/jobs/job-controls#automatically-cancel-unused-jobs)
* [Report Jobs Per User Limit](/docs/jobs/job-controls#limit-number-of-report-jobs-run-per-user)


## Maintenance Mode

Maintenance Mode is useful when you need to temporarily block non-admin members from accessing your Holistics workspace. 

You can also setup a custom message to visitors during this downtime. 

![](https://cdn.holistics.io/docs/maintenance-mode/maintenance-mode.png)

A member with **Admin** role can perform operations in the workspace normally, with the exception of scheduled jobs being disabled. A notification bar will be displayed to remind them that this mode is on. 

![](https://cdn.holistics.io/docs/maintenance-mode/maintenance-mode1.png)

Non-admin members will see a maintenance notice upon logging in. 

![](https://cdn.holistics.io/docs/maintenance-mode/maintenance-mode2.png)



## Security Settings

![](https://cdn.holistics.io/docs/security.png)

### Login Mechanism 

You can choose to allow password-based login and/ or (just) Google login by selecting the corresponding option.

### Allow Support Impersonation

Check the tickbox to enable Support Impersonation for Holistics agents. To learn more about this feature, please refer to [Support Impersonation](customer-support/support-impersonation) doc.


## Single Sign On 

This setting is only available in our Professional plan.

![](https://cdn.holistics.io/docs/single-sign-on.png)

Toggle this option on to enable Single Sign On for your team. 


## IP Whitelisting



![](https://cdn.holistics.io/docs/readme/f319f18-Screenshot_6.png)


<div>
  <p>Please check <a href="https://docs.holistics.io/docs/whitelist-ip-addresses">IP Whitelisting</a> for more information.</p>
</div>


