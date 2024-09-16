---
title: "Embedded Analytics - General Settings"
sidebar_label: "General Settings"
description: "Configure export settings for your Embedded Analytics"
image: "https://cdn.holistics.io/product/embedded-og-image-20240916-284.png"
---

## Introduction

The **General Settings** is the first to appear when you open the Embedded Analytics Sandbox, and it controls some general aspect of the embedded dashboard, including:
- Enabling users to export raw data or not
- Show / hide dashboard header panel
- Show / hide dashboard control panel.

<figure class='video-container'>
    <video src="https://cdn.holistics.io/docs/other-config/Hide_headerfilter.mp4" autoplay="autoplay" muted loop controls width="1920" height="1080">
    </video>
</figure>

## Export Data in Embedded Dashboard

Our embedded analytics now allow option for controlling data export within dashboards.

To restrict user access to data downloads, set **enable_export_data** to **false**.

```jsx
settings = {
  enable_export_data: false,
};
```

## Hide your Filter (Control)/Header Panel

To customize your embedded dashboards by **hiding the filter (control)** or **header panel**:

```jsx
settings = {
  ...
  "hide_header_panel": true/false,
  "hide_control_panel": true/false,
  ...
}

```
