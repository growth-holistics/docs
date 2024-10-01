---
title: Embedded Analytics - Basic Settings
sidebar_label: Basic Settings
description: Introducing general settings for your Embedded Dashboards
image: https://cdn.holistics.io/product/embedded-og-image-20240916-284.png
---

## Introduction

In this document, we will walk you through the basic settings that you can configure interactively through the **Embedded Analytics Sandbox**.


## General Settings

The **General Settings** controls some general aspect of the embedded dashboard, including:
- Allowing users to export raw data or not
- Showing or hiding dashboard header panel
- Showing or hiding dashboard control panel.

When you toggle on/off the options, the generated embedding script will be updated accordingly.

<!-- <figure class='video-container'>
    <video src="https://cdn.holistics.io/docs/other-config/Hide_headerfilter.mp4" autoplay="autoplay" muted loop controls width="1920" height="1080">
    </video>
</figure> -->

<!-- TODO: New gif -->


## Timezone settings

Similar to with normal dashboards, you can also set the default timezone for an embedded dashboard, and allow viewers to flexibly change the timezone as follows:

<figure class='video-container'>
    <video src="https://cdn.holistics.io/docs/timezone/embedded-timezone.mp4" autoplay="autoplay" muted loop controls width="2030" height="1080">
    </video>
</figure>

For more detailed information, please refer to our dedicated doc for[**Timezone Settings**](/docs/datetimes/timezones)

## Permission Settings
Please refer to our dedicated doc for this topic: [**Permission Settings for Embedded Analytics**](/docs/embedded-analytics/permission-settings)


## Control Settings

:::danger This is not a data security feature

Hiding filters and overriding default values are only convenience features to customize the look and feel of your dashboard. **No data restriction is implemented.**

If you want to enforce data access restriction, please use [**Permission Settings**](/docs/embedded-analytics/permission-settings) instead of Controls Settings. 

You can find more details about the difference between the two settings in the [**Security**](/docs/embedded-analytics/security#enforcing-data-access-control-the-right-way) documentation. 
:::


The **Controls Settings** section allows you to override the default settings of your dashboard filters, in case you want to present the Embedded Dashboard differently from how it looks when viewed directly in Holistics.

<figure class='video-container'>
  <iframe src="https://cdn.holistics.io/assets/videos/Guide-embed3.0-filter.mp4" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

Similar with other settings, when you change the default values and operators in the graphical filter list, your choice will be reflected to the embedding code.

The code representation of each Control Setting has the follow form:

```jsx
filters = {
  "filter_uname": {
    "hidden": false,
    "default_condition": {
      "operator": "expected_operator",
      "values": [
        "expected_value"
      ],
      "modifier": null
    }
  },
}
```

Explanations:

- **filter_uname:** defines which filter you want to override in the embedded dashboard. This value is auto-generated.
- **default_condition**: contains the default configurations for this filter, including:
  - **operator**: the operator used in the filter
  - **values:** the value you want to apply to this filter in the embedded dashboard
  - **modifier (optional):** only available for some of the operators in Date filter (for example, next, last X days/months/years.)
- **hidden:** has boolean type, by setting it to `true`, the filter will be hidden in the embedded dashboard (but the default value has already been applied). This option will make your dashboard nicer and cleaner. 
