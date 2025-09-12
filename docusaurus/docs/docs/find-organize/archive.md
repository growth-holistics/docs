---
title: "Content Archiving"
description: "Content Archiving feature provides a way to hide outdated items without permanently deleting them."
image: "https://media.holistics.io/a5b39f15-docs-archive-thumbnail.png"
toc_max_heading_level: 3
--- 

## Introduction

**Content Archiving** provides a way to hide outdated items without permanently deleting them. This helps maintain a clean analytics environment while preserving access to historical content when needed.

<img src="https://media.holistics.io/a5b39f15-docs-archive-thumbnail.png" alt = "Archive feature thumbnail" />


## Set up
Content Archiving uses Holistics's [**tagging system**](/docs/find-organize/tags). A tag is designated as an archive tag. Any object with this tag will be marked as archived. To set up:
- [Create a tag](/docs/find-organize/tags#create-tags)
- Go to **Admin Settings > Endorsement & Archive** and select your tag as the **Archive tag**

<img src="https://media.holistics.io/46258da9-docs-content-endorsement-configure-archived.png" alt = "Configure archive tag"/>

## Archive an object

Analysts and admins can archive an object by adding the archive tag to it.

<VideoPlayer src="https://media.holistics.io/b2c0206a-docs-archive-objects.mp4" autoplay loop muted />

Once an object is archived:

  - Data schedules and alerts are paused. They’ll resume automatically when the item is unarchived.
  - Shareable and embedded links continue working as usual.
  - Auto-run for dashboards is disabled.

### Supported objects
- Dashboard
- Dataset
- Data model
- Widget _(to be supported)_
- Field _(to be supported)_

## Manage archived objects

Admins and analysts can manage all archived objects through a dedicated **Archive** page in **Reporting**.

<img src="https://media.holistics.io/f54713e9-docs-archive-page.png" alt="Managing archived objects" />

<br/>

:::info
Since the Archive feature is powered by the tagging system, you can also view all associated objects with the archive tag in the `tags.aml` file on **Development**.
:::


### Unarchiving items
You can unarchive an object by removing the archive tag from it, or clicking the **Unarchive** button.

Unarchiving an item automatically make it visible in its original location and removes it from the **Archive** page. Then, all automated features (auto-run, schedules, alerts) will be restored to their initial status.

### Deleting archived items

Deleting an archived item removes it completely from all locations in the application. This action is irreversible, so use with caution. 

## Archive recommendations

:::info Coming soon
This feature is currently in development and will be released soon!
:::

Items that haven't been viewed in the past 30 days will be recommended for archival. It can be accessed via the **Archive recommendations** panel within the **Archive** page.

<VideoPlayer src="https://media.holistics.io/82a9cf1a-docs-archive-recommendation-demo.mp4" autoplay loop muted />

### Supported objects
- Dashboard: no views on Reporting in the last 30+ days
- Dataset _(to be supported)_
- Data model _(to be supported)_
- Widget _(to be supported)_
- Field _(to be supported)_

## FAQs

#### 1. I couldn’t find Archive feature in our account. How can we get access to it?

This feature is available exclusively on **Holistics version 4.0** (since it’s powered by the tagging system). Please ensure you are using this version. 

If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration)

#### 2. What would happen when I delete the archive tag?

When you delete the archive tag from the `tags.aml` file, it is permanently removed from your system. This leads to:

- All items with this tag will lose their archive status and behave like normal objects again.
- Your system will no longer have an active archive tag. To re-establish this function, you will need to designate another existing tag as archive.

#### 3. Why can't I archive/unarchive on Reporting?
To archive/unarchive on Reporting, ensure that:
- You are an analyst or admin
- You have the **Edit** permission on the object
- Your organization has **Edit on Reporting** enabled

<img src="https://media.holistics.io/d5563b4c-docs-edit-on-reporting.png" alt="Edit on Reporting" />
