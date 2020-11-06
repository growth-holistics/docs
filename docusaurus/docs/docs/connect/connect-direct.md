---
title: "Direct Connection"
---

Direct Connection is the simplest method to connect to Holistics. The steps are as below:

1. Create database user (recommended).
2. Perform IP whitelisting if your DB is behind firewall.
3. Connect Holistics to your SQL database.

## 1. Create a database user

* It's recommended that you create a dedicated database user to connect to Holistics.
[Learn more here](create-db-user.md)


## 2. Allow access from Holistics IPs

* If your database is behind a firewall, please allow [access for Holistics IPs](ip-whitelisting.md).
* If you don't want or unable to whitelist our IP, consider using [Connection via Reverse Tunnel](connect-tunnel.md) instead.

## 3. Connect to Holistics

If you set up Holistics the first time, simply follow the in-app guide. If you're adding additional SQL connection, go to Settings ⇒ Data Sources ⇒ New Data Source and fill in your connection details.

![](https://cdn.holistics.io/docs/readme/bbad603-connect_new_datasource.gif)

![](https://cdn.holistics.io/docs/readme/6a8648c-Group_2285.png)

In the Data Source Connection form:
* **Display Name**: Input any name you want to represent the 
* **Share this data source with all analysts**: Allow all other 'analyst' users to have access to this data source. Learn more about [access control](/docs/permission-system.md).