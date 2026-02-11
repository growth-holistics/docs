---
title: "Drill-through"
sidebar_label: "Drill-Through"
description: "Dig deeper into your data with drill-through in Embedded Analytics"
image: "https://cdn.holistics.io/product/embedded-og-image-20240916-284.png"

---

:::tip Knowledge checkpoint
This documentation assumes you're familiar with:
- [Drill-Through](/docs/interactions/drill-through)
- [How to embed your Holistics dashboard](/embedded)
:::

## Introduction

**Drill-through** lets your embedded users dig deeper, explore related data, and generate more business insights. Drill-through in embedded dashboards works exactly like it does in normal dashboards, with a few additional setup steps.

## How to set up drill-through in embedded dashboards

:::info **Prerequisite**
You must have already set up a drill-through for the dashboard inside Holistics.
:::

### Add `drillthroughs` to the payload

To enable drill-through in your embedded dashboard, add the `drillthroughs` value to the payload (alongside other settings like `permissions` or `filters`).

```ruby
payload = {
	settings: settings,
	permissions: permissions,
	filters: filters,
	drillthroughs: drillthroughs,
	exp: expired_time
}
```


The `drillthroughs` value contains the ID(s) of the dashboards that you allow your embedded users to drill into.

### Add destination dashboard_id to the `drillthroughs`

:::info Notes
Your dashboard inside Holistics may drill to multiple dashboards. To control which ones your embedded users can access, you need to **explicitly** add each destination dashboard's ID to the `drillthroughs` value.
:::

For example, your dashboard **A inside Holistics** can drill to dashboard **B, C, D, E** with id **123, 456, 789, and 111** respectively. If you want your users to drill from your **embedded dashboard A** to dashboard B, C, and D only, include id 123, 456, 789 inside `drillthroughs`:

```ruby
drillthroughs = {
	"123": {
		# other settings of dashboard 123 go here
	},

	"456": {
		# other settings of dashboard 456 go here
	},

	"789": {
		# other settings of dashboard 789 go here
	}

}
```

You can get the dashboard ID from its URL:

<img alt="get dashboard id" title="" src="https://cdn.holistics.io/v3/embedded-analytics/drill-through/get-url.png" width="1206" height="844" />

### Edit filter display in your destination dashboard (optional)

If you want to hide or overwrite the default filter value for your destination dashboard, add a `filters` value nested under the destination dashboard_id with the filter names you want to customize.

```ruby
drillthroughs = {
	"123": {
		filters: {
			city_name: {
				hidden: true,
				default_condition: {
					operator: "is",
					values: [],
					modifier: null
				}
			},
			country: {
				hidden: true,
				default_condition: {
					operator: "is",
					values: ['Vietnam'],
					modifier: null
				}
			}
		}
	},
	"456": {
		# other settings of dashboard 456 go here
	},
	"789": {
		# other settings of dashboard 789 go here
	}
}
```

In the example above, we hide both the city and country filters in the destination dashboard and set the default country value to Vietnam by changing **hidden** to `true` and updating the **default_condition** values.
