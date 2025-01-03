---
title: "Version Control with Git"
slug: "/docs/git-version-control"
description: "Empower your Holistics codebase with Git. Perform code branching and conduct change reviews for a more effective analytics development workflow."
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


:::info
This feature is only available on Holistics 4.0 (Analytics As-Code). Please [reach out](https://www.jotform.com/231550219234044) if you want access to Holistics 4.0.
:::

:::tip Knowledge Checkpoint
This section assumes that you are familiar with Git and Version Control concepts. In case you need a refresher, here are some excellent materials:
- [Git's offical docs - About Version Control](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
- [GitHub's doc - About Git](https://docs.github.com/en/get-started/using-git/about-git)
:::


## Introduction

In Holistics, all of your analytics code are **version-controlled with Git**. This means you can enjoy the benefits of Git within the Holistics development environment, such as:

- **Isolated Environment:** Multiple data builders can work on different code branches without blocking each other.
- **Audit logging:** Keeping track of the changes made to your analytics code base, knowing who modified what, 
- **Applying code review procedure** to double-check, approve and disapprove changes. Deploy only when you are confident with your changes.
- **"Time-travelling":** Reverting to a previous version in case something bad happens.

The basic features of Git are made accessible via the friendly graphical interface inside **Development**. On the other hand, advanced users still have access to all underlying Git features by using the command line.

![](https://cdn.holistics.io/docs/aml/40-homescreen.png)

## Enable Git Work Flow

Simply go to Development workspace > Settings tab > click "Enable Git Workflow".

<img alt="" title="" src="https://cdn.holistics.io/docs/git/enable-git-workflow.png" width="832" height="275" />

By default, Holistics will use a **System Repository** to keep track of code changes. You can also [connect to an external repository](/docs/git-version-control/external-git) that you manage yourself.

## High-level Workflow

A typical workflow in Development workspace involves the following operations:

1. **Enable Development Mode:** In **Development workspace** page, the **Production** mode is a "read-only" mode where you will see codes in the `master` branch which was already deployed to production. To start making changes, simply toggle to **Development mode**.

2. [**Prepare your branch**](/docs/git-version-control/branch-management): 
    - **Work on an existing branch:** In case you return to work on an existing branch, and the branch's code is already out-dated comparing to production, you will need to click **Pull from production** to update your branch.
    - **Create a new branch:** You can also create a new branch out of the `master` branch to have access to the most up-to-date code, or create a new branch out of a development branch to further test your ideas.

3. **Make changes & record changes**: After making changes in your code base, you need to **Commit and Push** to record the changes to your code base. You can easily **abort the changes** that you have not committed, or even [**restore**](/docs/git-version-control/version-restore) a previously committed version.

4. [**Validate Reports**](/docs/development/reporting-validation): Before deploying your new changes to Production, it is advisable to use the **Report Validation** feature to check if the changes have broken any downstream reports.

5. [**Deploy**](/docs/development/dev-prod-mode): After you have [**validated**](/docs/development/reporting-validation) your code and committed all changes, click **Deploy to production** to make your new and updated models & datasets available to end-users.

In reality, the development workflow may not be so straight-forward. Here are some other operations that you may need to know about:

- [**Restore a version**](/docs/git-version-control/version-restore)
- [**Resolve merge conflicts**](/docs/git-version-control/resolve-merge-conflicts)


## Mechanism

The version control feature of Holistics is powered by **Git**. Behind the scenes, Holistics tracks analytics code changes with one of the following:

- **System Repository**: A Git repository that Holistics maintains internally on the server.
- **User Repository**: A Holistics-managed repository for each user.
- **External Repository**: Repository that sits on customers’ servers or Git providers (like Github or Gitlab)

You can either use Holistics' default repository, or [connect to your own external Git repository](/docs/git-version-control/external-git):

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

<!-- ## How it works

From the user's perspective, the workflow follows a simple three-step process:

- **Create branch:** User creates a new branch (in their User Repository) to start their development.
- **Make changes & commit:** User makes their code changes and commit (to User Repository). It is then pushed automatically to System Repository.
- **Deploy:** Once happy with the changes, user presses _deploy to production._ Their code will then pushed to System Repository's `master` branch (production branch). Live reports and dashboards are updated with the new code logic. -->

<!-- ## Development Mode vs Production Mode -->

<!-- Production Mode is where your analytics code is live and active. You cannot make any code changes in Production mode. You can only browse and view. Production mode is linked with System Repository's *master* branch.

Development Mode is where you do your analytics development. You will need to choose a branch in this mode.

You can toggle between Production mode and Development mode, or different branches within Development Mode for browsing purpose. It is similar to branch switching in Git. -->

<!-- Please refer to [this document](/as-code/development/dev-prod-mode) to learn more about the difference between the two modes. -->


