---
title: 'Actions'
description: "Learn how to define actions in Holistics"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';

:::warning Coming Soon
This feature is still **under development** and will be released at around the **end of June 2024**
:::

## Introduction

**Actions** in Holistics will add context and interactivity to your existing visualizations. Users will interact with your visualizations by clicking on a Data Point and the actions you set up will respond with navigation and changes.

![Actions Background](https://cdn.holistics.io/community/reporting/actions/action_community.png)

Imagine you're managing an ecommerce business and using a report to monitor total orders by customers and their locations. Action could be particularly useful when you have a list of top customers who have placed numerous orders; you can email them a thank you letter and send them a gift card by finding their addresses on Google Maps.

:::info

For now, we only support **Go to URL Action** for Table.

The URL Action is a hyperlink that points to a web-based resource either in Holistics or outside of Holistics. You can use URL actions to create an email or link to additional information about your data.

:::

## How to set up Actions?

### Pre-requisite

You have a Table Report showing the Total Orders by Users and their Country 

![Actions Sample Data](https://cdn.holistics.io/docs/v4/actions/actions_doc_table.png)

### Set up Actions

**Step 1**: Create Dimension to define the URL for the Action. In this case, you want to send email to the relevant users

```tsx
Model users {
	// Model Users definition
	
	// Dimensions List
	dimension email {
		label: 'Email'
		type: 'text'
		definition: @sql {{ #SOURCE.email }} ;;
	}
	
	// Full Name Column
	dimension full_name { 
		label: 'Full Name'
		type: 'text'
		definition: @sql {{ #SOURCE.full_name }} ;;
	}
	
	// Action send email to user
	dimension email_users {
		label: 'Mail To'
		type: 'text'
		definition: @aql concat('mailto:', users.email) ;;
	}
}
```

**Step 2**: Go to your Data Table and add Actions for your column. In this case, the User Name column

<figure class='video-container'>
    <video src="https://cdn.holistics.io/docs/v4/actions/doc_url_actions.mp4" width="100%" controls autoplay loop> Your browser doesn’t support embedded videos. 
        <a href="https://cdn.holistics.io/docs/v4/actions/doc_url_actions.mp4">Download the video</a> 
        sample here. 
    </video>
</figure>

At this step, you can add any actions as you want to your Table Column