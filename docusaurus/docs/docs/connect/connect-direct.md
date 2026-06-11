---
title: "Direct Connection"
description: "Set up a direct database connection in Holistics by creating a dedicated user, whitelisting Holistics IPs, and entering your credentials in Data Sources."
---

Direct Connection is the simplest method to connect to Holistics. The steps are as below:

1. Create database user (recommended).
2. Perform IP whitelisting if your DB is behind firewall.
3. Connect Holistics to your SQL database.

## Steps

### 1. Create a database user

* It's recommended that you create a dedicated database user to connect to Holistics.
[Learn more here.](create-db-user.md)


### 2. Allow DB connection from Holistics servers

* **IP Whitelisting:** If your database is behind a firewall, please allow [access for Holistics IPs](ip-whitelisting.md).
* **Remote Database Connection:** For some databases (PostgreSQL, MySQL), you might need to make sure [remote connection is allowed](allow-remote-connections.md).
* **or Reverse Tunnel:** If you're unable to whitelist our IP or allow remote connection, consider using [Connection via Reverse Tunnel](connect-tunnel/index.md) instead.

### 3. Connect to Holistics

If you set up Holistics the first time, simply follow the in-app guide. If you're adding additional SQL connection, go to Settings ⇒ Data Sources ⇒ New Data Source and fill in your connection details.

![Connect New Data Source](https://cdn.holistics.io/docs/readme/bbad603-connect_new_datasource.gif)

![Data Source Connection Form](https://cdn.holistics.io/docs/readme/6a8648c-Group_2285.png)

In the Data Source Connection form:
* **Display Name**: Input any name you want to represent the 
* **Share this data source with all analysts**: Allow all other 'analyst' users to have access to this data source. Learn more about [access control](/docs/admin/permission-system.md).

## Invite others to help you with the connection

If you don't have access to your database, you can invite members who have database credentials to Holistics, and ask them to help you:

![Invite members](https://res.cloudinary.com/holistics/image/upload/v1586755993/1_1_trqtov.gif)

Make sure to select **Admin** or **Analyst** role for the user before sending the invitation, since only these roles are allowed to establish connections to SQL Database.
