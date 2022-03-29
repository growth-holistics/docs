---
title: "User Access Management"
slug: "user-access-management"
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [User Roles](user-types)
- [User Attributes](user-attributes)
- [User Management](user-management)
:::

You can perform common access management operations like change a user's role, grant someone special permissions via the [User Management Dashboard](user-management).  

![](https://cdn.holistics.io/docs/user-management/01.png)


## Edit User Role

There are four user roles in Holistics. To learn more about them, refer to [User Roles](user-types).

To edit a user's role, from **User Management Dashboard**:

![](https://cdn.holistics.io/user-access-management/03.png)

1. Click *Edit*. 
2. Select the new role from the dropdown box.
3. Click *Submit*. 


## Edit User Attributes

User Attributes are users' metadata that can be used by admins to control what data each user can access in [Dataset's Row-level Permission](access-control/row-level-permission). 

To learn more about User Attributes, refer to [User Attributes](user-attributes).

To view and manage User Attributes of a User, visit the [User Management](user-management) page, and then select **Attributes** in the actions panel of a user you want to view. The **Edit User Attribute values** modal will appear, and you can view, add, or edit the values of each User Attribute.

![](https://cdn.holistics.io/docs/readme/fb2aef5-view-manage-attributes.gif)

### Add New User Attributes

To create a new attribute, click **Add or manage User Attributes** button at the bottom left of the User Attributes modal. The **User Attributes Management** will appear, and here you can add new User Attributes that are applicable to all Users and User Groups in the system.

![](https://cdn.holistics.io/docs/readme/d12f2e8-add-new-attribute.gif)

Here are settings for each User Attribute: 

- **Name**: must be standardized and unique within an organization's scope, as this will be used across Holistics AML. **Attribute's name can only contain lowercase letters, numbers, underscores, and cannot start with a number.**
- **Label**: a user-friendly way to display the Attribute name.
- **Type**: Currently there are four types: Text, TrueFalse, Number. Date. These types need to match with Dataset's field types in **[Row-level Permission](/docs/access-control/row-level-permission.md).**
    - **Text**: To specify an array of string values, for example, Country, Department...
    - **TrueFalse**: To specify `f` for false value, `t` for true value
    - **Number**: To specify an array of number values, for example, User ID, Store ID...
    - **Date:** To specify a date or date range

### Edit User Attribute values

After setting up User Attributes, you can set values of each User Attribute in **Edit User Attributes values** view.

There are 3 input types: **Inherit from Groups, Manual Input, All.**

#### Inherit from Groups

**Inherit from Groups** combines all the attribute values of all the Groups a user belongs to. This is a default type of all User Attribute, and if the user doesn't belong to any group, the value will be empty.

For example, you have a User Attribute `country` and a list of Europe managers. Instead of adding each country in Europe to each manager's `country`, you can create a group called `Europe` which its `country` attribute contains all the countries in Europe, and add all managers to that group.


![](https://cdn.holistics.io/docs/readme/98706ee-edit-group-attributes.png)


![](https://cdn.holistics.io/docs/readme/bc16999-inherit-from-groups.gif)

#### Manual Input

![](https://cdn.holistics.io/docs/readme/007a0f8-manual-input.gif)

Manual Input allows you to manually set the values of an Attribute for the User.

:::info
- You can only input the values that their types match the type of the User Attribute.
- Empty value means the User doesn't have any values for this Attribute.
:::


#### All

![](https://cdn.holistics.io/docs/readme/99373bd-all-attributes.gif)

If you want to get all available values of a Dataset's field, you can leverage the **ALL** input type. With this type**,** the user will not be restricted by permission controls tied to that Attribute.

For instance, if you have a CEO who manage all merchants and department of all countries, you only need to change his User Attribute's values to **All**.


### Delete User Attributes

![](https://cdn.holistics.io/docs/readme/6d0f9ed-delete-attribute.gif)

You can only delete a User Attribute if it is not used anywhere in Holistics. Click **Add or manage Attributes** to open **User Attributes management** modal and click **Delete** to remove the User Attribute you no longer need.

:::info
- The attribute will be deleted for **all Users and Groups** .
- Delete action cannot be undone.
- If an attribute has been used in Dataset Permission Settings, you need to delete that permission rule first.
:::



## Allow API Access 

API Access allows a user to use Holistics APIs to programmatically work with Holistics.

To enable API Access for a user, from **User Management Dashboard**:


![](https://cdn.holistics.io/user-access-management/02.png)

1. Tick *Allow API access*. 
2. Click *Submit*. 

## (Enterprise Feature) Allow/disallow exporting data 

By default, your explorers and viewers can export data as CSV or Excel when viewing the dashboard or exploring a dataset. It raises concerns about data leakage for several companies.

Holistics allows you to control this action for specific users when adding new users or editing the current users

![](https://cdn.holistics.io/user-access-management/01.png)

Please note that:
- In order to have this Action Permission Control, you need to upgrade to Enterprise. Please contact us via [support@holistics.io](mailto:support@holistics.io) for more details. 

:::info 
- Only **Admin** can edit this option
- Only **Viewers** and **Explorers** are controllable. **Admins** and **Analysts** can still export data by default and this action cannot be adjusted.
:::
