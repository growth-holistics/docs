---
title: "Migrating to API V2"
description: "Learn how to migrate from Holistics's API V1 to the newest API V1"
---

## Introduction
This documentation guides you through the process of switching from API V1 to the new API V2. This documentation provides information about the migration plan and outlines what you can expect in our new API version. Our primary goal is to help you achieve a smooth and successful transition to this latest Holistics’s API version.

## Why it is time to move to API V2
For the past few months, API V1 has been considered our legacy API. While still functional, it is not actively maintained. Meanwhile, we have been developing API V2 as a more powerful, flexible, and well-structured version of V1.

Now that API V2 has surpassed its predecessor in both functionality and experience, we feel that it’s high time we deprecated V1 & helped you migrate your applications to V2.

## Our deprecation plan for API V1

The entire API v1 will be deprecated by **November 20th, 2023**. That includes all functionalities available in these two V1 kits:

- [Users API](https://docs.holistics.io/api/v1/user-api)
- [Group API](https://docs.holistics.io/api/v1/group-api)

Be assured that we have supported all of these functionalities API in V2.

Next steps, you will need to manually update your applications that are utilizing V1 to switch them to V2.

## Equivalent functions between API V1 & API V2
<table>
<thead>
<tr>

<td><b> API V1</b></td>
<td><b> API V2</b></td>
<td><b> Changes</b></td>

</tr>
</thead>

<tbody>
<tr>
<td> [User] Get all users in a tenant with full information </td>
<td> GET - List users </td>
<td>
<ul> 
<li> Groups are in a different list, not included in each user </li>
<li> V2 applies pagination, you have to query page by page </li>
<li> V2 has user counter information </li> </ul>
</td>
</tr>

<tr>
<td> [User] Invite a new user to Holistics </td>
<td> POST - Invite Multiple Users </td>
<td> V2 allows inviting multiple emails with additional user settings, including API usage, group IDs, and data export permissions </td>
</tr>

<tr>
<td> [User] Resend invitation to user </td>
<td> POST - Resend invitation to user </td>
<td> <ul> <li> We introduced inviting multiple users API in API V2 </li>
<li> In order to make invite multiple users and resend invitation user consistent, we return the job info of created job </li> </ul> </td>
</tr>

<tr> 
<td> [User] Soft-delete a user </td>
<td> DEL - Delete a user </td>
<td> </td>
</tr>

<tr>
<td> [User] Restore a deleted user </td>
<td> POST - Restore a deleted user </td>
<td> </td>
</tr>

<tr>
<td> [User] Allow/ Revoke a user's API access </td>
<td> PUT - Update user </td>
<td> By setting attribute: allow_authentication_token: boolean </td>
</tr>

<tr>
<td> [User] Revoke Authentication Token from a user (Upcoming) </td>
<td> PUT - Update user </td>
<td> </td>
</tr>

<tr>
<td> [User] Check whether email address is already used for a user in Holistics </td>
<td> GET - Check whether an email address is already used for a user in your Holistics workspace </td>
<td> </td>
</tr>

<tr>
<td> [User] Change user role in Holistics </td>
<td> PUT - Update user </td>
<td> By setting attribute: “role”: enum
remove_groups: passing empty group_ids </td>
</tr>

<tr>
<td> [User] Find user by email address </td>
<td> </td>
<td> </td>
</tr>

<tr>
<td> [Group] Get all groups in a tenant </td>
<td> GET - List Groups </td>
<td><ul>
<li> V2 applies pagination, you have to query page by page </li>
<li> V2 includes all users’s id instead of num_user in V1 </li>
<li>V2 supports include_users </li>
</ul> </td>
</tr>

<tr>
<td> [Group] Create a new group </td>
<td> POST - Create Group </td>
<td> Response’s structure change </td>
</tr>

<tr>
<td> [Group] Update information of an existing group </td>
<td> PUT - Update a Group </td>
<td> Now included user_ids in groups </td>
</tr>

<tr>
<td> [Group] Delete an existing group </td>
<td> DEL - Delete a Group </td>
<td> </td>
</tr>

<tr>
<td> [Group] Add a user into a group </td>
<td> POST - Add User to Group </td>
<td> </td>
</tr>

<tr>
<td> [Group] Remove a user from a group </td>
<td> POST - Remove User from Group </td>
<td> </td>
</tr>
</tbody>
</table>

## FAQ
### How will the migration affect existing applications that are utilizing API V1?
- We expect no interference in your automation workflow after the migration since all functionalities of V1 are completely covered by V2
- However, since there will be some differences in the data schema (or response structure) between the two versions, you would need to follow our documents to set up precisely

### Should I do anything prior to this migration?
We suggest you check which applications will be affected by such an update, and inform your team that they will not be available during that time

### What do I do if I encounter unexpected issues?
We are committed to providing support throughout the migration. If you encounter any problems, please reach out to us at support@holistics.io for assistance.