---
title: "Content Endorsement"
description: "Content endorsement provides your organization a powerful way to mark trusted and reliable content and data."
image: "https://media.holistics.io/58e96d78-docs-content-endorsement-thumbnail.png"
toc_max_heading_level: 3
--- 

## Introduction

**Content Endorsement** provides your organization a powerful way to mark trusted and reliable content and data. This helps users quickly identify the best information available for wider organizational use. 

<img src="https://media.holistics.io/58e96d78-docs-content-endorsement-thumbnail.png" alt = "Content Endorsement" />

## High-level mechanism

Once a tag is marked as endorsed, all objects associated with that tag will have a ✅ icon next to it. Endorsed items are prioritized over normal items in Reporting Search, given the same keywords.

<img src="https://media.holistics.io/9dd8c586-docs-content-endorsement-indicator.png" alt = "Endorsement indicator" />

## How-to

### Set up

Content Endorsement uses Holistics's [**tagging system**](/docs/find-organize/tags). A tag is designated as an endorsed tag. Any object with this tag will be marked as endorsed. To set up:
- [Create a tag](/docs/find-organize/tags#create-tags)
- Go to **Admin Settings > Endorsement & Archive** and select your tag as the **Endorsed tag**

<img src="https://media.holistics.io/e446d04e-docs-content-endorsement-configure-endorsement.png" alt = "Configure endorsed tag" />

### Endorse an object
Analysts and admins can endorse an object by adding the endorsed tag to it.

<VideoPlayer src="https://media.holistics.io/89b19b57-docs-content-endorsement-endorsing-an-item.mp4" autoplay loop muted />

## FAQ

#### 1. I couldn’t find Content Endorsement feature in our account. How can we get access to it?
This feature is available exclusively on **Holistics version 4.0** (since it’s powered by the tagging system). Please ensure you are using this version. 
If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration)

#### 2. What would happen when I delete an endorsed tag?
When you delete an endorsed tag from the `tags.aml` file, it is permanently removed from your system. This leads to:
- All items that had this tag will lose both the tag itself and its **✅** endorsement icon.
- Your system will no longer have an active endorsed tag. To re-establish endorsement, you will need to designate another existing tag as endorsed.

#### 3. Why can't I endorse/unendorse on Reporting?
To endorse/unendorse on Reporting, ensure that:
- You are an analyst or admin
- You have the **Edit** permission on the object
- Your organization has **Edit on Reporting** enabled

<img src="https://media.holistics.io/d5563b4c-docs-edit-on-reporting.png" alt="Edit on Reporting" />