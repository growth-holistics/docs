---
title: "Single Dashboard embedding - Controls Settings"
sidebar_label: Controls Settings
description: "Show, hide filters, and set default values for your embedded dashboard filters with Controls Settings"
image: "https://cdn.holistics.io/product/embedded-og-image-20240916-284.png"

---

<!-- Deprecated -->

## Introduction

The **Controls Settings** is used to override the default filters' value when your users view the dashboard via embed link.

<figure class='video-container'>
  <iframe src="https://cdn.holistics.io/assets/videos/Guide-embed3.0-filter.mp4" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>


## General structure of Controls Settings code

Holistics Controls Setting syntax includes: filter name, hidden, default value, and modifier. It has the following form:

```js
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

- **filter_uname:** define which filter you want to override in the embedded dashboard. We have auto-generated the filter name in our sample code.
- **values:** the value you want to auto-apply in the embedded dashboard
- **hidden:** has a boolean type, by setting it to `true`, the filter will be hidden in the embedded dashboard (but the default value has already been applied). This option will make your dashboard nicer and cleaner. 
- **modifier (optional):** only available for some of the operators in the Date filter (for example, next, last X days/months/years.

## How to add Controls Setting

**Controls Setting** is a useful functionality to override the default filter values and hide existing filters for your embedded dashboards. 

:::danger Do not use for data access restriction purposes
If you want to enforce data access restriction so that your embedded viewers cannot view unauthorized data, use [**Permission Settings**](/docs/embedded-analytics/single-dashboard/permission-settings) instead of **Controls Settings**. 

Please read more about the distinction between the two settings in the [Security](/docs/embedded-analytics/security#enforcing-data-access-control-the-right-way) documentation page.
:::

<!-- <img alt="Filter in Dashboard" title="" src="https://i.imgur.com/9XTZZgl.png" width="1464" height="828" /> -->

Let's say you want your embedded dashboard by default to present data in the last 6 months:

<img alt="Filter value" title="" src="https://cdn.holistics.io/docs/embedded/embedded-default-filter-value.png" width="562" height="245" />


To make your dashboard nicer, you can change the `hidden` property to `true`. 

The sample code is shown below:

```js
filters = {
  "order_date": {
    "hidden": true,
    "default_condition": {
      "operator": "matches",
      "values": ["last 6 months"],
      "modifier": null
    }
  },
}
```
