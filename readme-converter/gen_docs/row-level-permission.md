---
title: "Row-level Permission (Beta)"
id: row-level-permission
---
# What is Row-level Permission (RLP)

Row-level Permission (RLP) is one of the [three types of permission control](/docs/permission-system) that Holistics supports. RLP allows you to control which record users can retrieve from the database. 

You can apply RLP in the following cases in Holistics:

- **Embedded Analytics**: Embed dashboards inside your own web application to provide your customers with curated analytics capability.
- **Shareable Link**: Share your dashboards via public links.
- **Email / Slack Schedules**: Schedule email dashboards to be sent to your employees, customers, or partners.
- **Row-level Permission for Reporting**: restrict what data users can see when logging in to Holistics
<br />

In general, you need to set up filters in Dashboards or permission settings in Datasets to control how users retrieve data when viewing or exploring data Holistics. See more details of RLP in use in each scenario below:
<br />

# RLP in Embedded Analytics

Embedded Analytics allows you to deliver analytics to your clients, investors, or managers by embedding Holistics dashboards within your own applications. Visit [Embedded Analytics Permission Settings](/docs/embedded-analytics#3-configure-embedded-analytics-sandbox) to setup RLP in Embedded Analytics.
<br />

# RLP in Shareable Links

RLP in Shareable Links allows you to control which data the public viewers can retrieve from your shareable links.

When you share a dashboard, in a Shareable Link Creation modal, you can set up RLP by mapping the appropriate dataset fields' with the data values you want to filter.

Consider our below use case, when you want to only show a merchant manager the data they are entitled to, map the merchant name (such as `Anderson LLC`) with Merchant Name field in the Dataset below.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/5262656-rlp-shareable-link.png",
        "rlp-shareable-link.png",
        899,
        513,
        "#f8f9fa"
      ]
    }
  ]
}
[/block]
Learn more about [Shareable Link Permission Settings](/docs/shareable-links#row-level-permission-permission-settings).
<br />

# RLP in Email / Slack Schedules

RLP in Email Schedules allows you to set some static filters to control what data users can see when they recieve your email.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f5293ca-rlp-in-schedule.png",
        "rlp-in-schedule.png",
        644,
        849,
        "#e7e7e8"
      ]
    }
  ]
}
[/block]
Learn more about [Email Schedules](/docs/email-schedules)
<br />

# RLP in Reporting

With RLP in reporting, you can control which record values your users can retrieve from a specific dataset or dashboard.
<br />

## **General concept of RLP in Reporting**
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/86cecb6-dataset_permission.png",
        "dataset permission.png",
        1204,
        659,
        "#f5f5f5"
      ]
    }
  ]
}
[/block]
There are two main concepts to set up RLP in Reporting:

- **Users/User Groups Attributes**: user's metadata that allows admins to manage and use in Dataset's Row-level Permission. For more information about User Attributes, visit [User Attributes docs](/docs/user-attributes).
- **Dataset Permission Settings**: Each Dataset has its own Permission Settings where you can add Permission Rules. Each Permission Rule is a dataset condition that restricts the data results generated from that dataset. You can also reference User Attributes in Permission Rules to restrict the dataset result according to the User Attribute values of the viewing users.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/62a9685-add-permission-rule.gif",
        "add-permission-rule.gif",
        1918,
        984,
        "#f0f0f0"
      ]
    }
  ]
}
[/block]

[block:callout]
{
  "type": "info",
  "body": "Please note that **Permission Rules** can be only applied to explorers and business users**,** not admins, and analysts who have access to the dataset's data warehouse.\n\nTo test your Permission Rules, use [View and Edit as](https://docs.holistics.io/docs/manage-users#view-and-edit-as-other-users) feature to impersonate your users.",
  "title": ""
}
[/block]
To understand more about how RLP in Reporting works with real use-case, please follow the sample use-case below.
<br />

## Sample use-case 1

In this case, let's say you already have a data structure like the one below, each admin manages a few merchants and has an account in Holistics, and you want them to see only the data from the merchants they are managing.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/9138b50-merchant_and_admin.png",
        "merchant and admin.png",
        742,
        356,
        "#e8edf1"
      ]
    }
  ]
}
[/block]
### Invite Merchant Admins to Holistics

Firstly, you need to [invite your admins](https://docs.holistics.io/docs/manage-users#invite-your-teammate-into-holistics) to Holistics with the same emails in your database.

For mass import, you can check out our API for inviting users (coming soon).
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/8da23ff-users_management.png",
        "users management.png",
        1407,
        378,
        "#fcfcfd"
      ]
    }
  ]
}
[/block]
### Setup Permission Rules in Dataset

To set up permission settings that matches the requirement above for any dataset, both `admins` and `merchant` models have to be linked and included in that same dataset.

Open Permission Settings of the dataset you want to set up, add a permission rule like the one below

`**Users (admin) > Email: macthes User attribute h_email**`
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/6c49871-permission_settings.gif",
        "permission settings.gif",
        1024,
        575,
        "#fbfcfa"
      ]
    }
  ]
}
[/block]
From now on, whenever your admins login to Holistics, any results generated from this dataset will be filtered by their email addresses (which are being used as Holistics account name).


### Test Your Permission Rules

To make sure your permission rules work properly, use **View and edit as** under App Settings to test with each account.

For example, we impersonate user `Aalund Dani`, and the result returns only the data of the merchants that are linked to Aalund.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/dd569e1-View_and_edit_as.gif",
        "View and edit as.gif",
        1024,
        575,
        "#edeeed"
      ]
    }
  ]
}
[/block]
## Sample use-case 2
- An international eCommerce company that has multiple stores located in 6 countries (Vietnam, Indonesia, Malaysia, Singapore, Philippines, United States). For each country, you have one regional manager and many merchant managers.
- You want to build a reporting system that:
    - A CEO can see any data from all stores in all countries.
    - Each regional manager should only see merchants relevant to their region
    - Each merchant manager can only see data they are entitled to.

For example, this is our expected result:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/643907b-ceo-view.png",
        "ceo-view.png",
        1663,
        939,
        "#f5f0f1"
      ],
      "caption": "CEO's view"
    }
  ]
}
[/block]

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/251458a-apac-manager-view.png",
        "apac-manager-view.png",
        1663,
        891,
        "#f5f0f0"
      ],
      "caption": "APAC manager's view"
    }
  ]
}
[/block]

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/8f45f03-merchant-manager-view.png",
        "merchant-manager-view.png",
        1661,
        892,
        "#f6f0f1"
      ],
      "caption": "King Inc merchant manager's view"
    }
  ]
}
[/block]
To setup this RLP system, please follow these steps below:

1. Setup User Attributes

    1.1. Setup User Attribute for each merchant manager

    1.2 Setup User Attribute for Country managers and APAC manager

    1.3 Setup User Attribute for CEO

2. Setup Permission Settings in Dataset

3. Test permission settings
<br />


### 1. Add a new User Attribute

###     1.1 Setup User Attribute for each merchant manager manually

Starting with a merchant manager, who can only see data of their merchant.

Firstly, you need to create a new attribute.

- Navigate to the user management page and click Attributes.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/503048c-attributes.png",
        "attributes.png",
        1205,
        546,
        "#fbfbfc"
      ]
    }
  ]
}
[/block]
- Click **Add or manage Attribute** to open User Attribute management modal.
- Click **Add new User Attribute,** enter the attribute name (`merchant` in this case)
- Click **Save**
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/48e018a-save-attribute.png",
        "save-attribute.png",
        1250,
        394,
        "#bdbebe"
      ]
    }
  ]
}
[/block]
Note:  `h_email` is a system user attribute, which cannot be modified and has `h_` as its prefix to distinguish with custom user attributes. 

After being defined, `merchant`'s value of each user will be **Inherited from groups** by default. To allow this `king_inc_manager@holistics.io` to see only data of King Inc later in dataset, you need to change the input type to **manual input,** set this attribute's value to `King Inc`, and click **Save**.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/823dcb1-view-user-attributes.png",
        "view-user-attributes.png",
        1282,
        453,
        "#d7d8d8"
      ]
    }
  ]
}
[/block]
An attribute will be created globally for all users and groups. The default value of this attribute for other users will be **Inherited from groups**, which is empty.

### 1.2 Setup for Country Managers & Regional managers

In this example, we want to achieve these 2 requirements

- For all country managers can only see the data that are relevant to their country. For example: `vn_manager1@holistics.io`, `vn_manager2@holistics.io`, and `vn_manager3@holistics.io` can see data of all merchants in Vietnam.
- For the APAC manager `apac_manager@holistics.io`, who manages Asia-Pacific countries, he will be able to see data of all merchants ins Vietnam, Singapore, Malaysia, Indonesia, and Philippines.

To achieve that, let's try another approach by leveraging Group User Attributes.

In **Group Management** view, we create Vietnam group, define a new **User Attribute** `country`, set Vietnam as its value.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/9f4f76e-edit-group-attribute.gif",
        "edit-group-attribute.gif",
        1918,
        983,
        "#f4f4f4"
      ]
    }
  ]
}
[/block]
Then navigate back to Users Management, and add all Vietnam Managers to this group.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/9f6be2b-add-to-group.gif",
        "add-to-group.gif",
        1918,
        983,
        "#f3f3f4"
      ]
    }
  ]
}
[/block]
Create groups Singapore, Malaysia, Indonesia, and Philippines to manage other managers.

To set up for APAC Manager, you just need to add apac_manager@holistics.io to all the groups above. The `country` attribute value of APAC Manager will be inherited from these groups by default.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/fdd849f-setup-apac-manager.gif",
        "setup-apac-manager.gif",
        1918,
        983,
        "#f3f3f4"
      ]
    }
  ]
}
[/block]
### 1.3 Setup for CEO

Since we haven't set up value for User Attributes `country` and `merchant` of CEO, their default values are inherited from groups that are empty.

To allow the CEO's account to see all merchants in all countries, change `country` and `merchant` User Attributes values to **All,** it will override any group value.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/e3723cc-all-values.gif",
        "all-values.gif",
        1918,
        983,
        "#f3f3f4"
      ]
    }
  ]
}
[/block]
<br />

### 2. Add Permission Rules in Dataset

Navigate to the **Dataset** you want to setup permission settings**,** open **Permission Settings** modal. Click **Add permission** to create a new row-level permission rule.

Map **Merchant Name** from Data Model **Merchants** to User Attribute `merchant`**, Country Name** in Data Model **Countries** to User Attribute `country`.

From now on, when users log in to Holistics, data from all dashboards and widgets that are created from this dataset will always be restricted with the value they are allowed to see from the setup above.

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/5ba9b5f-add-permission-rules.gif",
        "add-permission-rules.gif",
        1918,
        984,
        "#f0f0f0"
      ]
    }
  ]
}
[/block]

[block:callout]
{
  "type": "info",
  "body": "Please note that **Permission Rules** can be only applied to explorers and business users**,** not admins, and analysts who have access to the dataset's data warehouse.",
  "title": ""
}
[/block]
<br />

### 3. Test Your Permission Rules

To make sure your permission rules work properly, use **View and edit as** under App Settings to test with each account.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/e10d149-test-rlp-rules.gif",
        "test-rlp-rules.gif",
        1918,
        985,
        "#ebe7e8"
      ]
    }
  ]
}
[/block]
