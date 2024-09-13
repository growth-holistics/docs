---
title: "Embedded Analytics - Drill-Through"
sidebar_label: "Embedded Drill-Through"
description: "Dig deeper into your data with drill-through in Embedded Analytics"
---

:::tip Knowledge Checkpoint
This documentation assumes you have gone through the following documentations:
- [Drill-Through](/docs/drill-through)
- [How to embed your Holistics Dashboard](/docs/embedded-analytics/how-to-embed-your-holistics-dashboard)
:::

## Introduction

**Drill-Through** is a great way to allow your embed users to dig deeper, explore data related to the ones currently presented, and generate more business insights. Drill-Through in embedded dashboards behave exactly like how it is in normal dashboards, aside from some additional setting up steps.

<iframe width="100%" height="800px" src="https://staging.holistics.io/embed/a2a79628223927e2ef945c37?_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZXR0aW5ncyI6eyJlbmFibGVfZXhwb3J0X2RhdGEiOmZhbHNlfSwicGVybWlzc2lvbnMiOnsicm93X2Jhc2VkIjpbXX0sImZpbHRlcnMiOnsiZGF0ZSI6eyJoaWRkZW4iOmZhbHNlLCJkZWZhdWx0X2NvbmRpdGlvbiI6eyJvcGVyYXRvciI6Imxhc3QiLCJ2YWx1ZXMiOltudWxsXSwibW9kaWZpZXIiOiJkYXkifX0sIm9yZGVyX3N0YXR1cyI6eyJoaWRkZW4iOnRydWUsImRlZmF1bHRfY29uZGl0aW9uIjp7Im9wZXJhdG9yIjoiaXMiLCJ2YWx1ZXMiOltdLCJtb2RpZmllciI6bnVsbH19LCJwcm9kdWN0X2NhdGVnb3J5Ijp7ImhpZGRlbiI6dHJ1ZSwiZGVmYXVsdF9jb25kaXRpb24iOnsib3BlcmF0b3IiOiJpcyIsInZhbHVlcyI6W10sIm1vZGlmaWVyIjpudWxsfX0sIm9yZGVyX3F1YW50aXR5Ijp7ImhpZGRlbiI6dHJ1ZSwiZGVmYXVsdF9jb25kaXRpb24iOnsib3BlcmF0b3IiOiJpcyIsInZhbHVlcyI6W10sIm1vZGlmaWVyIjpudWxsfX19LCJkcmlsbHRocm91Z2hzIjp7IjE4NDEiOnsiZmlsdGVycyI6eyJtZXJjaGFudF9uYW1lIjp7ImhpZGRlbiI6dHJ1ZSwiZGVmYXVsdF9jb25kaXRpb24iOnsib3BlcmF0b3IiOiJpcyIsInZhbHVlcyI6W10sIm1vZGlmaWVyIjpudWxsfX0sIm9yZGVyX2RhdGUiOnsiaGlkZGVuIjp0cnVlLCJkZWZhdWx0X2NvbmRpdGlvbiI6eyJvcGVyYXRvciI6Im1hdGNoZXMiLCJ2YWx1ZXMiOltudWxsXSwibW9kaWZpZXIiOm51bGx9fSwib3JkZXJfc3RhdHVzIjp7ImhpZGRlbiI6dHJ1ZSwiZGVmYXVsdF9jb25kaXRpb24iOnsib3BlcmF0b3IiOiJpcyIsInZhbHVlcyI6W10sIm1vZGlmaWVyIjpudWxsfX0sImRhdGUiOnsiaGlkZGVuIjp0cnVlLCJkZWZhdWx0X2NvbmRpdGlvbiI6eyJvcGVyYXRvciI6Im1hdGNoZXMiLCJ2YWx1ZXMiOlsibGFzdCA2IG1vbnRocyJdLCJtb2RpZmllciI6bnVsbH19fX19LCJleHAiOjE5MzA3Mjk4NDUsImlhdCI6MTYxNTM2OTg0NX0.L3_ZBMgHn2bn-daSwngis2oncHgyBScvke6Nktuwe68">

</iframe>

## How to set up Drill-Through in Embedded Dashboard

:::info **Pre-requisite**
You must have already set up drill-through for the dashboard inside Holistics..
:::

### Add `drillthroughs` to the payload

To enable drill-through in your embedded dashboard, add the `drillthroughs` value to the payload (alongside with other settings like `permissions` or `filters`).

```ruby
payload = {
  settings: settings,
  permissions: permissions,
  filters: filters, 
  drillthroughs: drillthroughs,
  exp: expired_time
}
```


The `drillthroughs` value comprises of the id(s) of the dashboard that you allow your embed users to drill to.

### Add destination dashboard_id to the `drillthroughs`

:::info Notes
Your dashboard inside Holistics may be able to drill to multiple dashboards. To control which dashboard you allow your embed users to drill to, you need to **explicitly** add the drill-able dashboard's ID to the `drillthroughs` value. 
:::

For example, your dashboard **A inside Holistics** can drill to dashboard **B, C, D, E** with id **123, 456, 789, and 111** respectively. If you want your users to drill from your **embedded dashboard A** to dashboard B, C, D only, simply include id 123, 456, 789 inside `drillthroughs` value `drillthroughs = { }`:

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

### Edit Filter Display in your destination dashboard (optional)

In case you want to hide or overwrite the default filter value for your destination dashboard, just simply add value `filter = { }` nested under the destination dashboard_id and add the filter_name you want to overwrite or hide.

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

In the example above, we want to hide both filter city and country in the destination dashboard and overwrite the default filter value of country (set to Vietnam), I changed the **hidden** value to `true` and change the value inside **default_condition** to `Vietnam`.

