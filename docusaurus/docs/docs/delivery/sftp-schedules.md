---
title: "Export Reports to SFTP"
sidebar_label: "Send to SFTP"
description: "Push report data to SFTP servers automatically"

---
Use SFTP schedules to set up reports/dashboards to be sent to your SFTP folders every day. SFTP Schedules allow admins/analysts to schedule a report/dashboard to be sent to an SFTP destination.

**Some common use cases:**
* Backup report data periodically to an SFTP server
* Deliver data regularly to your partners' servers

## Data Freshness
SFTP Schedule always uses **updated data** from the user's database. It **does not** fetch data from our cache.


## How to Setup 
This section describes how you can set up Holistics to export report data to your SFTP server.

### Configuring SFTP Integration

To manage your SFTP connections, please visit <a href="https://secure.holistics.io/manage/integrations" target="_blank">Integrations Page</a>

<img alt="" title="" src="https://cdn.holistics.io/docs/schedules/sftp-schedule-1.png" width="1356" height="440" />

To add a new SFTP connection, click **Add SFTP Connection** and fill in the required information below
- **Display Name**: Add integration title to manage your different connections
- **Host, Port**: Address of the SFTP server
- **Root Path**: Destination files will be preceded by this path
- **Username, Password**: Credentials to access the SFTP server
- **Holistics Public Key**: If you are using public key authentication instead of username/password, please add Holistics public key to your authorized keys

<img alt="" title="" src="https://cdn.holistics.io/docs/schedules/sftp-schedule-2.png" width="598" height="855" />

### SFTP User Permissions
You will need to restrict the permissions of the SFTP user on your side. Typically, you would create a user dedicated for SFTP purposes, and allow this user to only read and write files within the root path. [Example here](#how-to-setup-sftp-user-on-your-server).

## Setup an SFTP Schedule

In any report, click **Export** on the toolbar, choose **Manage Schedules**, then click **New Schedule** and **Add SFTP Schedule**

<img alt="" title="" src="https://cdn.holistics.io/docs/schedules/sftp-schedule-3.png" width="1919" height="908" />
<img alt="" title="" src="https://cdn.holistics.io/docs/schedules/sftp-schedule-4.png" width="1919" height="908" />

Then fill in the required information below for your scheduled export
- **Exported Widget**: Choose the widget you want to create Export Schedule
- **SFTP Connection**: Choose the connection you want to create the Export Schedule, you can manage it at [Integrations Page](https://secure.holistics.io/manage/integrations)
- **File Name**:  The path of the destination file. Holistics will create folders/files if they do not exist. Otherwise, that file will be overwritten (CSV/Excel files are supported). You are able to include/exclude headers and choose the suitable separator.
- **Frequency**: Besides sending Once/Hourly/Daily/Weekly/Monthly, Holistics also offers an option for users to customize their own frequency (e.g. every 10 minutes)
- **Filter**: Set the filter values for the report


<img alt="" title="" src="https://cdn.holistics.io/docs/schedules/sftp-schedule-5.png" width="1919" height="908" />

## SFTP Schedule Execution Flow

An SFTP Schedule execution follows these steps:

1. Execute the Query Report to get the result data
2. Write the result data to a temporary file in `$REMOTE_PATH/.holistics_tmp/` (`$REMOTE_PATH` is configured in the SFTP connection)
3. Prepare the destination path: create the non-existing directories in the destination path
4. Move the temporary file to the destination path

## Export Sequential Files based on Timestamp

Sometimes when writing to the destination, you want the system to add new files (based on date/timestamp) instead of overwriting existing files. 
```
{{$today}}/{{$source_title}}_{{$timestamp}}.xlsx
```

The above will produce filenames like:
* `2017-05-06/sales_pivo_t_table_1494106200.xlsx`
* `2017-05-07/sales_pivo_t_table_1614106200.xlsx`

The variables you can use are:
* `$today`, `$yesterday`: Today or yesterday in `YYYY-MM-DD` format
* `$today_underscore`, `$yesterday_underscore`: Today or Yesterday in `YYYY_MM_DD` format
* `$today_flatten`, `$yesterday_flatten`: Today or Yesterday in `YYYYMMDD` format
* `$timestamp`: Unix timestamp
* `$source_title`: Title of the report in lowercase with special characters replaced by underscores (e.g., 'Sales@Pivo^*?t Table' -> 'sales_pivo_t_table').
* `$source_title_uppercase`: Similiar to `$source_title` but in uppercase.

## How to Setup SFTP User on Your Server
This section will give you a step-by-step instruction on setting up a new user on your SFTP server that is dedicated to SFTP purposes. The new user will be restricted from accessing a specific directory and use SFTP commands only.

**Run the following commands as root.**  

- Create a new user

```bash
adduser holistics_sftp
```

- Create a new directory. Later, we will make sure the SFTP user can only access this directory by configuring `ChrootDirectory`. It needs to be owned by the user `root` for the `ChrootDirectory` configuration to work

```bash
mkdir -p /holistics
chown root: /holistics
```

- Since `/holistics` is owned by `root`, new user `holistics_sftp` should not be allowed to write to that directory. Thus, we will create an inner directory that `holistics_sftp` can write to.
In this example, we are creating a new folder named `exported`. Later when you fill in the settings of the SFTP Connection in Holistics, you should input `exported` in Root Path, so that all output files will reside within this directory.

```bash
mkdir -p /holistics/exported
chown holistics_sftp: /holistics/exported
chmod 0755 /holistics/exported
```

Restrict the access of new users by editing `/etc/ssh/sshd_config`

```
# override default of no subsystems
#Subsystem	sftp	/usr/lib/openssh/sftp-server
Subsystem sftp internal-sftp

Match User holistics_sftp
  X11Forwarding no
  AllowTcpForwarding no
  ChrootDirectory /holistics
  ForceCommand internal-sftp
```

The above config makes sure user `holistics_sftp` can only read the directory `/holistics` and can only use SFTP commands.  

Restart sshd service

```bash
service sshd restart
```

## FAQs
### Could I use FTP instead of SFTP for scheduled deliveries?
No. To ensure your data security, Holistics only supports SFTP instead of FTP.
