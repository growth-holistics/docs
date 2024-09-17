---
title: "Development Mode, Production Mode and Deployment (Publication)"
description: "Different view modes in Holistics's AML studio for codes in development and production."
---

## Introduction

In Holistics, **Development Mode** and **Production Modes** are two views of your analytics code base that you can toggle in the Modeling page.

<video src="https://cdn.holistics.io/docs/as-code/Development-Mode.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/as-code/Development-Mode.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## Development Mode

<!--<img alt="Dev Mode" title="" src="https://i.imgur.com/xOT61AK.png" width="1663" height="1037" />-->

In Holistics, Development Mode serves as a sandbox environment for analysts and developers to iterate and refine their data models and datasets. In this mode, you can make modifications and improvements without affecting the Production environment until you push the changes to Production.

If you decide to integrate your project with a third-party Git hosting service such as GitHub or GitLab, you can work on your isolated branch in Development Mode without affecting other team members' work. This allows for seamless collaboration and development of the project.

## Production Mode

In **Production Mode**, you have access to the finalized version of your data models and datasets that are ready for end-users to explore and build reports. It's important to note that Production Mode is **read-only**, meaning you cannot make any changes to project files in this mode. This ensures that any changes made to your project are properly tested and verified before they are released to your end-users.

## Preview Reporting Before Publishing

<video src="https://cdn.holistics.io/docs/v4/preview-reporting/demo-preview-reporting.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos,
  but don't worry, you can <a href="https://cdn.holistics.io/docs/v4/preview-reporting/demo-preview-reporting.mp4">download it</a>
  and watch it with your favorite video player!
</video>

In Development Mode, you can see the effects of your modeling changes in the Reporting layer while developing.

Once you're happy with your changes, you can publish them into production, where they then will be viewable by everyone.

This is beneficial for you to:

- Check out all reporting items (in development mode) in the current working directory.
- See how they are affected/modified by the new AML changes.
- Check for models, datasets, reports, and row-level permissions that depend on or can be affected by AML models being developed in the current working directory.

However, while you are in the Development, you cannot modify any Reporting Items (Filters or Report Widgets) or Data Delivery Items (Email Schedules, Slack Schedules, or Alerts).

## Publishing to Production (Go Live)

When you are happy with your changes in your development branch, click **Publish** on top top right corner of the page to bring your changes to the end-user.

Changes published to **Production** (master branch) are automatically applied to the Reports, Dashboards (in Reporting tab).

There are some notes about Holistics publication

- If you do not integrate your project with any 3rd party git hosting service (GitHub, GitLab,...), while the project is being published, other people cannot save their changes.
- In order to publish to production, your current branch needs to be ahead of the Production branch. If not, you will be asked to **Pull changes from Production** before proceeding with the publication.


<img alt="" title="" src="https://cdn.holistics.io/product/modeling-publish-20240917-290.png"/>


