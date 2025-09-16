---
title: "Set up Merge Request Workflow (for GitLab)"
description: "Learn how to setup Merge Request Workflow for GitLab in Holistics"
---

:::warning Comming soon
GitLab integration for the MR Workflow is currently in development. The instructions below are for preview purposes and will be fully available soon.
:::

## Introduction

This guide walks you through setting up the Merge Request (MR) Workflow in Holistics for GitLab repositories. The MR Workflow ensures all changes go through proper code review before reaching production, maintaining code quality and preventing errors.

## How to set up

:::info How it works
Holistics uses a **GitLab Access Token** to:
- Create Merge Requests in your repository
- Monitor MR status (open, closed, or merged)
- Automatically publish changes when MRs are merged to the `master` branch
:::

### Prerequisites

Before setting up the MR workflow, ensure you have:

- **Repository permissions**: Maintainer or owner role in the GitLab repository
- **Token permissions**: Your GitLab administrator has enabled personal access tokens
- **Network access**: For self-hosted GitLab, [Holistics IP addresses are whitelisted](/docs/data-centers#whitelist-holistics-data-center-ip-addresses)
- **Git connection**: Your GitLab repository is already [connected to Holistics](/docs/git-version-control/external-git)

### Step 1: Enable MR workflow in Holistics

1. Navigate to **Settings** > **Project Settings** > **Git Integration**
2. Toggle on **Enable MR Workflow**
3. You'll be prompted to add a GitLab Access Token

### Step 2: Create GitLab access token

Choose the appropriate token type for your needs:

- **Project access token (Recommended)**: Scoped to a specific repository, more secure for production use
- **Personal access token**: Tied to your user account, works across multiple projects but has broader permissions 

<div class="tabs-wrapper-padding">

<Tabs defaultValue="project-at"
values={[
  {label: "Project access token - Recommended", value: 'project-at'},
  {label: "Personal access token", value: 'per-at'}
]}>

<TabItem value="project-at">
1. In your GitLab project, go to **Settings > Access tokens**
    * <img alt="" title="" src="https://media.holistics.io/b55896fb-gitlab-project-access-token.png" width="300" height="100"/>
2. Click **Add new token** and configure:
   - **Token name**: `Holistics MR Integration`
   - **Expiration date**: Set to 90 days (you'll receive warnings before expiry)
   - **Role**: Select **Maintainer** (required for webhook management)
   - **Scopes**: Check **api** (required for MR and webhook operations)
3. Click **Create project access token**
4. Copy the generated token immediately (it won't be shown again)
5. Paste the token in the Holistics dialog

</TabItem>

<TabItem value="per-at">
1. In GitLab, click your avatar and go to **Edit profile > Access tokens**
    ![](https://media.holistics.io/afcddf25-gitlab-pat.png)
2. Click **Add new token** and configure:
   - **Token name**: `Holistics MR Integration`
   - **Expiration date**: Set to 90 days (you'll receive warnings before expiry)
   - **Scopes**: Check **api** (required for MR and webhook operations)
3. Click **Create personal access token**
4. Copy the generated token immediately (it won't be shown again)
5. Paste the token in the Holistics dialog

:::caution GitLab Group Restrictions
If your GitLab group has disabled personal access tokens, you'll need to use a project access token instead or contact your GitLab administrator.
:::
</TabItem>

</Tabs>

</div>

### Configure MR requirements

As an admin, you can control whether Merge Requests are mandatory for all changes or optional. This flexibility helps teams balance code review requirements with the need for quick fixes.

#### How it works

1. **Default behavior**: By default, MR is **not required**. Users can publish changes directly from Development to Production without creating a Merge Request.

2. **Enabling MR requirement**: When you toggle on "Require PR for all changes", every change must go through a Merge Request before it can be published to production. This ensures all code modifications are reviewed before going live.

#### Configuration steps

1. Navigate to **Settings** > **Project Settings** > **Git Integration**
2. Under the MR Workflow section, locate the **"Require MR for all changes"** toggle
3. Toggle it **ON** to require MRs for every change, or leave it **OFF** to allow direct publishing

#### Impact on workflow

**When MR is NOT required (default)**:
- Users can publish changes directly using the "Publish" button
- Suitable for teams that trust analysts to make small, low-risk changes
- Faster deployment for urgent fixes

**When MR is required**:
- The "Publish" button is disabled
- Users must create a MR for every change, regardless of size
- All changes go through review process
- Better for teams requiring strict change control

:::tip Choosing the right setting
Consider your team's needs:
- **Require MRs**: Best for teams with compliance requirements or those wanting strict review processes
- **Keep optional**: Suitable for experienced teams who can judge when reviews are needed
:::

## Using the MR Workflow

Once configured, the MR workflow in GitLab works similarly to the GitHub PR workflow:

1. **Create MR**: Make changes in Development, commit, and click **Create MR** to open GitLab
2. **Track status**: Holistics displays the MR status and updates it automatically
3. **Auto-publish**: When merged to master, changes publish to production automatically

For detailed usage instructions, see [Using the PR/MR Workflow](/docs/continuous-integration/pr-workflow-auto-deploy#using-the-prmr-workflow). 

## Best Practices and Additional Tips

### Customize MR templates

Standardize your merge request process with templates:

1. Create a directory `.gitlab/merge_request_templates/` in your repository
2. Add template files with the `.md` extension:
   ```
   project-root/
   └── .gitlab/
       └── merge_request_templates/
           ├── default_template.md    # Holistics uses this by default
           ├── feature.md
           └── bugfix.md
   ```

3. Template selection behavior:
   - Holistics automatically uses `default_template.md` if it exists
   - If no default template exists, Holistics selects one randomly
   - With only one template, it's used regardless of name
   - Users can manually switch templates when creating MRs

For template syntax and examples, see [GitLab's template documentation](https://docs.gitlab.com/user/project/description_templates/#create-a-merge-request-template).

### Set up branch protection

Protect your master branch to enforce the MR workflow:

1. Go to **Project Settings > Repository > Protected branches**
2. Configure protection for the `master` branch:
   - **Allowed to merge**: Maintainers only
   - **Allowed to push**: No one
3. This ensures all changes must go through merge requests