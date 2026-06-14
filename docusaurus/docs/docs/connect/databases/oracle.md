---
title: "Connect to Oracle Database"
sidebar_label: "Connect to Oracle"
description: "Learn how to connect Oracle Database to Holistics as a data source."
---

## Introduction

This documentation walks you through connecting an [Oracle Database](https://www.oracle.com/database/) to Holistics as a data source.

Before you start, make sure you have:

- The host (or public IP) and port of your Oracle Database (default port is `1521`).
- The **Service Name** or **SID** of the Oracle instance you want to connect to.
- A dedicated database user with [Read or Read & Write](/docs/connect/create-db-user#read-only-or-write-permission) permission on the schemas you want to expose to Holistics.
- The Holistics IP address [whitelisted](/docs/connect/ip-whitelisting) on your Oracle server (if the server sits behind a firewall).

## Connect Oracle to Holistics as a data source

From the Holistics app's header bar, open **Organization Settings** -> **Data Sources** -> **New Data Source**.

<img alt="Connect Oracle to Holistics" title="" src="https://media.holistics.io/06a93cb5-oracle-connection.png" width="800" height="600" />

Select **Oracle** as the database type and fill in the form:

- **Database Type**: Select **Oracle**.
- **Display Name**: A name for the connection (this appears in the data source picker).
- **Connection Mode**: Direct connection. Use [Connection via Reverse Tunnel](/docs/connect/connect-tunnel/) if you can't whitelist the Holistics IP.
- **Host**: The Oracle server's local or public hostname/IP.
- **Port**: The Oracle listener port, default `1521`.
- **Service Name / SID**: The Service Name or SID of the Oracle instance you want to connect to.
- **Username** and **Password**: Credentials for the dedicated Holistics user you created.

Click **Test Connect** to verify the connection. If the test succeeds, click **Save**.

## Next steps

- [Build your first dataset](/docs/datasets)
- [Create a dedicated database user](/docs/connect/create-db-user)
- [Connect via Reverse Tunnel](/docs/connect/connect-tunnel/) if direct connection isn't an option
