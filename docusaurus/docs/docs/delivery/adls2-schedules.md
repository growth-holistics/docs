---
title: "Azure Data Lake Storage Gen2 schedules"
id: adls2-schedules
slug: '/docs/delivery/adls2-schedules/'
---

:::info Note
This feature will be enabled only for version 2.0, 2.5 and 2.7.
Refer to [this doc](/docs/product-versions) to check your product version.
:::

Using Azure Storage schedules to send your report to your **Azure Data Lake Storage Gen2 (ADLS2)**.

**Some common use cases:**

- Backup report data periodically to an Azure Data Lake Storage Gen2 server
- Deliver data regularly to your partners' servers

## How It Works

This section describes how you can set up Holistics to export report data to your Azure Data Lake Storage Gen2 schedule.

## Configuring Azure Data Lake Storage Gen2 Integration

To manage your **ADLS2** connections, please visit [Integrations Page](https://secure.holistics.io/manage/integrations)

![ADLS2 integration](https://i.imgur.com/gbobDtH.png)

To add a new Azure Data Lake Storage Gen2 connection, click **Add ADLS2** and fill in the required information below

![ADLS2 connection](https://i.imgur.com/tEgjqcS.png)

- **Display name**: Add integration title to manage your different connections
- **Storage Name**: Your storage account name
- **Storage SAS Token**: 
- **Container**: Your container name

### Azure Data Lake Storage Gen2 User Permissions

We need at least the CREATE/WRITE blob permission.

If possible, please give us permission to delete blob to delete temporary file created by Holistics for connection test.

## Setup an Azure Data Lake Storage Gen2 Schedule

In any report, click **Schedules** on the toolbar, then choose **New ADLS2 ADLS2ADLS2Schedule**

![Create schedule](https://i.imgur.com/E9y9ygn.png)

Then fill in the required information below for your schedule export

- **ADLS2 Connection**: Choose the connection you want to create an export schedule, you can manage it at [Integrations Page](https://secure.holistics.io/manage/integrations)
- **File path**: The path of the destination file. Holistics will create folders/files if they do not exist. Otherwise, that file will be overwritten (CSV/Excel files are supported)
- **Schedule**: Monthly/Weekly/Daily/Hourly...
- **Filter Values**: Set the filter values for the report

*Note: if you're on an Object-based plan, each Azure Data Lake Storage Gen2 schedule will be 10 objects.* 

![Schedule](https://i.imgur.com/GcyDPeh.png)

## Writing Sequential Files

Sometimes when writing to the destination, you want the system to add new files (based on date/timestamp) instead of overwriting existing files.

```
{{$today}}/{{$source_title}}_{{$timestamp}}.xlsx

```

The above will produce filenames like:

- `2017-05-06/sales_pivo_t_table_1494106200.xlsx`
- `2017-05-07/sales_pivo_t_table_1614106200.xlsx`

The variables you can use are:

- `$today`, `$yesterday`: Today or yesterday in YYYY-MM-DD
- `$timestamp`: Unix timestamp
- `$source_title`: Title of the report, in lowercase and has its special characters
replaced by underscores. E.g. 'Sales@Pivo^*?t Table' -> 'sales_pivo_t_table'

## **ADLS2** Schedule Execution Flow

An **ADLS2** Schedule execution follows these steps:

1. Execute the Query Report to get result data
2. Write the result data to a temporary file in `$ROOT_PATH/.holistics_tmp/` (`$ROOT_PATH` is configured in the **ADLS2** connection)
3. Prepare the destination path: create the necessary directories in the destination path if not exist
4. Move the temporary file to the destination path