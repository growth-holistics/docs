---
title: 'Dashboard Actions'
description: "Learn how to define actions in Holistics"
image: "https://cdn.holistics.io/product/modeling-holistics-actions-background-20240826-201.png"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';

:::warning Coming Soon
This feature is still **under development** and will be released at around the **end of August 2024**
:::

## Introduction

When viewing Data Table reports, Holistics allows Report Builders to define specific actions that users can perform at the individual row level.

![Action Background](https://cdn.holistics.io/product/modeling-holistics-actions-background-20240826-201.png)

This is useful for some scenarios such as

- Open an external website dynamically based on row value (CRM, Internal Application, etc)
- Send Emails to a specific person with pre-defined email content
- In-app Navigation between Holistics Dashboards

Currently, Holistics only enables adding **URLs** (Go To URL Action) to **Data Table**. The **URL** can be either fixed or dynamic, corresponding to the data. **Dynamic URLs** can be constructed via AQL or SQL.

## Setting-up

To Add URLs to your Data Table report

- Define the URL
- Add Go To URL Actions to your Viz Fields in Viz Setting
- Use Actions in the Report

<iframe width="560" height="315" src="https://www.youtube.com/embed/RYKEZEbAxm8?si=61_4hZ700st0YksO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Defining the URL example

The URL can be defined as a Custom Field within the Model/Dataset for better reusability or can be defined directly when adding the Action to Visualization.

```tsx
Model ticket {
	...
	dimension id {
		label: 'Ticket Id'
		type: 'text'
		definition: @sql {{ #SOURCE.id }} ;;
	}
	// Construct a Zendesk URL with Ticket Id, used in "Open in Zendesk" Action
	dimension zendesk_url {
		label: 'Zendesk URL'
		type: 'text'
		definition: @aql
			concat('https://organization.zendesk.com/api/v2/tickets/', ticket.id)
		;;
	}
	
	// Reply in Email Action
	dimension requester_email {
		label: 'Requester Email'
		type: 'text'
		definition: @sql {{ #SOURCE.requester_email }} ;;
	}
	dimension subject {
		label: 'Ticket Subject'
		type: 'text'
		definition: @sql {{ #SOURCE.subject }} ;;
	}
	// Construct a mailto URL with prefill subject and recipient
	dimension reply_in_email_url {
		label: 'Reply via Email URL'
		type: 'text'
		definition: @aql
		  concat(
				'mailto:',
			  ticket.requester_email,
			  '?subject=[Customer Support] ',
			  ticket.subject
			)
		;;
	}
}
```