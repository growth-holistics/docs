---
title: "Basic settings"
sidebar_label: "Basic Settings"
description: "Configure general settings for your single-dashboard embedding"
image: https://cdn.holistics.io/product/embedded-og-image-20240916-284.png
---

## Introduction

This page covers the basic settings you can configure through the **Embedded Analytics Sandbox**: things like export permissions, timezone, header visibility, and filter defaults.


## General settings

The **General Settings** section control some general aspects of the embedded dashboard, including:

- Allowing users to export the dashboard or not
- Allowing users to export raw data or not
- Showing or hiding the dashboard header panel
- Showing or hiding the dashboard control panel
- Enabling auto-run on changes

When you toggle these options on or off, the generated embedding script updates accordingly.

<VideoPlayer src="https://media.holistics.io/0711f453-single-dashboard-embedding-sandbox.mp4" />

### Auto-run on changes

By default, the embedded dashboard waits for viewers to click **Apply** after changing a filter. Set `dashboard_autorun_on_changes: true` in your JWT payload to re-run the dashboard automatically on every filter or control change:

```js
const payload = {
  settings: {
    dashboard_autorun_on_changes: true,
  },
  // ...rest of payload
};
```

This overrides the dashboard's internal [auto-run on changes](/docs/dashboards/settings#auto-run-on-changes) setting. The default is `false`.

> **Note:** Auto-run fires a query on every filter change. For dashboards with many charts or heavy queries, leaving this off avoids unexpected query costs.


## Timezone settings

Similar to normal dashboards, you can set the default timezone for an embedded dashboard and allow viewers to change the timezone:

<VideoPlayer src="https://cdn.holistics.io/docs/timezone/embedded-timezone.mp4" />

For more details, see [Timezone Settings](/docs/datetimes/timezones).

## Control settings

:::danger This is not a data security feature

Overriding filter default values is only a convenience feature. Your users can still change filter values freely on the embedded dashboard. **No data restriction is enforced**.

To enforce what data your users can access, use [**Permission Settings**](/embedded/single-dashboard/permission-settings) instead. See the [Security](/embedded/security#enforcing-data-access-control-the-right-way) documentation for more details on the difference.
:::


The **Control Settings** section lets you control what data is initially displayed by overriding the default settings of your dashboard filters. This is useful when you want to:

- **Show contextual data on load:** For example, if a user clicks "Europe" in your application, you can set the region filter to default to "Europe". That way, they see relevant data right away.
- **Improve performance:** By narrowing default filter values, you reduce the amount of data loaded initially, resulting in faster dashboard load times.

<VideoPlayer src="https://media.holistics.io/e6c70e38-single-dashboard-embedding-control-settings.mp4" />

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

**Explanations**:

- **filter_uname:** defines which filter you want to override in the embedded dashboard. This value is auto-generated.
- **default_condition:** contains the default configuration for this filter, including:
  - **operator:** the operator used in the filter (e.g., `matches`, `is`, `is not`). See [Supported Field Types and Operators](/docs/filters/#supported-field-types-and-operators) for the full list.
  - **values:** the values you want to apply to this filter in the embedded dashboard.
  - **modifier (optional):** only available for some operators in the [Date filter](/docs/filters/date-filters#introduction) (e.g., `next`/`last` X days/months/years). The modifier value specifies the time unit, such as `day`, `month`, or `year`.

**Examples:**

Set the default value of date filter `f1` to "*last 6 months*" (including the current period):

```js
"f1": {
  "default_condition": {
    "operator": "last",
    "values": ["6"],
    "modifier": "month",
    "options": {
      "include_current_period": true
    }
  }
}
```

Set the default value of field filter `f3` to "*is Asia*":

```js
"f3": {
  "default_condition": {
    "operator": "is",
    "values": ["Asia"],
    "modifier": null
  }
}
```
