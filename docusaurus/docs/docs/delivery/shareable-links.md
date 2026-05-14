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

<VideoPlayer src="https://cdn.holistics.io/product/reporting-sharable-link-overview-20240910-261.mp4" />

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

:::info SCS plan only
This feature is exclusive to customers on the **Security Compliance Suite (SCS)** plan as part of info-security requirements. [View pricing plans](https://www.holistics.io/pricing/) for more details.
:::

If you want to make sure all of your Shareable Links are protected with passwords, contact Holistics at support@holistics.io to enable this feature. 

:::info
Note that if this feature is active, permission to [enable Shareable Links](shareable-links#create-shareable-links) will be granted to only **Admin** accounts in your tenant.

Consequently, if you want both Admin and Analyst to be able to generate shareable links, you **will not be able to** enforce passwords for all created links. 
:::

## Data Restriction with Shareable Links (Row-level Permission)

Shareable Links let you control what data viewers can see by applying **Permission Settings** to each link.

<img alt="Row-level permission settings for a shareable link" title="" src="https://cdn.holistics.io/docs/readme/bc745e9-rlp-shareable.png" width="1107" height="676" />

<!-- TODO: Change to a video -->

**Example**

You have a Revenue dashboard and want to share it with two external customers:
- Customer A should only see revenue from US
- Customer B should only see revenue from VN

**How to set up**
1. Create two separate Shareable Links -- one for each customer (Link A and Link B).
2. For each link, define a permission condition in the Permission Settings section.
   - Link A: `country.code = 'US'`
   - Link B: `country.code = 'VN'`
3. Anyone opening a link will only see the data allowed by its permission condition.

## Default Filter Settings
Use **Default filter settings** in the Shareable Link settings to prefill filter values so viewers immediately see them when they first open the link. Prefilled values are only a starting point -- viewers can change them as needed.

<img alt="Default filter settings for a shareable link" title="" src="https://media.holistics.io/12afb5ae-shareable-link-modal.png" width="1218" height="872" />

Note: Dashboard default filters don't sync to existing Shareable Links; edit the link's default filters to update them.

### Hide filters
<img alt="Hide filter" title="" src="https://media.holistics.io/1425ab9d-Hide-filters.png" width="1218" height="872" />


You can hide filters from dashboard viewers by dragging them outside the canvas area in **Development mode**. When viewers access the dashboard through Shareable Links, these filters won't be visible.

:::danger This is not a data security feature

Hiding filters/controls is a visual feature only and does not restrict data access. Viewers can bypass hidden filters by modifying URL parameters or by inspecting the page and revealing hidden filters. For data security, we recommend using **[Row-level Permission](#data-restriction-with-shareable-links-row-level-permission)** instead.


::: 

## FAQs

### Can I use Drill-through in Shareable Links?

Please note that [Drill-through feature](/docs/interactions/drill-through) is disabled with dashboards from Shareable Links.
