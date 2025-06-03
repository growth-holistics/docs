---
title: Embed Portal - Shared Workspace
sidebar_label: Shared Workspace
description: Enable users to share their personal dashboards with teammates and collaborate on team dashboards within their organization, with complete isolation between different organizations
---
# Shared Workspace

:::warning BETA FEATURE
This document outlines a Beta feature currently in progress. Until the Beta label is removed from both this notice and the feature in the Holistics' platform, it should not be regarded as part of our official documentation. Please note that this feature is subject to rapid, iterative changes, and the most current version may vary from what is described here.
Contact [support@holistics.io](mailto:support@holistics.io) to try it out!
:::

## Summary

Transform personal discoveries into team collaboration - users can share their personal exploration results with colleagues and collaborate on dashboards within the same embedded portal.

## Before vs. After

| Before (personal workspace only) | After (shared workspace) |
|-----------------------------------|---------------------------|
| ❌ Users cannot share their data exploration | ✅ Share data exploration and dashboards with team |
| ❌ No way to collaborate on custom dashboards | ✅ Team can work together on shared dashboards |
| ❌ Team members recreate the same reports repeatedly | ✅ Build on existing team work instead of starting over |
| ❌ Cannot create dashboards that fit organization needs | ✅ Build team dashboards that everyone can access |

## Problem & Solution

### Problem

You've enabled personal workspaces and users love them. Success breeds valuable team exploration results - users are creating insights that would benefit their teammates. Soon you're managing:

- **Users cannot share their data exploration with teammates** - valuable work stays private when it could help the whole team
- **Duplicated data exploration** - team members unknowingly recreate the same exploration
- **Collaboration barriers** - no way to work together on custom dashboards

**The Breaking Point**: You realize users are creating valuable exploration work that they cannot share, when their work could benefit the entire team.

### Solution: Shared Workspace

Shared Workspace lets users share their personal dashboards with teammates and work together to create team dashboards.

**What Shared Workspace Enables:**

**Share Personal Work:**
- Move personal dashboards to the organization's shared workspace
- Make individual data exploration available to all team members
- Convert personal work into team resources

**Collaboration:**
- Multiple members can view and edit shared dashboards
- Create new dashboards directly in the shared workspace
- Build collective team resources

## How-to/Technical Setup

Enable shared workspace by adding organization identification to your embed payload. See [Getting Started](/docs/embedded-analytics/embed-portal/getting-started) for portal creation and integration details.

```javascript
const embed_payload = {
  object_name: 'team_portal',
  object_type: 'EmbedPortal',
  embed_user_id: current_user.id,        // Required for personal workspace
  embed_org_id: current_org.id,          // Required for shared workspace
  permissions: {
    enable_personal_workspace: true,
    org_workspace_role: 'editor',         // or 'viewer' or 'no_access'
  },
  user_attributes: {
    company_id: user.company_id,
  }
};
```

**Organization Isolation**: Each `embed_org_id` creates a separate workspace. Users in Organization A cannot see any content from Organization B. Users with the same `embed_org_id` can share dashboards with each other.

### 🔒 Shared Workspace Security & Best Practices

**Security Model**: Shared workspaces maintain strict organizational boundaries - users can only collaborate within their organization and cannot share data across organizations.

For detailed security architecture explanation, see [Getting Started - Workspace Security Isolation](/docs/embedded-analytics/embed-portal/getting-started#-understanding-workspace-security-isolation).

### Shared Workspace Implementation Best Practices

```javascript
// ✅ Secure shared workspace implementation
function enableSharedWorkspace(userId, companyId, role) {
  return {
    embed_user_id: userId,
    embed_org_id: companyId,  // ✅ Reflects actual organizational boundary
    permissions: { 
      enable_personal_workspace: true,
      org_workspace_role: role  // 'viewer', 'editor', or 'no_access'
    }
  }
}

// ✅ Role-based access within organization
function updateSharedWorkspaceRole(userId, companyId, newRole) {
  return {
    embed_user_id: userId,
    embed_org_id: companyId,  // ✅ Same org boundary maintained
    user_attributes: {
      department: 'analytics',  // ✅ Additional context via attributes
      team_lead: newRole === 'manager'
    },
    permissions: { 
      enable_personal_workspace: true,
      org_workspace_role: newRole  // ✅ Role change without breaking security
    }
  }
}
```

**User Roles within Organization:**
- **`'no_access'`** - Cannot access the organization's shared workspace
- **`'viewer'`** - Can view organization dashboards but cannot create or edit them
- **`'editor'`** - Can create, edit, and delete organization dashboards

**What this enables:**
- Users can move personal dashboards to shared workspace for team access
- Teams can collaborate on shared dashboards within their organization
- Complete isolation between different organizations
