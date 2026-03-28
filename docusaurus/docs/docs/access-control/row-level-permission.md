---
title: "Row-level Permission"
description: "Grant row-level data access to users based on user's attributes data"
---
<!-- _This feature is currently in Beta. Please share your feedback and suggestions to us._ -->


<!-- Old doc: https://gist.github.com/nvquanghuy/221500db5aa6822a71c17534cba67286 -->

## Introduction

Row-level Permission allows you to grant filtered access for your users (aka record-level permission).

For example, you have many sales people that manage different countries, and you want each of them can only see sales data related to their assigned country.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/rlp-context.png" width="775" height="616" />

:::info Row-level Permission as-code
Holistics also supports defining row-level permissions directly in your dataset code, giving you version control over your permission rules.

**Benefits of as-code approach:**
- Define permissions alongside your dataset logic
- Version control and track changes through Git

Learn more: [**Row-level Permission (As-code)**](/docs/access-control/row-level-permission-as-code)
:::

<span id="rlp-does-not-apply-to-users-with-full-data-source-access"></span>

:::warning RLP does not apply to users with full data source access
Row-level Permission rules are **not enforced** for:
- **Admins**
- **Analysts with data source access**

These users can query raw data directly via the [SQL Editor](/docs/query-editor), so restricting their dashboard view would be inconsistent — they'd see filtered data in dashboards but full data in SQL Editor.

RLP rules **are enforced** for: Explorers, Viewers, Analysts without data source access, and embedded users.

To test your RLP setup, use a Viewer or Explorer account. See [User Types](/docs/user-types) for details.
:::

## High-level Mechanism

For Holistics to know what row-level access each user has, your users will need to have some distinct attributes associated with their accounts. We’ll then use these attributes as the basis for filtering. For that, Holistics introduces a concept called 'User Attributes'. You can define an attribute at the user level, and assign unique values for each user.

We then define a Permission Rule at the Dataset level, linking this user's attribute to the relevant dataset's field. The permission rule ensures the user attribute is applied as a filter directly to the dataset's model field whenever the dataset executes.

Now, whenever the user views a dashboard or explores a dataset, the permission rule is automatically applied, filtering the data down to whatever the user is allowed to access.


<img alt="" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/rlp-mechanism.png" width="762" height="437" />

:::caution
**Permission Rules** do not apply to Admins or Analysts with data source access. See the [warning above](#rlp-does-not-apply-to-users-with-full-data-source-access) for details.
:::

## Implementation

To understand how to set up Row-level Permission, let's walk through a simple example below.

### Use Case

You run an international eCommerce company that has multiple stores located in 6 countries: Vietnam, Indonesia, Malaysia, Singapore, Philippines, United States. For each country, you have one regional manager and many merchant managers.

You want to build a reporting system that:
- The CEO can see any data from all countries.
- Each country manager should only see data related to their country.

For example, this is what a Malaysia country manager should see (only data in Malaysia):

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/8f45f03-merchant-manager-view.png" width="1661" height="892" />

Compared with the view of the CEO on the same dashboard. S/he can see data from all countries:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/643907b-ceo-view.png" width="1663" height="939" />

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/251458a-apac-manager-view.png" width="1663" height="891" /> -->


### 1. Setting up User Attributes

We define a user attribute called 'country_access', and set this value to the relevant country managers. So something like:

You can do this by going to ["Manage Users"](https://secure.holistics.io/manage/users) and click on "Attributes" next to your user.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/rlp-set-user-attribute.png" width="867" height="524" />

```
vn_manager.country_access = ['sg'];
us_manager.country_access = ['us'];
my_manager.country_access = ['my'];
apac_manager.country_access = ['sg', 'my'];
ceo.country_access = All;
...
```

Do note a few things:

- You can set multiple values for the user attribute, for example we set country access for apac_manager to both Singapore and Malaysia above.
- Holistics uses allowlist mechanism. So by default a none-set attribute will be considered None. And that user won't be able to see any data for a permission-ruled dataset.
- For the CEO, we set their country_access value to `All`.


### 2. Setting up Permission Rule in Dataset

Navigate to the **Dataset** you want to setup permission settings, open <span class="material-icons">more_horiz</span>**>Permission Settings** modal. Click **Add permission** to create a new permission rule.

<img alt="Permision Settings" title="" src="https://cdn.holistics.io/docs/permissions/permission_setting.jpg" width="802" height="433" />

Map ``Country Code`` from Data Model **Countries** to User Attribute `country_access`.


<img alt="" title="" src="https://cdn.holistics.io/docs/readme/5ba9b5f-add-permission-rules.gif" width="1918" height="984" />

### 3. Making sure that it works as expected

From now on, when users log in to Holistics, data from all dashboards and widgets that are created from this dataset will always be restricted with the value they are allowed to see from the setup above.


To make sure your permission rules work properly, go to "**Organization Settings > View and Edit as**" under App Settings to test with each account.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/e10d149-test-rlp-rules.gif" width="1918" height="985" />



## Granting access to a group of users

If you have multiple users that you want to grant access to the same country, it's easier to put all of them in the same user group, and set the attribute at the group's level.

For example, in the below, we create groups 'US', 'SG', 'MY' and set their respective `country_access` values, and then add the relevant users to those groups.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/rlp-usergroup.png" width="684" height="454" />


In the user's attribute dialog, instead of setting a specific value, you can simply choose "Inherit from Groups", and the system auto-resolves the list of values from all the groups this user belongs to.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/rlp-inherit-group.png" width="718" height="396" />

## Determining row-level permission dynamically

The above approach works if you have few employees, and don't mind manually set their permission from time to time. If you have hundreds of employees and already have your own mapping of which countries each employee can access in your existing database. There's a better way to do this:

- Holistics exposes a system attribute called `h_email` that's set to the Holistics account's email.
- When setting up Permission Rule, we use link user's email to the mapping table that's maintained in your database.
- We don't need to set individual attribute for each user

Given the following tables in a dataset, where employees_countries contains the mapping of which countries each employee can have access to.

```dbml
Table employees {
  id integer [pk]
  email varchar
}

Table employees_countries {
  employee_id integer [ref: > employees.id]
  country_code integer [ref: > countries.code]
}

Table countries {
  code varchar [pk]
  name varchar
}

Table orders {
  id integer [pk]
  country_code varchar [ref: > countries.code]
  amount integer
}
```

Instead of setting each of your user's attributes, you can skip that step, and set the Dataset's Permission Rule to the following:

```
employees.email matches <user_attributes>.h_email
```

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/row-level-permission/rlp-email.png" width="944" height="414" />

Once that is set up, now every time the dataset is viewed, the data will be filtered down exactly to that user only.

## FAQ

### Do I have to set up Row Level Permission (RLP) for each model in the same dashboard?

No, the Permission Rule is set up 1 time at the dataset level and will be applied to all models belonged that dataset. 

After setting it correctly, all the reports created from the dataset that you have set up the permission will function as expected.

### Why are my RLP rules not working?

The most common cause is that you are testing with an **Admin** or **Analyst who has data source access**. RLP rules are not enforced for these roles because they can already query raw data via the SQL Editor.

To verify:
- Create or use a **Viewer** or **Explorer** account (e.g. `yourname+viewer@company.com`)
- Assign the relevant user attribute values to that account
- Go to **Organization Settings > View and Edit as** and switch to that account to test

### How do multiple permission rules apply to your dataset?

Multiple permission rules are combined by **AND** logic.


<!--

### 1.2 Setup for Country Managers & Regional managers

In this example, we want to achieve these 2 requirements

- For all country managers can only see the data that are relevant to their country. For example: `vn_manager1@holistics.io`, `vn_manager2@holistics.io`, and `vn_manager3@holistics.io` can see data of all merchants in Vietnam.
- For the APAC manager `apac_manager@holistics.io`, who manages Asia-Pacific countries, he will be able to see data of all merchants ins Vietnam, Singapore, Malaysia, Indonesia, and Philippines.

To achieve that, let's try another approach by leveraging Group User Attributes.

In **Group Management** view, we create Vietnam group, define a new **User Attribute** `country`, set Vietnam as its value.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/9f4f76e-edit-group-attribute.gif" width="1918" height="983" />

Then navigate back to Users Management, and add all Vietnam Managers to this group.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/9f6be2b-add-to-group.gif" width="1918" height="983" />

Create groups Singapore, Malaysia, Indonesia, and Philippines to manage other managers.

To set up for APAC Manager, you just need to add apac_manager@holistics.io to all the groups above. The `country` attribute value of APAC Manager will be inherited from these groups by default.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/fdd849f-setup-apac-manager.gif" width="1918" height="983" />

### 1.3 Setup for CEO

Since we haven't set up value for User Attributes `country` and `merchant` of CEO, their default values are inherited from groups that are empty.

To allow the CEO's account to see all merchants in all countries, change `country` and `merchant` User Attributes values to **All,** it will override any group value.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/e3723cc-all-values.gif" width="1918" height="983" />



:::info 
Please note that **Permission Rules** can be only applied to explorers and business users**,** not admins, and analysts who have access to the dataset's data warehouse.
:::



<!-- 
## Sample use-case 1

In this case, let's say you already have a data structure like the one below, each admin manages a few merchants and has an account in Holistics, and you want them to see only the data from the merchants they are managing.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/9138b50-merchant_and_admin.png" width="742" height="356" />

### Invite Merchant Admins to Holistics

Firstly, you need to [invite your admins](/docs/manage-users#invite-your-teammate-into-holistics) to Holistics with the same emails in your database.

For mass import, you can check out our API for inviting users (coming soon).

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/8da23ff-users_management.png" width="1407" height="378" />

### Setup Permission Rules in Dataset

To set up permission settings that matches the requirement above for any dataset, both `admins` and `merchant` models have to be linked and included in that same dataset.

Open the Dataset you want to setup, select Permission Settings, add a permission rule like the one below

` Users (admin) > Email: macthes User attribute h_email `

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/6c49871-permission_settings.gif" width="1024" height="575" />

From now on, whenever your admins login to Holistics, any results generated from this dataset will be filtered by their email addresses (which are being used as Holistics account name).


### Test Your Permission Rules

To make sure your permission rules work properly, use **View and edit as** under App Settings to test with each account.

For example, we impersonate user `Aalund Dani`, and the result returns only the data of the merchants that are linked to Aalund.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/dd569e1-View_and_edit_as.gif" width="1024" height="575" /> -->
