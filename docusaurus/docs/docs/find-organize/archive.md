---
title: "Content Archiving"
description: "Content Archiving feature provides a way to hide outdated items without permanently deleting them."
image: "https://media.holistics.io/a5b39f15-docs-archive-thumbnail.png"
toc_max_heading_level: 3
--- 

## Introduction

**Content Archiving** provides a way to hide outdated objects without permanently deleting them. This helps maintain a clean analytics environment while preserving access to historical content when needed.
 

<VideoPlayer src="https://media.holistics.io/c885d285-docs-intro-video.mp4" autoplay loop muted />

:::info
  - Currently available: dashboards, datasets, and data models
  - To be supported: widgets and fields
:::

#### How it works

Users use a tag to mark objects as archived. Once archived, the following happens:
  - **Visual cues**: Objects appear dimmed, show a 📦 icon, and display a banner when opened, so their archival status is always clear
  - **Functionalities**: 
    - On Reporting, objects are hidden from folders and search (unless you enable **Show archived items**), but centralized in the [Archive page](/docs/find-organize/archive#manage-archived-objects).
    - On Development, objects remain visible to preserve the file structure

For archived **dashboards** specifically:
  - [Data schedules](/docs/delivery/export-data#scheduled-delivery) and [data alerts](/docs/delivery/data-alert) are paused.
  - [Auto-run for dashboards](/docs/interactions/interact-with-canvas-dashboard#disable-dashboard-auto-run) is disabled.
  - [Shareable links](/docs/delivery/shareable-links) and [embedded links](/docs/delivery/public-embedding) continue working as usual.

## Set up
Content Archiving uses Holistics's [tagging system](/docs/find-organize/tags). A tag is designated as **Archived** and used to mark objects as archived. To setup: 
  - Go to **Admin Settings > Endorsement & Archive** and select a tag in the **Archive settings** section
  - If you don't have any tags, follow this guide to [create tags.](/docs/find-organize/tags#create-tags)

<img src="https://media.holistics.io/2d5a63dc-archive-settings.gif" alt = "Archive Settings" />

## Archive an object

Admins and analysts can archive an object by adding the archive tag to it.

<img src="https://media.holistics.io/d78bc217-archive-object.gif" alt = "Archive an object" />

## Manage archived objects

Admins and analysts can manage all archived objects through a dedicated **Archive** page on **Reporting**.

<img src="https://media.holistics.io/99076a50-archive-page.gif" alt="Managing archived objects" />

Since the Archive feature is powered by the tagging system, you can also view all associated objects with the archive tag in the `tags.aml` file on **Development**.

### Unarchive objects
Unarchiving an item removes it from the **Archive** page and show in its original location. Then, all automated features (auto-run, schedules, alerts) will be restored to their initial status.

### Delete archived objects

Deleting an archived item removes it completely from all locations in the application. This action is irreversible, so use with caution. 

## Archive recommendations

Archive recommendations identify inactive objects suitable for archival. Admins and analysts can access the **Archive recommendations** panel on the **Archive** page to review and archive them.

Objects are recommended based on these following rules:
- **Dashboard**: No views on Reporting in the past 30+ days
- **Dataset, data model, widget, field**: To be supported

<VideoPlayer src="https://media.holistics.io/82a9cf1a-docs-archive-recommendation-demo.mp4" autoplay loop muted />



## FAQs

#### 1. I couldn’t find Archive feature in our account. How can we get access to it?

This feature is available exclusively on **Holistics version 4.0** (since it’s powered by the tagging system). Please ensure you are using this version. 

If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration)

#### 2. Why can't I archive/unarchive on Reporting?
To archive/unarchive on Reporting, ensure that:
- You are an analyst or admin
- You have the **Edit** permission on the object
- Your organization has **Edit on Reporting** enabled

<img src="https://media.holistics.io/d5563b4c-docs-edit-on-reporting.png" alt="Edit on Reporting" />
