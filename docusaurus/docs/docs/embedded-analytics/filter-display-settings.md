---
sidebar_label: "Filter Display Settings"
title: "Embedded: Filter Display Settings"
---

This Setting is used to override the default filters' value when your users view the dashboard via embed link.

<figure class='video-container'>
  <iframe src="https://cdn.holistics.io/assets/videos/Guide-embed3.0-filter.mp4" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</figure>

Holistics Filter Display Setting syntax includes: filter name, hidden, default value and modifier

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

**Filter name** is to define which filter you want to override in the embedded dashboard. We have auto-generated the filter name in our sample code.

**Default Value** is the value you want to auto-apply in the embedded dashboard

**Hidden** has boolean type, by setting it to `true`, the filter will be hidden in the embedded dashboard (but the default value has already been applied). This option will make your dashboard nicer and cleaner. 

**Modifier** (optional): only available for some of the operators in Date filter (for example, next, last X days/months/years.

## Adding Filter Display Settings

![Filter in Dashboard](https://i.imgur.com/9XTZZgl.png)

Let's say you want your embedded dashboard by default to present data in the last 6 months, the Filter Display Setting will do the job

![Filter value](https://i.imgur.com/xtHCp1o.png)

## Apply Filter Display Settings to the embed token

The code being generated from the Filter Display Settings is shown below

You can get the `filter_name` by using our Embedded Analytics Sandbox, under `filters` section.

![Filter Syntax](https://i.imgur.com/SZrxY8e.png)

For example, you want your user can only see data in the last 6 months by default. 

Let's change the `hidden` property to `true` and you dashboard will become nicer.

```jsx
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
