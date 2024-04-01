---
title: "Version Restore"
description: "Learn how to restore your AML project to a particular version"
sidebar_label: Version Restore
---

## Introduction
Holistics supports restoring your code-based analytics project to a previous version. This feature lets you explore and make changes to data models, datasets and dashboards more freely without the fear of creating irreversible effects.

:::info Note
- **Version Restore maintains version history**. This feature creates a new version, so your version history is only appended, not deleted or modified.
- **Version restore is reversible**. You can choose to restore again to get back to where you started.
:::

<video src="https://holistics-cdn.s3.amazonaws.com/version-control/restore_demo.mp4" width="85%" autoplay="autoplay" muted loop controls/>

## How to restore a version

To revert a project to a previous version, please follow these steps:
### Step 1: Go to Source Control

Go to “Source control” tab on the left toolbar to view previous versions of your project.

<img alt="Source Control.png" title="" src="https://holistics-cdn.s3.amazonaws.com/version-control/source_control.png" width="1280" height="542" />

### Step 2: Identify the version that you want to restore back to

Let’s say that you have a version which implements some undesirable changes, identify the version that comes immediately before.

This is the version that you want to restore back to, because it contains the state of your project before the undesirable changes.

Double-check the content to make sure that you are restoring to the right version.

<img alt="Identify the version.png" title="" src="https://holistics-cdn.s3.amazonaws.com/version-control/identify_the_version.png" width="1280" height="463" />

### Step 3: Restore version

Once you have selected a version that contains the state of your AML project before the undesirable changes, initiate a version restore. 

You can initiate a version restore when viewing a particular version, or when viewing the entire version history. 

<img alt="Restore.png" title="" src="https://holistics-cdn.s3.amazonaws.com/version-control/restore.png" width="1280" height="658" />

### Step 4: View restored files in AML studio

After a version restore is completed, the latest version now contains the state of the AML project without the undesirable changes. 

You can go to the latest version and jump to relevant files in AML studio using the link on each file.

<img alt="AML studio.png" title="" src="https://holistics-cdn.s3.amazonaws.com/version-control/aml_studio.png" width="1280" height="683" />
