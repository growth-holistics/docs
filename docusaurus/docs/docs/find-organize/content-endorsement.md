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

Once a tag is marked as endorsed, all objects associated with that tag will have a ✅ icon next to it. Endorsed items are prioritized over normal items in Reporting Search and in [Holistics AI answers](/docs/ai/context/semantic-and-reporting-layers#use-tags-to-signal-trust), given the same keywords.

<img src="https://media.holistics.io/9dd8c586-docs-content-endorsement-indicator.png" alt = "Endorsement indicator" />

## How-to

### Set up

Content Endorsement uses Holistics's [tagging system](/docs/find-organize/tags). Admin will designate a tag as **Endorse** and used it to mark objects as endorsed. To setup: 
  - Go to **Admin Settings > Endorsement & Archive** > **Endorsement settings**, select a tag
  - If you don't have any tags, follow this guide to [create tags.](/docs/find-organize/tags#create-tags)

<img src="https://media.holistics.io/e446d04e-docs-content-endorsement-configure-endorsement.png" alt = "Configure endorsed tag" />

### Endorse an object
Analysts and admins can endorse an object by adding the endorsed tag to it.

<VideoPlayer src="https://media.holistics.io/89b19b57-docs-content-endorsement-endorsing-an-item.mp4" autoplay loop muted />

## FAQ

#### 1. I couldn’t find Content Endorsement feature in our account. How can we get access to it?
This feature is available exclusively on **Holistics version 4.0** (since it’s powered by the tagging system). Please ensure you are using this version. 
If not, you can [migrate your Holistics instance to version 4.0](/as-code/3.0-to-4.0-migration)

#### 2. Why can't I endorse/unendorse on Reporting?
To endorse/unendorse on Reporting, ensure that:
- You are an analyst or admin
- Your organization has **Allow direct Dashboard Editing in Reporting** enabled

<img src="https://media.holistics.io/d5563b4c-docs-edit-on-reporting.png" alt="Edit on Reporting" />
