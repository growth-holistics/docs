---
title: "Allow Remote DB Connections"
description: "Configure your database to accept remote connections from Holistics by whitelisting the correct IP addresses and updating config files for PostgreSQL or MySQL."
---
If you use [Direct Connection](connect-direct.md) method and run into this error **"Could not connect to server: Connection refused"**, it's likely that you haven't configured your database to allow remote database connection.

If that is the case, please follow these steps:
:::info NOTE
These IP addresses mentioned below are provided solely as an illustrative example for the SGP region. They are not universally applicable and should not be blindly whitelisted.

We strongly recommend whitelisting the IP addresses that correspond to your specific region. For a comprehensive list of IP addresses associated with Holistics, please refer to this [documentation](/docs/connect/ip-whitelisting).
:::
## PostgreSQL
Open `postgresql.conf` (usually in `/etc/postgresql/<version>/main/`) and enable the following:

```conf
listen_addresses = '*'
```

Also, add the following lines to `pg_hba.conf` (please replace the IP addresses based on your actual server locations)

```conf
# TYPE  DATABASE   USER   ADDRESS              METHOD
host    all        all    188.166.198.14/32    md5
host    all        all    188.166.196.151/32   md5
```

And restart your database to take effect:

```bash
sudo service postgresql restart
```

## MySQL

Open `my.conf` and comment out `bind-address` line:

```conf
# bind-address = 127.0.0.1
```

Then restart MySQL for the change to take effect:

```bash
sudo /etc/init.d/mysql restart
# or
sudo service mysql restart
```

If you are using SSH tunneling and your bastion server is the same as your DB host, then the steps above are not necessary since the DB connection will look like a local connection.

