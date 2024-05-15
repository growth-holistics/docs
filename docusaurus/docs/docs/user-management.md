---
title: "User Management"
description: "With Holistics's User Management Dashboard, learn to efficiently manage user access for seamless collaboration"
---
:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [User Roles](user-types)
- [User Attributes](user-attributes)
:::

**User Management Dashboard** is used to manage the users in your Holistics tenant. This dashboard supports common user management operations such as adding new users, viewing and editing existing users’ roles/permissions, or terminating users.

To access the **User Management Dashboard**, navigate to your **Team Profile Dropdown** -> <span style= {{ verticalAlign: "middle" }} class="material-icons"> people </span>   **Users** tab.

<img alt="" title="" src="https://cdn.holistics.io/docs/user-management/01.png" width="1546" height="872" />


## Understand the User Status

There are 4 possible status for a user in the **User Management Dashboard**:

1. **Active:** A user who has accepted the invitation to join your team.
2. **Pending:** A user who has not accepted the invitation to join your team. It is important to note that **pending users are still counted toward the total users allowed in your subscription plan.**
3. **Deleted:** A user who has been terminated from your team.
4. **Public:** A special type of user created for **Embedded Analytics** dashboard and **Shareable Links**. This user can only view them and are not able to access Holistics functionalities. They are not functional users that can be accessed by persons. **Public users do not count as paid users in your subscription plan.**

If a user’s status is **Pending** or **Deleted**, their record in the dashboard would have a label displaying the corresponding state.

The dashboard does not display a status label for **Active** users.


<img alt="" title="" src="https://cdn.holistics.io/docs/user-management/02.png" width="2314" height="492" />

## Interact with the Dashboard

### Invite New Users to Your Team

To create an invitation for one or more new member(s), from **User Management Dashboard:**

1. Click *Invite User*.
2. Fill in the **Invite User** prompt with the following information of the new member(s):
    - **Email Addreses**: You are allowed to invite at most **50** new members by adding their emails into this field.
    - **Role:** If you are unsure of the differences between Holistics roles, please refer to [this document](https://docs.holistics.io/docs/permission-system#roles-and-resource-permissions-matrix).
    - **Allow API access:** Whether the new member is authorised to have API access. For more information on this feature, please refer to [this document](https://docs.holistics.io/docs/holistics-cli).
    - **Allow export data:** Whether the new member is authorised to export data. For more information on this feature, please refer to [this document](https://docs.holistics.io/docs/manage-users#allowdisallow-exporting-data-enterprise-feature).
    - **Custom Message:** An optional custom welcome message with the invitation email.
3. Click *Submit*.

<img alt="" title="" src="https://cdn.holistics.io/docs/user-management/invite-new-users.png" width="1163" height="734" />


An invitation email with a link to join Holistics would be delivered to the new member. They would need to click on Accept the invitation to activate their account.


:::info

Please be aware that the invitation link **does not** have an expiration date.

:::

<figure>
    <img src="https://cdn.holistics.io/docs/user-management/05.png" width="600" height="550" style={{ display: 'block', margin: "0 auto" }} />
    <br/>
    <figcaption style={{ textAlign: 'center', fontSize: 16, opacity: 0.6 }}> Sample invitation email</figcaption>
</figure>


### Delete/ Terminate a User
To delete a user, from **User Management Dashboard**:


<img alt="" title="" src="https://cdn.holistics.io/docs/user-management/06.png" width="2274" height="366" />


1. Click *Delete*.
2. Confirm your decision in the *Delete User* modal.

:::caution

It is important to note that **after terminating a member:**

 - The resources that they have created would not be deleted. They would retain ownership of those resources.

 - If the terminated members are the owners of important import/ export schedules, we recommend you to contact us at support@holistics.io to re-assign ownership because:
      - In the case that a schedule fails to run, failure alerts would only be sent to the schedule owner.
      - If a schedule involves Google Sheet import/ export, its jobs may fail due to authentication expiration.
:::

### Restore a User
If you have previously deleted a user and now wish to reinstate them on the platform, you can easily restore their account instead of sending another invitation. Please note that re-sending an invitation is unnecessary, as the user’s information is still retained in your Holistics system.

To restore a user, follow these steps in the **User Management** Settings:

1. Click *Restore* button next to the user you want to reinstate.
2. Confirm your decision in the *Restore User* modal.
<img alt="" title="" src="https://cdn.holistics.io/user-access-management/restore-users.png" width="1863" height="792" />

### Allow API Access

API Access allows a user to use Holistics APIs to programmatically work with Holistics.

To enable API Access for a user, from **User Management Dashboard**:


<img alt="" title="" src="https://cdn.holistics.io/user-access-management/02.png" width="2580" height="826" />

1. Tick *Allow API access*.
2. Click *Submit*.

### (Security Compliance/Enterprise Feature) Allow/Disallow Exporting Data

By default, your explorers and viewers can export data as CSV or Excel when viewing the dashboard or exploring a dataset.

Holistics allows you to control this action for specific users when adding new users or editing the current users

<img alt="" title="" src="https://cdn.holistics.io/user-access-management/01.png" width="1202" height="597" />

:::info Please note that:
- In order to have this Action Permission Control, you need to upgrade to a Security Compliance Suite (SCS) or Enterprise Plan. You can switch to a SCS Plan in-app. Please contact us via [support@holistics.io](mailto:support@holistics.io) for more details on the Enterprise plans or if you are unable to upgrade to the SCS Plan.
- Only **Admin** can edit this option
- Only **Viewers** and **Explorers** are controllable. **Admins** and **Analysts** can still export data by default and this action cannot be adjusted.
:::


## Group Management

### Create a New Group

To create a new group, go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">groups</span> Groups.



Click on <span style= {{ verticalAlign: "middle" }} class="material-icons">
add </span> **New Group**. Enter your new group name and click **Submit**.

<img alt="" title="" src="https://cdn.holistics.io/docs/user-management/07.png" width="4568" height="1552" />

