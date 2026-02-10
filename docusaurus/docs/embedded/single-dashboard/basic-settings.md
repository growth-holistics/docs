---
title: "Basic settings"
sidebar_label: "Basic Settings"
description: "Configure general settings for your single-dashboard embedding"
image: https://cdn.holistics.io/product/embedded-og-image-20240916-284.png
---

## Introduction

This page covers the basic settings you can configure through the **Embedded Analytics Sandbox** — things like export permissions, timezone, header visibility, and filter defaults.


## General settings

The **General Settings** section control some general aspects of the embedded dashboard, including:
- Allowing users to export the dashboard or not
- Allowing users to export raw data or not
- Showing or hiding the dashboard header panel
- Showing or hiding the dashboard control panel

When you toggle these options on or off, the generated embedding script updates accordingly.

<VideoPlayer src="https://media.holistics.io/0711f453-single-dashboard-embedding-sandbox.mp4" />


## Timezone settings

Similar to normal dashboards, you can set the default timezone for an embedded dashboard and allow viewers to change the timezone:

<VideoPlayer src="https://cdn.holistics.io/docs/timezone/embedded-timezone.mp4" />

For more details, see [Timezone Settings](/docs/datetimes/timezones).

## Control settings

:::danger This is not a data security feature

Hiding filters and overriding default values are only convenience features to customize the look and feel of your dashboard. **No data restriction is implemented.**

If you want to enforce data access restriction, use [**Permission Settings**](/embedded/single-dashboard/permission-settings) instead. You can find more details about the difference in the [Security](/embedded/security#enforcing-data-access-control-the-right-way) documentation.
:::


The **Control Settings** section lets you override the default settings of your dashboard filters, in case you want to present the embedded dashboard differently from how it looks in Holistics.

<VideoPlayer src="https://cdn.holistics.io/assets/videos/Guide-embed3.0-filter.mp4" />

When you change the default values and operators in the graphical filter list, your choices are reflected in the embedding code.

The code representation of each control setting has the following form:

```js
filters = {
  "filter_uname": {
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
  - **modifier (optional):** only available for some of the operators in the Date filter (for example, next, last X days/months/years.)
