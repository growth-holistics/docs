---
title: "Create Holistics DB User"
id: create-holistics-db-user
---
# Permissions Required

Permissions needed for the Holistics database user:

1. **Data Reporting**: Read Access
2. **Data Preparation**: Read Access + Write Access
3. **Data Modeling:** Read Access + Write Access

# Create User & Grant Permissions to tables

Depending on your setup and security requirements, you may have to create a new user account to connect exclusively to Holistics.

To use **Data Reporting** module, the user must have been granted **SELECT permissions** on necessary tables. For **Data Preparation** and **Data Modeling** modules, **write permission** is needed since they will create/drop tables, as well as perform data insert/update/delete.

Assuming that the DB Username is **holistics**, the below section shows you how to create the DB user, and grant necessary access to it.

## MySQL
[block:code]
{
  "codes": [
    {
      "code": "-- create user\nCREATE USER 'holistics'@'%' IDENTIFIED BY 'USE_A_NICE_STRONG_PASSWORD_PLEASE';\n\n-- grant select for this user\nGRANT SELECT ON mydb.* TO 'holistics'@'%';",
      "language": "sql",
      "name": "Read Permission"
    }
  ]
}
[/block]

[block:callout]
{
  "type": "danger",
  "title": "Fail to select data: Access denied for user...",
  "body": "Sometimes when executing the query, you may encounter this error:\n\n```\nAccess denied for user 'holistics'@'%' to database 'mydb'\n```\nThe reason is that behind the scene Holistics also needs permission to run a [CREATE TEMPORARY TABLE](https://dev.mysql.com/doc/refman/8.0/en/create-temporary-table.html) query to interpret your query result's data types.\n\n```sql\nCREATE TEMPORARY TABLE `TEMP_TYPES` SELECT * FROM (<you query here>) A LIMIT 0;\nDESCRIBE `TEMP_TYPES`;\n```\n\nIf Holistics's DB user is not allowed such permission, the query will fail and throw an error. In this case, please grant the user permission to create the temporary table using this command:\n\n```sql\nGRANT CREATE TEMPORARY TABLES ON mydb.* TO 'holistics'@'%';\n```"
}
[/block]

[block:code]
{
  "codes": [
    {
      "code": "-- grant all for this user\nGRANT ALL PRIVILEGES ON mydb.* TO 'holistics'@'%';",
      "language": "sql",
      "name": "Write Permission"
    }
  ]
}
[/block]

## PostgreSQL
[block:code]
{
  "codes": [
    {
      "code": "-- create user\nCREATE ROLE holistics WITH LOGIN ENCRYPTED PASSWORD 'USE_A_NICE_STRONG_PASSWORD_PLEASE';\n\n-- grant connect privilege\nGRANT CONNECT ON DATABASE mydb TO holistics;\n\n-- repeat this for other schemas too\nGRANT USAGE ON SCHEMA public TO holistics;\nGRANT SELECT ON ALL TABLES IN SCHEMA public TO holistics;",
      "language": "sql",
      "name": "Read Permission"
    }
  ]
}
[/block]

[block:code]
{
  "codes": [
    {
      "code": "-- remember to repeat this for other schemas too\nGRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO holistics;",
      "language": "sql",
      "name": "Write Permission"
    }
  ]
}
[/block]
## Oracle Database
- Oracle's schema is basically the set of all tables and other objects owned by user account, so it is roughly equivalent to a user account.
- Oracle supports four different character data types namely: CHAR, VARCHAR2, NCHAR, NVARCHAR2.
[block:code]
{
  "codes": [
    {
      "code": "-- create user\nCREATE USER holistics IDENTIFIED BY 'USE_A_NICE_STRONG_PASSWORD_PLEASE';\n\n-- grant select for this user\nGRANT CONNECT TO holistics;",
      "language": "sql"
    }
  ]
}
[/block]
## Amazon Redshift
[block:code]
{
  "codes": [
    {
      "code": "-- create user\nCREATE USER holistics PASSWORD 'USE_A_NICE_STRONG_PASSWORD_PLEASE';\n\n-- repeat this for other schemas too\nGRANT USAGE ON SCHEMA public TO holistics;\nGRANT SELECT ON ALL TABLES IN SCHEMA public TO holistics;\n",
      "language": "sql",
      "name": "Read Permission"
    }
  ]
}
[/block]

[block:code]
{
  "codes": [
    {
      "code": "-- remember to repeat this for other schemas too\nGRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO holistics;",
      "language": "sql",
      "name": "Write Permission"
    }
  ]
}
[/block]
