---
title: Connecting Your Database To Holistics
description: How to connect your Amazon Web Services (AWS) database to Holistics
youtube_code: MIUJlJgumFk
---

Connecting your database to Holistics takes less than 3 minutes (check the video)! This quick video guide shows you how to connect your Amazon Web Services (AWS) database to Holistics, by whitelisting the Holistics IP addresses.

From the <a href="https://secure.holistics.io/data_manager" target="_blank">Data Manager</a> or <a href="https://secure.holistics.io/manage/data_sources" target="_blank">Data Sources</a> page, click on **"Add Datasource"**, and fill in necessary information about your database.

![](http://cdn.holistics.io/guides/data-sources.png)

Provide your database details for Holistics to make the connection. The Holistics IP addresses which you will need to whitelist for your database are provided here, to restrict authorized access to just the Holistics platform. Refer to our <a href="https://docs.holistics.io/docs/connect-database" target="_blank">documentation for additional details</a>. Or, you can check your Data Center and then whitelist the compatible IPs: 
* **APAC**: 
    * 188.166.198.14
    * 188.166.196.151
* **EU**: 
    * 157.245.16.185
    * 157.245.16.186

In this example, to connect your AWS Relational Database Service (RDS) database, you will just need to edit the inbound rules settings, and include the two Holistics IP addresses above. Remember to add the suffix of `/32`, to enable the connection! You will need admin privileges for your database to complete this step.

![](http://cdn.holistics.io/guides/aws-connect.png)

Complete the required database details, and test your connection. Voila! You have verified your connection, so click on **Connect**, and you can now begin working with your database inside Holistics!

<img alt="Success! Database connected" src="http://cdn.holistics.io/guides/source-connect.png" />

For more information on the various ways to connect your database to Holistics, please have a look at our supporting documentation on
 <a href="https://docs.holistics.io/docs/connect-database">how to connect your database to Holistics</a>.
