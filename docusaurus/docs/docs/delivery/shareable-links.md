---
title: "Shareable Links"
description: "In Holistics, Shareable Links allow you to share dashboard access to external users with strict access control measures in place so that they only see the data specifically prepared for them. Viewers also don't need a Holistics account to access the dashboard."

---

In Holistics, Shareable Links allow you to share dashboard access to **external users** with **strict access control measures** in place, so that they only see the data specifically prepared for them. Viewers also don't need a Holistics account to access the dashboard.

With Shareable Links, you can:
- Restrict the data (by particular conditions) for each link shared
- Set password protection for each link

## Create Shareable Links

Go to the dashboard and click on menu **Share → Shareable Link**

<video width="100%" height="800" autoplay="autoplay" loop muted>
    <source src="https://cdn.holistics.io/product/reporting-sharable-link-overview-20240910-261.mp4" type="video/mp4" />
</video>

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/7f46637-get-shareable-links.gif" width="1416" height="900" /> -->

## Manage Shareable Links
To keep track of all shareable links, you can navigate to **Tools > Shareable Links** on the app header. You can quickly search, sort, and visit the reports and dashboards.

<img alt="Manage Shareable Links in Holistics" title="Manage Shareable Links in Holistics" src="https://cdn.holistics.io/product/reporting-manage-sharable-link-20240910-262.png" width="1801" height="1031" />

## Protect Shareable Links with Password
Since the link is publicly accessible, anyone with the link can access the underlying data, and this is not secure. To overcome this, Holistics allows you to set a password for the shareable link.

When a public user visits the password-protected link, he/she will have to enter the password to proceed.

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/f442ef5-Screen_Shot_2020-02-25_at_5.37.15_PM.png" width="594" height="471" /> -->
<img alt="" title="" src="https://cdn.holistics.io/docs/shareable-links/password-protection.png" width="1772" height="1216" />


<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/08ad2fa-password-protection-login.png" width="699" height="583" /> -->

### Enforce Password for all Shareable Links 

If you want to make sure all of your Shareable Links are protected with passwords, contact Holistics at support@holistics.io to enable this feature. 

:::info
Note that if this feature is active, permission to [enable Shareable Links](shareable-links#create-shareable-links) will be granted to only **Admin** accounts in your tenant.

Consequently, if you want both Admin and Analyst to be able to generate shareable links, you **will not be able to** enforce passwords for all created links. 
:::

## User Access Control in Shareable Links (Row-level Permission)

One crucial feature of Shareable Links is the ability to **restrict report data for each link generated**. You can do that by applying the proper "Permission Settings". 

For example, given a generic Revenue dashboard, you have 2 external customers that you want to share data such that:
- Customer A can only see Revenue data in country A.
- Customer B can only see Revenue data in country B.


How this works:
- You apply a permission condition at the dataset/data model level (e.g. `Country.code == 'Vietnam'`)
- The Shareable Link will always apply that condition when viewers open the link.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/bc745e9-rlp-shareable.png" width="1107" height="676" />



<!-- The example below generates a shareable link that restricts data to only country Vietnam. -->

<!-- TODO: Change to a video -->

<!-- For example, let's say I have an eCommerce Dashboard like this

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/61160ad-dashboard.png" width="1863" height="831" />

If I want whoever accesses my Shareable Link can only see data from Vietnam (because this Link is meant to be sent to my Vietnam Manager), I will set the country_name in the Countries model inside the Ecommerce Dataset to `Vietnam`. 

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/3c03040-rlp-vietnam.png" width="1115" height="751" />

And vòila, when viewing the Shareable Link, only data in Vietnam is presented  

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/ea61fe2-rlp-dashboard.png" width="1906" height="848" /> -->

## Default Filter Settings
If you want to set the default values for the filters, you can just do that in Shareable Link Settings.

Let's say, for example, you want your dashboard viewers to see the data within the last 3 months first when opening the Link, then you can just set the default value for the Order Date filter under Filter Settings.

Note: To avoid unintended changes, when you update the default filter values on a dashboard, Holistics will **not** update the default filter values of the dashboard's Shareable Links.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/83a1589-filter_settings.png" width="1218" height="872" />


## FAQs

### Can I use Drill-through in Shareable Links?

Please note that [Drill-through feature](/docs/drill-through) is disabled with dashboards from Shareable Links.
