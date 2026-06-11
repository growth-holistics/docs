---
title: Restricted access by IP addresses (IP whitelisting)
description: "Restrict Holistics access to a set of approved IP addresses so only known networks can log in or call the API, keeping your workspace off-limits to outsiders."
---

:::caution Important

It is important to note that **your Shareable Links and Embedded Dashboards are publicly accessible** even if you have restricted access by IP addresses.

:::
This feature allows you to restrict access to Holistics application to only some IP addresses you define.

Go to [Settings](https://secure.holistics.io/manage/settings "Settings"), scroll down to **IP Whitelisting** and turn on `Restrict Access via IPs`. Then add the IP addresses you want to whitelist and `Save`.

Now, only the IP addresses you list here can access Holistics or using API. IP addresses out of this list will get `You do not have permission to visit this page`.

:::note
To avoid blocking yourself, the list must include your current IP.
In case you need technical support from Holistics support team, please add Holistics' Office IP address: **14.161.45.120**.
:::
