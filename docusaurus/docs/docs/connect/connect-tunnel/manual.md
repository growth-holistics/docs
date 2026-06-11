---
title: "Manual reverse SSH tunnel"
sidebar_label: "Manual Setup"
description: "Set up a reverse SSH tunnel manually when the automated script does not fit your environment."
---

## Introduction

Use the manual setup when the automated script does not fit your operating system, service-management requirements, or internal change-control process. In this approach, Holistics authorizes your public key and assigns tunnel ports, while you manage the SSH command, process supervision, and data source configuration.

If you are still choosing an approach, start with the [reverse SSH tunnel overview](index.md#choose-automatic-or-manual-setup). You only need either automatic setup or manual setup for a data source, not both.

## Set up in a Linux environment

This setup uses `autossh` to create the reverse SSH tunnel. `autossh` manages the SSH connection and restarts it when it dies or drops, which makes the tunnel more persistent.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/b900333-ssh-tunnel.png" width="948" height="555" />

### 1. Generate an SSH key pair

Generate a new SSH key pair:

```bash
ssh-keygen -t rsa -b 4096
```

When asked for a passphrase, press `Enter`. A pair of files will be created at the path you entered.

If you already have a key pair, make sure your private key is only readable by your user account:

```bash
chmod 400 <path_to_your_private_key_file>
```

### 2. Send Holistics your public key

Send your public key, such as `~/.ssh/id_rsa.pub`, to [support@holistics.io](mailto:support@holistics.io). In the email, include the reason you want to set up the tunnel manually instead of using the automated script.

Holistics will confirm after your public key has been authorized and send you the secured ports available for your tunnel. Wait for this confirmation before continuing, otherwise the commands below will fail.

### 3. Set up the tunnel

Install `autossh`:

```bash
sudo apt-get update
sudo apt-get install autossh
```

We will run `autossh` in a `screen` session. You can also run it as a background daemon, but that is more difficult to manage.

Install `screen`:

```bash
sudo apt-get install screen
```

Create a screen session:

```bash
screen -S holistics
```

Inside the screen session, run:

```bash
autossh -M 0 -N -o "ServerAliveInterval 60" -o "ServerAliveCountMax 3" \
-R *:[tunnel_port]:[yourdb.server.com]:[db_port] \
autossh@tunnel.holistics.io -p 50022 \
-i <path_to_your_private_key_file>
```

Before you run the command, change the second line to match the connection string to your database server:

```bash
-R *:[tunnel_port]:[aws.ip.to.redshift.com]:[redshift_port]
```

For example:

```bash
autossh -M 0 -N -o "ServerAliveInterval 60" -o "ServerAliveCountMax 3" \
  -R *:20032:db.somehost.com:5432 \
  autossh@tunnel.holistics.io -p 50022 \
  -i ~/.ssh/id_rsa
```

In this example:

- Your database host is `db.somehost.com`.
- Your database port is `5432`, which is the default PostgreSQL port.
- Your tunnel port is `20032`. This must be one of the authorized ports you received from Holistics.

To detach from the screen session, press `Ctrl-a d`. To enter the screen session again, run:

```bash
screen -x holistics
```

### 4. Add a new data source

Open Holistics and add a data source using the database credentials you have.

Enter the following host and port:

- Host: `tunnel.holistics.io`
- Port: `[tunnel_port]`

Select **Direct connection** because this manual setup does not use the Holistics automation script.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/1ca95da-Untitled2.png" width="650" height="785" />

After saving the data source, keep the tunnel process running for Holistics to maintain the database connection.

## Set up in a Windows environment

Use this setup when you need to create the tunnel from a Windows machine.

1. Download Bitvise SSH Client from [https://www.bitvise.com/download-area](https://www.bitvise.com/download-area).
2. Open Bitvise SSH Client.
3. Click **Client key manager**.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/connect/windows_tunnel_connect_1.png" width="674" height="683" />

4. Click **Generate New**.
5. Enter passphrases and generate a new key pair.
6. Export the public key in OpenSSH format.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/connect/windows_tunnel_connect_2.png" width="903" height="768" />

7. Send the public key to Holistics Support at [support@holistics.io](mailto:support@holistics.io), then wait to receive the port range.
8. Fill in the **Server** and **Authentication** sections as shown in the screenshot above. For **Server**, use the correct [tunnel server](index.md#tunnel-servers) for your Holistics region.
9. In the **Options** tab, disable everything in the **On Login** section.
10. Go to the **S2C** tab and add a new rule:

    - Listen Interface: `127.0.0.1`
    - List. Port: one of the ports received in step 7. Later, you should input this port in the Holistics data source form.
    - Destination Host: host of SQL Server.
    - Dest. Port: listening port of SQL Server. The default is `1433`.

11. Save the profile.
12. Log in.
13. [Add a new data source](#4-add-a-new-data-source) using the tunnel connection you have just set up.

### Set up SQL Server security for user login

If you are connecting to SQL Server, make sure SQL Server authentication is enabled.

In SQL Server Management Studio, log in to your server, then right-click the server and go to **Properties** > **Security**.

In **Server Authentication**, choose **SQL Server and Windows Authentication Mode**, then click **OK**.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/7cb6b80-Screenshot_11.png" width="500" height="605" />

## Troubleshooting

Manual tunnels are managed outside the Holistics automation script, so you should check the tunnel process and the database path from your proxy server.

### I cannot connect to `tunnel.holistics.io:[my_tunnel_port]` directly

Tunnel ports are restricted to Holistics servers only, so you cannot connect to `tunnel.holistics.io:[my_tunnel_port]` directly from your side.

Instead, you can:

- Test the full connection using the Holistics data source form.
- Check the SSH tunnel process.
- Check the connection from your proxy or bastion server to your database.

For Linux manual tunnels, you can also reference the [automatic tunnel troubleshooting guide](auto.md#troubleshooting), but ignore the check for the `h_autossh` service because manual tunnels do not use that service.
