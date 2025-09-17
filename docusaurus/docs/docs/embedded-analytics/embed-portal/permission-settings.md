---
title: "Embed Portal - Data Permission Settings"
sidebar_label: "Data Permission Settings"
description: "This guide shows you how to set up and enforce row-level permissions for your embed users"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

Holistics supports setting data permissions via row-level permissions to control which data users can access in your embed portals.

<img alt="embed portal data permission" title="Embed Portal Data Permission" src="https://media.holistics.io/2e1033af-embed-portal-data-permission.png" />

**Row-level permissions have two key parts:**

1. **Define permissions based on user attributes** - You specify which dataset fields should be restricted and which user attributes to match against
2. **Control data access through attribute values** - Different users receive different values for these attributes, which determines which specific data they can see

**Example:** A user with `region = 'US'` will only see data where the `region` field equals 'US', while a user with `region = 'EU'` will only see European data.

This approach allows you to create a single embed portal that serves multiple users or organizations while ensuring each user only sees their authorized data.

## How to set up row-level permission in embed portal

Follow these four steps to configure row-level permissions that control which data each user can access:
1. **Define user attributes** in Holistics (e.g., `region`, `company_id`)
2. **Set up permissions** in your dataset to match these attributes with specific fields
3. **Portal Permission Settings (optional)** - Set default user attributes for all users
4. **Pass user attribute values** from your backend in the embed payload

<figure class='video-container'>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/YAVjnzsRDxU?si=EoxEUdO9IlzxRmT2&mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>


### 1. Define User Attributes First

Before using user attributes in dataset permissions, you must define them in Holistics. See: [User Attributes Documentation](/docs/user-attributes)

### 2. Define permission in the dataset

In this step, you need to specify which specific field in the dataset you want to apply the row-level permission on:

```jsx
Dataset sales_data {
  // ... your models and dimensions ...  
  permission regional_access {
    field: r(orders.region) // field in dataset that you want to apply permission
    operator: 'matches_user_attribute'
    value: 'region' // user attribute 
  }
  permission company_access {
    field: r(orders.company_id) // field in dataset that you want to apply permission
    operator: 'matches_user_attribute'
    value: 'company_id' // user attribute 
  }
}
```

**Key Points:**
- The `value` must match a user attribute name you defined in Settings
- The `field` should reference the field in your dataset that you want to restrict

For more details, please refer to our doc about [**row-level permission as-code**](/docs/access-control/row-level-permission-as-code)

### 3. Portal Permission Settings (optional)

You can configure default permission settings directly in your Embed Portal. These default user attributes can be overridden in the embed token:

```jsx
EmbedPortal customer_analytics {
  objects: [
    sales_data,        // dataset
    sales_performance  // dashboards  
  ],
  // Optional: Set default user attributes (can be overridden in embed token)
  default_user_attributes {
    region: ['US']
  }
}
```

### 4. Passing user attributes from the backend via the embed payload

When generating embed tokens, include user-specific attribute values to enforce the row-level permissions you've configured.

```jsx
// Basic embed payload
const embed_payload = {
  user_attributes: {
    region: ['US'],
    company_id: [456],
  },
};
```

Now this embed portal will show rows which have: `orders.region` is `US` and `orders.company_id` is `456`

### Bypassing Permissions with `__ALL__`

You can bypass specific row-level permissions by setting the user attribute to `__ALL__`:

```jsx
const embed_payload = {
  user_attributes: {
    region: '__ALL__',  // This will let this user view all data regardless of region  
    company_id: [456],    // Still applies company_id restrictions
  }
}
```

This will be useful for cases where you want a specific user or a group of users to see all data (like CEO, regional manager, etc.)
