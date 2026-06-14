---
title: "Connect to Azure MS SQL"
description: "Connect your Azure MS SQL database to Holistics by whitelisting Holistics IP addresses, creating a dedicated database user, and filling in the connection form."
---

**[Azure MS SQL Database](https://azure.microsoft.com/en-in/services/sql-database/)** is an intelligent, scalable, and relational database service built for the cloud.

This page describes how to connect your Azure MS SQL database to Holistics as a data source.

## High-level overview

There are 3 main steps to get started using Azure MS SQL database with Holistics:

1. Allow Holistics’IP addresses by creating firewall rules in your Azure database settings.
2. Create a dedicated database user and Grant privileges [`Read` & `Write`](/docs/connect/create-db-user#read-only-or-write-permission).
3. Connect Azure MS SQL database to Holistics as a data source.

## Step-by-step instructions

### Step 1: Allow Holistics’IP address

1. Access your **[Azure MS SQL instance](https://portal.azure.com/)**.
2. Select **SQL Databases** from the navigation, then select the name of the database you’d like to connect to.
3. Go to the **Overview** page for your database and click **Set server firewall** near the top of the page to open **Firewall settings** page.

<img alt="Azure Overview" title="" src="https://cdn.holistics.io/docs/connection_settings/azure/azure_overview.png" width="1602" height="536" />

We then chose TLS 1.2 and added [firewall rule](https://docs.microsoft.com/en-us/azure/azure-sql/database/firewall-configure)

- Specify the Rule name
- Specify Holistics’s IP addresses in the **Start IP** and **End IP** fields as per your [region](/docs/connect/ip-whitelisting) (the IP addresses are also listed in the [Data Source Connection Form](https://secure.holistics.io/manage/data_sources))

For example, if you’re in APAC, you need to add 2 new rules using the following IP address:

    | Rule name | Start IP | End IP |
    | --- | --- | --- |
    | Holistics_1 | 188.166.196.151 | 188.166.196.151 |
    | Holistics_2 | 188.166.196.14 | 188.166.196.14 |

<img alt="Azure Firewall Setting" title="" src="https://cdn.holistics.io/docs/connection_settings/azure/azure_firewall_setting.png" width="773" height="695" />

### Step 2: Create a dedicated DB user

#### **2.1.** **Create a database user (optional)**

To create this user, you’ll need to connect to your MS Azure database in SQL Server Management Studio, see this [guide](https://docs.microsoft.com/en-us/azure/azure-sql/database/connect-query-ssms) for more information.

Once connected, enter the following commands:

```sql
USE [<database>]; # <database> is the database name
CREATE USER holistics WITH PASSWORD = '<password>';
```

This creates a **[contained database user](https://docs.microsoft.com/en-us/sql/relational-databases/security/contained-database-users-making-your-database-portable?view=sql-server-ver15#contained-database-user-model)** who grants access to the database user on an individual database level instead of the master database level.

#### **2.2.** **Grant privileges to the user**

The database user specified in the Holistics must have the traditional database-level roles like `db_datareader`, `db_datawriter`. To assign these privileges, enter these commands:

```sql
EXEC sp_addrolemember 'db_datareader', 'holistics';
EXEC sp_addrolemember 'db_datawriter', 'holistics';
```

Otherwise, if you only want to grant schema-level permission to the user, you could choose to transfer the ownership of a dedicated schema to the user `holistic` or create a new schema owned by the Holistics user.

```sql
--transfer the ownership of a dedicated schema to user holistic
ALTER AUTHORIZATION ON SCHEMA::[<schema_name>] TO holistics;
--create a new schema owned by the Holistics user
CREATE SCHEMA holistic_data AUTHORIZATION holistics;
```

### Step 3: Connect Microsoft Azure to Holistics

- From Holistics app's header bar, open **Organization Settings** menu -> **Data Sources**.

<img alt="New data source" title="" src="https://cdn.holistics.io/docs/connection_settings/snowflake/newdatasource.png" width="1910" height="965" />

- Click **New Data Source** button, and select **Microsoft SQL Server** as the database type. Then fill in the form:
    - **Display Name** - Give the connection a name.
    - **Connection Mode** - Direct connection.
    - **Host** - The Azure MS SQL server name, you can get the name on the Overview page of your Azure server in the Portal. See the screenshot in **Step 1**.
    - **Port** - The default port number is 1433.
    - **Database Name** - The database that you wish to replicate.
    - **Username** - user name for dedicated Holistics user.
    - **Password** - password for dedicated Holistics user.
    - Also need to tick the **On Azure** option

<img alt="Connect to Azure MS SQL" title="" src="https://cdn.holistics.io/docs/connection_settings/azure/connect_to_azure.png" width="744" height="832" />
