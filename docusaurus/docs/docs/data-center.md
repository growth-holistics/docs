---
title: "Data Centers"
slug: data-centers
---

## Holistics’ Data Centers

Holistics currently offers three data centers. All of them are hosted with reputable data center providers:

- Our Asia-Pacific servers (APAC) are located in Singapore
- Our Europe servers (EU) are located in Frankfurt, Germany
- Our US servers (US) are located in San Francisco


## Whitelist Holistics’ Data Center IP Addresses

If you're using [Direct Connection](https://docs.holistics.io/docs/connect/connect-direct) method, you might need to whitelist Holistics' IP addresses in order to connect properly.

Here are the IP addresses to whitelist depending on your data center: 

- **APAC**:
    - 188.166.198.14
    - 188.166.196.151
- **EU**:
    - 157.245.16.185
    - 157.245.16.186
- **US**:
    - 143.244.210.106
    - 143.244.209.90

Alternatively, find them in your **Data Source Connection Form.**

<img src="https://cdn.holistics.io/docs/data-center-4.png" width="500" height="550"   style={{ display: 'block', margin: "0 auto" }} />

<br/>

If you are not sure how to whitelist an IP address, check out our guide [here](connect/connect-direct.md). 

## How do I know which data center I'm on?

Your data center corresponds to your Holistics subdomain: 

- Asia-Pacific (APAC): `https://secure.holistics.io`
- Europe (EU): `https://eu.holistics.io`
- United States (US): `https://us.holistics.io`

Alternatively, while in-app, you can click on the <span style= {{ verticalAlign: "middle" }} class="material-icons">
help_outline</span> icon to find information about your data center.

<img src="https://cdn.holistics.io/docs/data-center-1.png"  width="610" height="400"   style={{ display: 'block', margin: "0 auto" }} />


## How do I choose a data center?

Upon registration at https://www.holistics.io/request-trial/, select your desired data center in the registration form.

<img src="https://cdn.holistics.io/docs/data-center-2.png" width="610" height="250"   style={{ display: 'block', margin: "0 auto" }} />

<br/>


When logging into Holistics, it is important to choose the correct data center.


<img src="https://cdn.holistics.io/docs/data-center-3.png" width="400" height="450"   style={{ display: 'block', margin: "0 auto" }} />

## Migrate to another Data Center

:::info Important!

Please note that we **do not** support migrating from US/EU server back to APAC server at the moment. 
:::

### Migration Process

If you already operate on one data center and need to move to another, we support this through a manual process as described below.

- Please request your migration via our Migration Request form [here](https://www.jotform.com/form/220589454934466). 
- [IP Whitelisting](https://docs.holistics.io/docs/connect/ip-whitelisting#ip-addresses-to-whitelist) for our EU (or US) application server is needed before we start the migration.
- The migration process typically takes around **6 hours - 12 hours**. 
    - During the migration, we will turn on [Maintenance Mode](settings#maintenance-mode) for your team. This means that your team, apart from users with **Admin** role, **cannot access** Holistics' features. In addition, all automated schedules (emails, Slack etc) will be paused (non-executing) during this period.
    - **All your users’ passwords will be reset**. We will need to reset your passwords during the migration.
        -  **For User Passwords:** The users would need to generate new passwords by clicking on *Forgot your password?* upon their first login to the new server. 
        -  **For Shareable Link Passwords:** All passwords would be reset and you will need to configure them manually again. Please refer [this document](delivery/shareable-links#protect-shareable-links-with-password) for more information on how to setup password for your shareable links.

Please take note that **your existing Holistics account will be safe**. We don’t foresee any risk that your existing models, datasets, and reports will be modified or removed. Therefore, in case any unexpected scenario arises,** we can always retry the migration**.

### Old Tenant's Retention Period

After the migration, all users will retain access to their old Holistics workspace for **4 weeks**. This is a precautionary measure to help your team confirm the migration is done correctly. 

After the 4-week period, the old workspace will be deprecated automatically. 

### Best practices for a successful migration 

### ✅ Read the migration doc carefully and prepare the necessary resources needed for the migration. 

It is advisable to consider the pros and cons of the migration scrupulously. Please do not hesitate to reach out for Holistics agents if you need more professional consultation before coming to a decision.

### ✅ Check carefully for anomalies after the migration and inform Holistics ASAP so that we can retry the migration. 

Your old tenant, along with all your information, will not be modified or removed for a set time period. Therefore, if errors arise from the current migration, Holistics can safely retry it. 

### ❌ Rush to create new definitions (reports, data models, etc.) without confirming the migration is accurate.
In the case that a migration needs to be rerun, you will risk losing all newly created definitions. 





For more information, please contact us at support@holistics.io, and we will assist you on a case-by-case basis.




