---
title: "Row-level Permission"
---
_This feature is currently in Beta. Please share your feedback and suggestions to us._


## Introduction

Row-level Permission allows you to grant filtered access for your users (aka record-level permission).

For example, you have many sales people that manage different regions, and you want each of them can only see sales data related to their assigned region.


## High-level Mechanism

For Holistics to know what row-level access each user has, your users will need to have some distinct attributes associated with their accounts. We’ll then use these attributes as the basis for filtering. For that, Holistics introduces a concept called 'User Attributes'. You can define an attribute at the user level, and assign unique values for each user.

We then define a Permission Rule at the Dataset level, linking this user's attribute to the relevant dataset's field. The permission rule ensures the user attribute is applied as a filter directly to the dataset's model field whenever the dataset executes.

Now, whenever the user views a dashboard or explores a dataset, the permission rule is automatically applied, filtering the data down to whatever the user is allowed to access.

<!-- 
![](https://cdn.holistics.io/docs/readme/86cecb6-dataset_permission.png) -->


![](https://cdn.holistics.io/docs/readme/62a9685-add-permission-rule.gif)


:::info 
Please note that **Permission Rules** can be only applied to explorers and business users**,** not admins, and analysts who have access to the dataset's data warehouse.
:::


## Implementation

To understand how to set up Row-level Permission, let's walk through a simple example below.

### Use Case

You run an international eCommerce company that has multiple stores located in 6 countries: Vietnam, Indonesia, Malaysia, Singapore, Philippines, United States. For each country, you have one regional manager and many merchant managers.

You want to build a reporting system that:
- The CEO can see any data from all countries.
- Each country manager should only see data related to their country.

For example, this is what a Malaysia country manager should see:

![](https://cdn.holistics.io/docs/readme/8f45f03-merchant-manager-view.png)

Compared with the view of the CEO:

![](https://cdn.holistics.io/docs/readme/643907b-ceo-view.png)

<!-- ![](https://cdn.holistics.io/docs/readme/251458a-apac-manager-view.png) -->


### Setting up User Attributes

We define a user attribute called 'country_access', and set this value to the relevant country managers. So something like:

```
vn_manager.country_access = 'Vietnam'
us_manager.country_access = 'United States'
...
```

<!-- ### 

2. Setup Permission Settings in Dataset

3. Test permission settings



### 1. Add a new User Attribute

###     1.1 Setup User Attribute for each merchant manager manually

Starting with a merchant manager, who can only see data of their merchant.

Firstly, you need to create a new attribute.

- Navigate to the user management page and click Attributes.

![](https://cdn.holistics.io/docs/readme/503048c-attributes.png)

- Click **Add or manage Attribute** to open User Attribute management modal.
- Click **Add new User Attribute,** enter the attribute name (`merchant` in this case)
- Click **Save**

![](https://cdn.holistics.io/docs/readme/48e018a-save-attribute.png)

Note:  `h_email` is a system user attribute, which cannot be modified and has `h_` as its prefix to distinguish with custom user attributes. 

After being defined, `merchant`'s value of each user will be **Inherited from groups** by default. To allow this `king_inc_manager@holistics.io` to see only data of King Inc later in dataset, you need to change the input type to **manual input,** set this attribute's value to `King Inc`, and click **Save**.

![](https://cdn.holistics.io/docs/readme/823dcb1-view-user-attributes.png)

An attribute will be created globally for all users and groups. The default value of this attribute for other users will be **Inherited from groups**, which is empty.

### 1.2 Setup for Country Managers & Regional managers

In this example, we want to achieve these 2 requirements

- For all country managers can only see the data that are relevant to their country. For example: `vn_manager1@holistics.io`, `vn_manager2@holistics.io`, and `vn_manager3@holistics.io` can see data of all merchants in Vietnam.
- For the APAC manager `apac_manager@holistics.io`, who manages Asia-Pacific countries, he will be able to see data of all merchants ins Vietnam, Singapore, Malaysia, Indonesia, and Philippines.

To achieve that, let's try another approach by leveraging Group User Attributes.

In **Group Management** view, we create Vietnam group, define a new **User Attribute** `country`, set Vietnam as its value.

![](https://cdn.holistics.io/docs/readme/9f4f76e-edit-group-attribute.gif)

Then navigate back to Users Management, and add all Vietnam Managers to this group.

![](https://cdn.holistics.io/docs/readme/9f6be2b-add-to-group.gif)

Create groups Singapore, Malaysia, Indonesia, and Philippines to manage other managers.

To set up for APAC Manager, you just need to add apac_manager@holistics.io to all the groups above. The `country` attribute value of APAC Manager will be inherited from these groups by default.

![](https://cdn.holistics.io/docs/readme/fdd849f-setup-apac-manager.gif)

### 1.3 Setup for CEO

Since we haven't set up value for User Attributes `country` and `merchant` of CEO, their default values are inherited from groups that are empty.

To allow the CEO's account to see all merchants in all countries, change `country` and `merchant` User Attributes values to **All,** it will override any group value.

![](https://cdn.holistics.io/docs/readme/e3723cc-all-values.gif)



#### 2. Add Permission Rules in Dataset

Navigate to the **Dataset** you want to setup permission settings**,** open **Permission Settings** modal. Click **Add permission** to create a new row-level permission rule.

Map **Merchant Name** from Data Model **Merchants** to User Attribute `merchant`**, Country Name** in Data Model **Countries** to User Attribute `country`.

From now on, when users log in to Holistics, data from all dashboards and widgets that are created from this dataset will always be restricted with the value they are allowed to see from the setup above.


![](https://cdn.holistics.io/docs/readme/5ba9b5f-add-permission-rules.gif)


:::info 
Please note that **Permission Rules** can be only applied to explorers and business users**,** not admins, and analysts who have access to the dataset's data warehouse.
:::

### 3. Test Your Permission Rules

To make sure your permission rules work properly, use **View and edit as** under App Settings to test with each account.

![](https://cdn.holistics.io/docs/readme/e10d149-test-rlp-rules.gif) -->



<!-- 
## Sample use-case 1

In this case, let's say you already have a data structure like the one below, each admin manages a few merchants and has an account in Holistics, and you want them to see only the data from the merchants they are managing.

![](https://cdn.holistics.io/docs/readme/9138b50-merchant_and_admin.png)

### Invite Merchant Admins to Holistics

Firstly, you need to [invite your admins](https://docs.holistics.io/docs/manage-users#invite-your-teammate-into-holistics) to Holistics with the same emails in your database.

For mass import, you can check out our API for inviting users (coming soon).

![](https://cdn.holistics.io/docs/readme/8da23ff-users_management.png)

### Setup Permission Rules in Dataset

To set up permission settings that matches the requirement above for any dataset, both `admins` and `merchant` models have to be linked and included in that same dataset.

Open the Dataset you want to setup, select Permission Settings, add a permission rule like the one below

` Users (admin) > Email: macthes User attribute h_email `

![](https://cdn.holistics.io/docs/readme/6c49871-permission_settings.gif)

From now on, whenever your admins login to Holistics, any results generated from this dataset will be filtered by their email addresses (which are being used as Holistics account name).


### Test Your Permission Rules

To make sure your permission rules work properly, use **View and edit as** under App Settings to test with each account.

For example, we impersonate user `Aalund Dani`, and the result returns only the data of the merchants that are linked to Aalund.

![](https://cdn.holistics.io/docs/readme/dd569e1-View_and_edit_as.gif) -->
