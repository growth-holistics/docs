---
title: "Version Control with Git"
slug: "/as-code/git-version-control/"
description: "Empower your Holistics codebase with Git. Perform code branching and conduct change reviews for a more effective analytics development workflow."
---

:::info
This feature is only available on Holistics 4.0 (Analytics As-Code). Please [reach out](https://www.jotform.com/231550219234044) if you want access to Holistics 4.0.
:::

:::tip Knowledge Checkpoint
This section assumes that you are familiar with Git and Version Control concepts. In case you need a refresher, here are some excellent materials:
- [Git's offical docs - About Version Control](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
- [GitHub's doc - About Git](https://docs.github.com/en/get-started/using-git/about-git)
:::


## Introduction

In Holistics, all of your analytics code are **version-controlled with Git**. This means that you can apply your familiar Git practices like code branching, change tracking, or reverting to a previous version... via the user-friendly interface of Holistics's **AML Studio.**

![](https://cdn.holistics.io/docs/aml/40-homescreen.png)


<!-- **Benefits:**

- **Version Control**: Track and manage every change in your analytics logic.
- **Isolated Environment:** Develop your work in a branch to avoid affecting other people. Deploy only when you are confident with your changes.
- **Code Review (Merge Request)**: Have someone else double check your code before deploying to production.
- **Code Backup:** Back up your analytics logic into a separate repository for backup purposes. -->

## High-level Workflow

<!-- TODO: Add images -->

A typical workflow in AML Studio involves the following operations:

1. **Enable Development Mode:** In **Modeling 4.0** page, the **Production** mode is a "read-only" mode where you will see codes in the `master` branch which was already deployed to production. To start making changes, simply toggle to **Development mode**.

2. [**Preparing your branch**](/as-code/git-version-control/branch-management): 
    - **Work on an existing branch:** In case you return to work on an existing branch, and the branch's code is already out-dated comparing to production, you will need to click **Pull from production** to update your branch.
    - **Create a new branch:** You can also create a new branch out of the `master` branch to have access to the most up-to-date code, or create a new branch out of a development branch to further test your ideas.

3. [**Make changes & record changes**](/as-code/git-version-control/change-management): After making changes in your code base, you need to **Commit and Push** to record the changes to your code base. You can easily abort the changes that you have not committed, or even [restore](/as-code/git-version-control/version-restore) a previously committed version.
4. [**Deploy**](/as-code/development/dev-prod-mode): After you have [validated](/as-code/reporting-validation) your code and committed all changes, click **Deploy to production** to make your new and updated models & datasets available to end-users.

In reality, the development workflow may not be so straight-forward. Here are some other operations that you may need to know about:

- [**Restore a version**](/as-code/git-version-control/version-restore)
- [**Resolve merge conflicts**](/as-code/git-version-control/resolve-merge-conflicts)

<!-- TODO: Continue from here -->

## Mechanism

Behind the scenes, Holistics maintains Git repositories to host the code changes. Holistics also exposes a Git-friendly UI interface for users to commit changes and deploy to production.

There are three different Git repository concepts with Git Integration:

- **System Repository**: Git repository that Holistics maintains internally on the server for the analytics code.
- **User Repository**: Holistics-managed repository for each user.
- **External Repository**: Repository that sits on customers’ servers or Git providers (like Github or Gitlab)

You have the option to either use Holistics' default repository, or [connect to your own external Git repository](/as-code/git-version-control/external-git):

<details open><summary><b>Without External Git repository</b></summary>
<p>

<!-- ### Without External Git repository Diagram -->

<img alt="" title="" src="https://cdn.holistics.io/docs/aml/without-external.png" width="1280" height="823" />

<br/>

<img alt="" title="" src="https://cdn.holistics.io/docs/git/local-machine.png" width="8052" height="2256" />

</p>
</details>

<details open><summary><b>With External Git repository - Holistics Cloud Editor </b></summary>
<p>

<img alt="" title="" src="https://cdn.holistics.io/docs/git/cloud-editor.png" width="6039" height="1692" />

</p>
</details>

## How it works

From the user's perspective, the workflow follows a simple three-step process:

- **Create branch:** User creates a new branch (in their User Repository) to start their development.
- **Make changes & commit:** User makes their code changes and commit (to User Repository). It is then pushed automatically to System Repository.
- **Deploy:** Once happy with the changes, user presses _deploy to production._ Their code will then pushed to System Repository's `master` branch (production branch). Live reports and dashboards are updated with the new code logic.

## Development Mode vs Production Mode

<!-- Production Mode is where your analytics code is live and active. You cannot make any code changes in Production mode. You can only browse and view. Production mode is linked with System Repository's *master* branch.

Development Mode is where you do your analytics development. You will need to choose a branch in this mode.

You can toggle between Production mode and Development mode, or different branches within Development Mode for browsing purpose. It is similar to branch switching in Git. -->

Please refer to [this document](/as-code/development/dev-prod-mode) to learn more about the difference between the two modes.

## Managing branches for Development Mode

### Create branch

To start making changes, you need to create a new branch (in Development mode). You are not allowed to make changes directly to Production environment.

When creating a new branch, you're asked to choose a base branch (aka branch to fork from). If your change is new, you should fork from _master_ (production) branch.

<img alt="" title="" src="https://cdn.holistics.io/docs/git/newbranch.png" width="5120" height="2868" />

Notes before creating a new branch:

- If you have a merge conflict on your current branch, you must resolve the conflict before you can create a new branch.
- If you have any uncommitted changes on the current branch, you must commit the changes on your current branch before creating a new branch.

Once you're in a new branch, go about making your changes using Holistics's Cloud IDE. Once you're happy with it, commit your changes.

You can make as many commits as you want. Similar to software development, it's recommended that you break your changes into multiple small, meaningful commits rather than a single large one.

<img alt="" title="" src="https://cdn.holistics.io/docs/git/commit.png" width="5120" height="4804" />

### Delete branch

If there are branches that are no longer useful for development and you want to clean up them, you can delete them in branch management

<img alt="" title="" src="https://cdn.holistics.io/docs/git/delete-branch.png" width="5120" height="2900" />

However, do note that even if you delete a branch, if that branch still exists in another repository of another user and he (or she) pushes it back to System repository, it will be once again presented to your branch list.

The reason for this is that you can only delete branches in your user repository and system repository, you will be unable to touch other people's repository.

## Deploying to Production (Go Live)

When you are happy with your changes in your development branch, you can deploy them to production. Click on "Deploy to production" on top top right corner of the page.

<img alt="" title="" src="https://cdn.holistics.io/docs/git/deploy.png" width="5120" height="2104" />

Changes pushed to Production (master branch) are automatically applied to the Reports, Dashboards (Reporting tab).

In order to deploy to production, your current branch needs to be ahead of the Production branch. If not, you will be asked to Pull changes from Production before proceeding with the deployment.

## Resolving Merge Conflicts

:::tip You should know

A **merge conflict** arises when two Analysts make changes in the same line in a file, or one Analyst deletes a file but other Analyst makes edits in the same file.

:::

There are bound to be merge conflicts when you pull changes from other branches. Should this happen, Holistics will use the standard Git syntax conflict markers ([Learn more](https://git-scm.com/docs/gitattributes#Documentation/gitattributes.txt-text)) to display conflicts during merging.

The merge cannot be executed automatically because **Git** cannot determine which changes to keep, so you will need to resolve the conflicts manually.

<img alt="" title="" src="https://cdn.holistics.io/docs/git/merge-conflict.png" width="5120" height="2276" />

To resolve a merge conflict, follow these steps:

1. **Select which changes you want to keep**: their branches, your branches or both. If you want to discard a change, simply delete the corresponding code section.
2. Then, **Delete** the conflict markers.
3. **Commit** your changes.

## Syncing with External Repository

Holistics supports syncing from System repository into **your own external Git repository** stored in Github or Gitlab.

**Benefits**: The syncing will be two ways
- You can push from System Repository to External Repository for backup and external viewing purposes.
- You can make your own commits to External Repository, and push to System Repository to "deploy production"

**Develop locally:** You can use your own IDE code editors (e.g. VSCode) to do analytics development on your local environment, and deploy by simply pushing to System Repository.

**To enable Syncing with External Repository**: 
Simply go to Modeling 4.0 > Settings tab > click "Enable Git Workflow" > link to your own Github repository.

<img alt="" title="" src="https://cdn.holistics.io/docs/git/enable-git-workflow.png" width="832" height="275" />