---
title: "Manage Users' Personal Content"
description: "Learn how admins can directly access and manage content in users' personal workspaces without impersonation"
slug: /docs/admin/manage-users-personal-content
toc_min_heading_level: 2
toc_max_heading_level: 3
---
:::info
This feature is under development and will be available in December 2025.
:::

## Introduction
As an Admin, you can directly access and manage all content in any user's [personal workspace](/docs/workspaces.md#personal-workspace-old-private-workspace), including other admin accounts. This streamlines administrative tasks and eliminates the need for [impersonation](/docs/log-in-as-another-user) as a workaround.

### Benefits
This feature streamlines administrative tasks such as:
- Clean up unused or orphaned content in any user's personal workspace
- Resolve cross-workspace dependencies
- Manage other admin accounts (not possible via impersonation)

### Direct Management vs. Impersonation Mode
- **Direct management** is more efficient for content management tasks that span multiple users' workspaces, or accessing other admin accounts.
- **Impersonation mode** is useful for troubleshooting permission issues or testing the user experience.

## How to Access Users' Personal Content
1. Go to **Members' Spaces** in the left sidebar in **Reporting** environment. This lists the personal workspaces of all users in your organization.
2. Find the user whose personal content you need to access
3. Click on the user's name to open their workspace

<img alt="Accessing a user's personal content from the Members' Space list" title="" src="https://media.holistics.io/6cc317d3-member-spaces.png" />

:::note
For more efficient admin management, you will only see member personal spaces that contain content. If you need empty spaces to be displayed as well, please contact [support@holistics.io](mailto:support@holistics.io).
:::

## Admin Permissions on Users' Personal Workspaces
- **What admins can do**:
  - View, edit, and delete existing items
  - Create new widgets
  - Share existing items with other users
- **What admins cannot do**:
  - Create new items (except widgets)
  - Move or copy items to other users' workspaces

## FAQs

#### 1. Are admin actions in users' personal workspaces logged?
Not yet. Activity logging for admin actions in personal workspaces will be supported in a future release.

#### 2. Can I restrict which admins have this capability?
This capability is available to all users with the Admin role. If you need more granular access control, please contact support@holistics.io for a feature request.

#### 3. Why can't Admins create new items in other users' personal workspaces?
Personal workspaces are designed for individual ownership and management. Allowing Admins to create new items directly in another user's personal workspace can cause confusion about ownership and accountability.

If you need to provision content for users, consider these alternatives:
- [Impersonate the user](/docs/log-in-as-another-user) to create the items
- Create items in public workspace, and share them with the users
- Guide users to create the items themselves

If you still need to create new items in other users' personal workspaces, please contact support@holistics.io for a feature request.
