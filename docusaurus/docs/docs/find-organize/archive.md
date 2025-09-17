---
title: "Content Archiving"
description: "Content Archiving feature provides a way to hide outdated items without permanently deleting them."
image: "https://media.holistics.io/a5b39f15-docs-archive-thumbnail.png"
toc_max_heading_level: 3
--- 

## Introduction

**Content Archiving** provides a way to hide outdated items without permanently deleting them. This helps maintain a clean analytics environment while preserving access to historical content when needed.

<VideoPlayer src="https://media.holistics.io/c885d285-docs-intro-video.mp4" autoplay loop muted />

With archived dashboards:
  - [Data schedules](/docs/delivery/export-data#scheduled-delivery) and [data alerts](/docs/delivery/data-alert) are paused.
  - [Shareable links](/docs/delivery/shareable-links) and [embedded links](/docs/delivery/public-embedding) continue working as usual.
  - [Auto-run for dashboards](/docs/interactions/interact-with-canvas-dashboard#disable-dashboard-auto-run) is disabled.

#### Supported objects
- Dashboard
- Dataset
- Data model
- Widget _(to be supported)_
- Field _(to be supported)_

## Set up
Content Archiving uses Holistics's [**tagging system**](/docs/find-organize/tags). A tag is designated as an archive tag. Any object with this tag will be marked as archived. To set up:
- [Create a tag](/docs/find-organize/tags#create-tags)
- Go to **Admin Settings > Endorsement & Archive** and choose a tag as the **Archive tag**

## Archive an object

Analysts and admins can archive an object by adding the archive tag to it.

<img src="https://media.holistics.io/d78bc217-archive-object.gif" alt = "Archive an object" />

## Manage archived objects

Admins and analysts can manage all archived objects through a dedicated **Archive** page on **Reporting**.

:::info
Since the Archive feature is powered by the tagging system, you can also view all associated objects with the archive tag in the `tags.aml` file on **Development**.
:::

<img src="https://media.holistics.io/99076a50-archive-page.gif" alt="Managing archived objects" />

<br/>

### Unarchive items
Unarchiving an item removes it from the **Archive** page and show in its original location. Then, all automated features (auto-run, schedules, alerts) will be restored to their initial status.

### Delete archived items

Deleting an archived item removes it completely from all locations in the application. This action is irreversible, so use with caution. 

## Archive recommendations

In the **Archive recommendations** panel within the **Archive** page, inactive items are recommended for archival with the following rules:

- Dashboard: No views in the past 30+ days
- Dataset, data model, widget, field: _to be supported_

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
