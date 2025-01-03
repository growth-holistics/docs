---
title: "Revert Changes"
description: "Learn how to restore your AML project to a particular version"
sidebar_label: Revert Changes
---

## Introduction

Holistics supports two operations to help you revert the changes you have made to your analytics code: **Discard Changes** and **Version Restore.**

## Discard Changes

If you are not satisfied with all the changes you have made to a file, and **you have not committed the changes**, you can discard all changes. This is similar to the `git restore` command.

Click on the `...` symbol next to the modified file, and click **Discard Changes**. 

:::warning Note
This operation is not reversible. Once you **discarded your uncommitted changes**, you cannot recover them.
:::

<img alt="" title="" src="https://cdn.holistics.io/version-control/vc-discard-changes.png" width="574" height="543"/>


## Version Restore

:::info Note
- **Version Restore maintains version history**. This means Holistics will take the code of the older version and apply it on top of your current code as if is a new version. Your version history will not be altered.
- **Version restore is reversible**. You can choose to restore to get back to where you started.
:::

<video src="https://cdn.holistics.io/version-control/restore_demo.mp4" width="85%" autoplay="autoplay" muted loop controls/>


### Step 1: Go to Source Control

Go to “Source control” tab on the left toolbar to view previous versions of your project.

<img alt="Source Control.png" title="" src="https://cdn.holistics.io/version-control/source_control.png" width="1280" height="542" />

### Step 2: Identify the version that you want to revert back to

If you have identified the version in which you implemented some undesirable changes, most likely you will want to revert to the **immediate previous version.**

:::tip Commit frequently with a clear message
- It is beneficial to commit frequently so that when you have to revert, you do not need to re-implement too much.
- Clear commit messages and descriptions will help you identify versions more easily.
:::

<img alt="Identify the version.png" title="" src="https://cdn.holistics.io/version-control/identify_the_version.png" width="1280" height="463" />

### Step 3: Initiate version restore

To initiate the version restore process, click on the clock symbol next to the version you want to revert back to.

<img alt="" title="" src="https://cdn.holistics.io/version-control/vc-version-restore.png" width="912" height="575"/>

You can initiate a version restore when viewing a particular version, or when viewing the entire version history. 

<img alt="Restore.png" title="" src="https://cdn.holistics.io/version-control/restore.png" width="1280" height="658" />

### Step 4: View restored files in Development workspace

After a version restore is completed, your current version now contains the code of the previous "clean" version. 

You can go to the latest version and jump to relevant files in Development workspace using the link on each file.

<img alt="AML studio.png" title="" src="https://cdn.holistics.io/version-control/aml_studio.png" width="1280" height="683" />
