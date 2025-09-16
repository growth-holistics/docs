---
title: "Set up Merge Request Workflow (for GitLab)"
description: "Learn how to setup Merge Request Workflow for GitLab in Holistics"
---

:::warning Coming Soon
This feature is under development and will be released soon!
:::

## Introduction

This guide will show you show to set up Merge Request Workflow in Holistics (specifically for GitLab)

## How to set up

:::info Notes
Holistics uses a **GitLab Access Token** to:
- Create Merge Requests in your repository
- Monitor MR status (open, closed, or merged)
- Enable necessary actions based on MR status (for e.g., auto trigger publish when the PR is merged to `master` branch)
:::

### Prerequisites

- You must be maintainer/owner of this repository or GitLab administrator.
- Personal access token has been enabled by your administrator/group owner.
- For self-hosted GitLab behind a firewall, whitelist [Holistics IP addresses](/docs/data-centers#whitelist-holistics-data-center-ip-addresses).

### Step 1: Enable MR workflow for your organization 

1. Navigate to **Settings** > **Project Settings** > **Enable PR Workflow**.
2. Toggle on **Enable PR Workflow** button.
3. You will then be prompted to add the **GitLab Access Token**.

### Step 2: Create GitLab access token

You can use either **Project access token** or **Personal access token**
* **Project access token**:  
* **Personal access token**: 

<div class="tabs-wrapper-padding">

<Tabs defaultValue="project-at"
values={[
  {label: "Project access token - Recommended", value: 'project-at'},
  {label: "Personal access token", value: 'per-at'}
]}>

<TabItem value="project-at">
1. Go to [**Project > Settings > Access tokens**](https://docs.gitlab.com/user/project/settings/project_access_tokens/) and create new token
    * <img alt="" title="" src="https://media.holistics.io/b55896fb-gitlab-project-access-token.png" width="300" height="100" />
2. **Configure Token settings**:
    * Fill in name, description for the token
    * Set an appropriate expiration date (we recommend 90 days)
    * Select the maintainer/owner role
    * Select the api scope
3. Click "**Create project access token**" and copy the token to your clipboard
4. **Copy the token** and **paste it in the Holistics dialog**

</TabItem>

<TabItem value="per-at">
1. Go to [**Edit profile > Access token > Add new token**](https://docs.gitlab.com/user/profile/personal_access_tokens/) to create new token
    * ![](https://media.holistics.io/afcddf25-gitlab-pat.png)
2. **Configure Token settings**:
    * Set an appropriate expiration date (we recommend **90 days**)
    * ![](https://media.holistics.io/5339fd25-expiration-date-gitlab.png)
3. Select **api** scope
    * ![](https://media.holistics.io/9cc81d26-gitlab-api-scope-pat.png)
4. Click "**Create token**" and copy the token to your clipboard
5. **Copy the token** and **paste it in the Holistics dialog**
</TabItem>

</Tabs>

</div>

### Set up MR is required or optional

Admin can control whether Merge Requests are mandatory for all changes or if analysts can publish small changes directly. This gives teams flexibility to balance between strict code review processes and allowing quick fixes.

#### How it works

1. **Default behavior**: By default, MR is **not required**. Users can publish changes directly from Development to Production without creating a Merge Request.

2. **Enabling MR requirement**: When you toggle on "Require PR for all changes", every change must go through a Merge Request before it can be published to production. This ensures all code modifications are reviewed before going live.

#### Configuration steps

1. Navigate to **Settings** > **Project Settings** > **Git Integration**
2. Under the PR Workflow section, locate the **"Require MR for all changes"** toggle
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

:::tip Best Practice
Consider your team's needs when deciding whether to require PRs:
- **Require MR** if you have strict compliance requirements or want to ensure all changes are reviewed
- **Keep optional** if you trust your team to use PRs for significant changes while allowing quick fixes to go through directly
:::

## Using the MR Workflow

After successfully configuring the MR workflow, you can now use it. Please refer to [using PR workflow](/docs/continuous-integration/pr-workflow-auto-deploy#using-the-pr-workflow) for more details. 

## Best Practices and Additional Tips

### Customize PR templates
- define the MR templates inside your project, under `.gitlab/merge_request_templates/mytemplate.md` where `mytemplate` is the name of your merge request template
- details can be found here: https://docs.gitlab.com/user/project/description_templates/#create-a-merge-request-template
- you can create as many templates as you want
- by default, when creating MR from Holistics, Holistics will 
    - choose the template file with the name `default_template.md`
    - if we cannot find the file with that name, we will select a random one as the template (you can always manually switch template file when creating MR)
    - if there are only 1 template in the foldet `.gitlab/merge_request_templates/`, we will set that template (regardless of its name)