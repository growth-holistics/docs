---
sidebar_label: "Embed Drill Through"
title: "Drill Through in Embedded Dashboard"
---

## What is Drill Through in Embed

If you want your embed users to dig deeper into the current insight of the embedded dashboard, by setting up drill through, you embed users can quickly explore additional data related to one or more data in the original embedded report. 

In order to drill through an Embedded Dashboard, just right-click on a data point from any widget and navigate to a target dashboard to get details that are filtered to that context.

## How to Drill Through in Embed

:::info **Pre-requisite**
You must have already set up a drill-through for the dashboard inside Holistics. In order to do so, please refer to this doc about [Drill Through](/docs/drill-through.md).
:::

After that, to enable drill-through for the embedded dashboard, you need to include `drillthroughs = {}` in your code. 

### Add destination dashboard_id to the drillthroughs

Please note that your dashboard inside Holistics may be able to drill to multiple dashboards. Thus, in order to control which dashboard you allow your application users (or embed users) to drill to, you need to add the related dashboard's ID inside drillthroughs value. 

Let's say, for example, your dashboard A **inside Holistics** can drill to dashboard B, C, D, E with id 123, 456, 789, and 111 respectively. If you want your users to drill from your embedded dashboard to dashboard B, C, D; just simply include id 123, 456, 789 inside drillthroughs value `drillthroughs = { }`.

```sql
drillthroughs = {
"123": { },

"456": { },
  
"789": { }

}
```

In order to get the id of your destination dashboard, you could refer to the dashboard URL
![get dashboard id](https://cdn.holistics.io/v3/embedded-analytics/drill-through/get-url.png)

### Edit Filter Display in your destination dashboard (optional)

In case you want to hide or overwrite the default filter value for your destination dashboard, just simply add value `filter = { }` nested under the destination dashboard_id and add the filter_name you want to overwrite or hide.

```sql
drillthroughs = {
"123": {
    filters = {
	"city_name": {
	   "hidden": true,
	   "default_condition": {
	      "operator": "is",
	      "values": [],
	      "modifier": null
	      }
	   },
	"country": {
	   "hidden": true,
	   "default_condition": {
	       "operator": "is",
	       "values": ['Vietnam'],
	       "modifier": null
	      }
	   }
     }
  },
  
  "456": { 

  },
  
  "789": {

  }

}
```

In the example above, I want to hide both filter city and country in the destination dashboard and overwrite the default filter value of country (set to Vietnam), I changed the hidden value to true and change the value inside default_condition to Vietnam.

## Apply drill_through in the Embed Token

After done setting up drill through, you need to add drillthroughs value to the payload and generate embed tokens. For more information, please refer to [this doc](/docs/embedded-analytics/integrate-into-application.md#generate-embed-tokens)