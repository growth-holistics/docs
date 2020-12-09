---
sidebar_label: "Embed Drill Through"
title: "Drill Through in Embedded Dashboard"
---

## What is Drill Through in Embed

If you want your embed users to dig deeper into the current insight of the embedded dashboard, by setting up drill through, you embed users can quickly explore additional data related to one or more data in the original embedded report. 

In order to drill through an Embedded Dashboard, just right-click on a data point from any widget and navigate to a target dashboard to get details that are filtered to that context.

<iframe width="100%" height="600px" src="https://demo.holistics.io/embed/2137d53702b64a0a398749d7?_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZXR0aW5ncyI6eyJlbmFibGVfZXhwb3J0X2RhdGEiOmZhbHNlfSwicGVybWlzc2lvbnMiOnsicm93X2Jhc2VkIjpbXX0sImZpbHRlcnMiOnsib3JkZXJfZGF0ZSI6eyJoaWRkZW4iOmZhbHNlLCJkZWZhdWx0X2NvbmRpdGlvbiI6eyJvcGVyYXRvciI6Imxhc3QiLCJ2YWx1ZXMiOlsyNV0sIm1vZGlmaWVyIjoiZGF5In19LCJnZW5kZXIiOnsiaGlkZGVuIjpmYWxzZSwiZGVmYXVsdF9jb25kaXRpb24iOnsib3BlcmF0b3IiOiJpcyIsInZhbHVlcyI6W10sIm1vZGlmaWVyIjpudWxsfX0sImFnZV9ncm91cCI6eyJoaWRkZW4iOmZhbHNlLCJkZWZhdWx0X2NvbmRpdGlvbiI6eyJvcGVyYXRvciI6ImlzIiwidmFsdWVzIjpbXSwibW9kaWZpZXIiOm51bGx9fSwicHJvZHVjdCI6eyJoaWRkZW4iOmZhbHNlLCJkZWZhdWx0X2NvbmRpdGlvbiI6eyJvcGVyYXRvciI6ImlzIiwidmFsdWVzIjpbXSwibW9kaWZpZXIiOm51bGx9fSwiaWQiOnsiaGlkZGVuIjpmYWxzZSwiZGVmYXVsdF9jb25kaXRpb24iOnsib3BlcmF0b3IiOiJpcyIsInZhbHVlcyI6W10sIm1vZGlmaWVyIjpudWxsfX0sImNvdW50cnkiOnsiaGlkZGVuIjpmYWxzZSwiZGVmYXVsdF9jb25kaXRpb24iOnsib3BlcmF0b3IiOiJpcyIsInZhbHVlcyI6W10sIm1vZGlmaWVyIjpudWxsfX0sImRhdGUiOnsiaGlkZGVuIjpmYWxzZSwiZGVmYXVsdF9jb25kaXRpb24iOnsib3BlcmF0b3IiOiJtYXRjaGVzIiwidmFsdWVzIjpbbnVsbF0sIm1vZGlmaWVyIjpudWxsfX0sImNpdGllcyI6eyJoaWRkZW4iOmZhbHNlLCJkZWZhdWx0X2NvbmRpdGlvbiI6eyJvcGVyYXRvciI6ImlzIiwidmFsdWVzIjpbXSwibW9kaWZpZXIiOm51bGx9fX0sImRyaWxsdGhyb3VnaHMiOnsiMTYwNDEiOnt9LCIxNjA0MiI6e30sIjE2MDQzIjp7fX0sImV4cCI6MTYwNzUzMjA2MywiaWF0IjoxNjA3NDg0NTQzfQ.hbPvTAHJZocIolExA-vlssxA6hKJYAxGIcxB8HHJvQA">

</iframe>

## How to Drill Through in Embed

:::info **Pre-requisite**
You must have already set up a drill-through for the dashboard inside Holistics. In order to do so, please refer to this doc about [Drill Through](/docs/drill-through.md).
:::

At first, to enable drill through in your embedded dashboard, add the `drillthroughs` value to the payload (alongside with other settings like `permissions` or `filters`).

```json
payload = {
	settings: settings,
	permissions: permissions,
	filters: filters, 
	drillthroughs: drillthroughs,
	exp: expired_time
}
```


The `drillthroughs` value comprises of the id(s) of the dashboard that you allow your embed users to drill to.

### Add destination dashboard_id to the drillthroughs

Please note that your dashboard inside Holistics may be able to drill to multiple dashboards. Thus, in order to control which dashboard you allow your application users (or embed users) to drill to, you need to add the drill-able dashboard's ID inside drillthroughs value. 

Let's say, for example, your dashboard **A** **inside Holistics** can drill to dashboard **B, C, D, E** with id **123, 456, 789, and 111** respectively. If you want your users to drill from your **embedded dashboard A** to dashboard B, C, D; just simply include id 123, 456, 789 inside drillthroughs value `drillthroughs = { }`.

```sql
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

:::info Note
In order to get the **id** of your destination dashboard, you could refer to the **its URL**.
:::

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
		# other settings of dashboard 456 go here
  },
  
  "789": {
		# other settings of dashboard 789 go here
  }

}
```

In the example above, I want to hide both filter city and country in the destination dashboard and overwrite the default filter value of country (set to Vietnam), I changed the **hidden** value to `true` and change the value inside **default_condition** to `Vietnam`.

### Continue with the rest of your setup

After done setting up drill through, you can continue with other setups to embed the dashboard into your application. For more information, please refer to [this doc](/docs/embedded-analytics/index.md#embed-your-dashboard-in-your-application)