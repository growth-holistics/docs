---
title: Connect to Data Warehouse
todo: Redirect this page to /docs/connect/
youtube_code: MIUJlJgumFk
---
Data Warehouse is a central **SQL database** to store data from different sources (BigQuery, MySQL, MongoDB, Google Analytics, Google Sheets...) and optimized for analytical purposes.

To get started on Holistics, you **need to connect your own Data Warehouse** since Holistics itself does not serve as a data warehouse, and does not provide you any data warehouse in advance. Please check our official docs for the full list of supported data warehouse: [Data Warehouses](/docs/connect/connect.md).

![Connect Data Warehouse](https://res.cloudinary.com/holistics/image/upload/v1586755602/Screen_Shot_2020-04-07_at_5.48.07_PM_zrba3f.png "Connect Data Warehouse")

If you cannot find your SQL databased here, please click **Cannot find your data warehouse** and submit a **Datasource Request** form.

## Set up a Data Warehouse

In case you don't have any SQL database working as a Data Warehouse yet, you can checkout these guides:

* **[Set-up Google Big Query for Data Warehousing](https://www.youtube.com/watch?v=vvFVcaBJdiQ)**
* **[Setup A Free PostgreSQL Database In 10 Seconds using ElephantSQL](https://www.youtube.com/watch?v=jAtZh8RB1lU&feature=youtu.be)**

After creating your data warehouse, you can connect it to Holistics and begin your analytics journey.

## Connect to a Data Warehouse

At the first time you get started on Holistics, you'll be asked to connect your Data Warehouse.

![Connect Data Warehouse](https://res.cloudinary.com/holistics/image/upload/v1586755602/Untitled_s7kthg.png "Connect Data Warehouse")

Later you can also connect to another data warehouse by going to **Data Modeling tab > Add new data warehouse,** select a database type and enter your database credentials to establish the connection:

![Connect Data Warehouse](https://res.cloudinary.com/holistics/image/upload/v1603426589/Group_2285_1_kngead.png "Connect Data Warehouse")

In cases your organization restrict external access to your databases, you will need to whitelist the following IP addresses so Holistics can connect to your system:
* **APAC**: 
    * 188.166.198.14
    * 188.166.196.151
* **EU**: 
    * 157.245.16.185
    * 157.245.16.186

For more technical details, please refer to our docs: [Connect Database](/docs/connect/connect.md)

In the following example, I'm connecting to a PostgreSQL Database:

![Connect Data Warehouse](https://res.cloudinary.com/holistics/image/upload/v1587117584/Connect_DW_p4y5yk.gif "Connect Data Warehouse")

## Invite others to help you with the connection

If you don't have access to your database, you can invite members who have database credentials to Holistics, and ask them to help you:

![Invite members](https://res.cloudinary.com/holistics/image/upload/v1586755993/1_1_trqtov.gif "Invite members")

Make sure to select **Admin** or **Analyst** role for the user before sending the invitation, since only these roles are allowed to establish connections to Data Warehouse.

For more details about to user permission, please refer to our document: [User Management](/docs/manage-users.md)