---
title: "Use user attributes in AQL"
description: "Use user attributes in AQL to write conditional field logic that masks sensitive data or localizes values based on the current user's assigned attributes."
sidebar_label: "Use User Attributes in AQL"

---

## Introduction
By using **[User Attribute](https://holistics.io/docs/admin/user-attributes)** in AQL, you can mask the data you don't want your users to see, or manipulate how the values will be returned based on User Attribute setup of the current logged in users. 

Please follow our examples below to understand more how it works:


## Grant access to see customer personal info only for a selected group of users
Read this case here in [Column-level Access Control](/docs/access-control/column-level-permission).

<!-- ### Use-case

You only want to display sensitive info such as user emails to the [Viewers/Explorers](https://holistics.io/docs/manage-users/#user-roles) who are in Executive or Regional Manager teams.

In this example, you will have Data Model `users` as below

<img alt="Data Model  `users`" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-hide-emails-users-data-model.png" width="312" height="338" />


### How-to
There are 3 main steps
  1. Create [User Attribute](https://holistics.io/docs/admin/user-attributes) Level and assign approriate level (*Executive*, *Regional Manager*, *Staff*, etc.) to each user
  2. Create custom field `email_censored` which only allows users who have Level assigned with *Executive* or *Regional Manager* to view, hide the original email field
  3. Test your setup


**1\. Setup User Attributes**

You need to create **[User Attribute](https://holistics.io/docs/admin/user-attributes)** `level` and set an appropriate level for each user.

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-ceo-attributes.png" width="1232" height="449" />
CEO User Attributes

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-staff-attributes.png" width="1217" height="421" />
Staff User Attributes

**2\. Create `email_censored` field**

In Data Model `users`, create a new field `email_censored` which only allows the logged-in users to see the email if 'Executive' or 'Regional Manager' matches one of the values in their User Attribute `level`. Then hide or delete the original `admin_email` field, so Explorers or Viewers won't be able to access it.


```aml
case(
    when:
    or(
        in('Executive', H.current_user.level), 
        in('Regional Manager', H.current_user.level)
    ),
    then: ecommerce_users.email,
    else: '--- 😎 CENSORED 😎 ---'
)
```

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-email-censored-based-on-user-level.png" width="2560" height="1440" />


**3\. Test**

Finally, test your setup in your datasets and dashboards using [View and Edit](https://holistics.io/docs/manage-users/#impersonation-view-and-edit-as-other-users) as feature.

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-ceo-view.png" width="1280" height="720" />
CEO's view


<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-staff-view.png" width="1280" height="689" />
Normal staff's view -->

## Display field values based on user attributes
### Use-case
Default GMV is in USD, for users who are in Singapore you want to show GMV in SGD, and for users who are in Vietnam you want to show GMV in VND.

### How-to
Firstly, set up User Attribute `currency` for each user in User Management

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-user-attribute-currency.png" width="1199" height="486" />

Then, in your Data Model or Dataset, create a new field `Localized GMV` which returns appropriate GMV value according to the currently logged in user's User Attribute `currency` 

```aml
case(
    when: in('ALL', H.current_user.currency),
    then: ecommerce_orders_master.gmv,
    when: in('SGD', H.current_user.currency),
    then: ecommerce_orders_master.gmv * 1.36,
    when: in('VND', H.current_user.currency),
    then: ecommerce_orders_master.gmv * 23180,
    else:
        ecommerce_orders_master.gmv
)
```

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-gmv-localized.png" width="933" height="670" />

Test your logic with **Edit and View as** feature

<img alt="" title="" src="https://cdn.holistics.io/docs/user-attributes/user-attributes-aml-singapore_mananger_sgd.png" width="1464" height="900" />
