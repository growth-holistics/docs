---
title: "Connect to MotherDuck"
description: "Learn how to connect MotherDuck to Holistics as a data source"
---

## Introduction

This documentation provides a comprehensive guide on connecting MotherDuck to Holistics as a data source. In the following sections, we will walk you through the necessary steps:

- Creating a personal access token and granting permissions for Holistics to interact with MotherDuck.
- Establishing the connection between MotherDuck and Holistics as a data source.

![](https://media.holistics.io/li2tnt-MotherDuck-intergration.png)

## Requirements

To follow the steps in this guide, you'll need:
* Organization Admin permissions in Holistics
* A MotherDuck database using MotherDuck v0.10.2 or higher

## Step 1: Create a MotherDuck access token

1. Go to the [MotherDuck UI](https://app.motherduck.com/)
2. In top left click on organization name and then `Settings`
3. Click `+ Create token`
4. Specify a name for the token that you'll recognize (like "DuckDB CLI on my laptop")
5. Specify the type of token you want. Tokens can be Read/Write (default) or [Read Scaling](https://motherduck.com/docs/key-tasks/authenticating-and-connecting-to-motherduck/read-scaling/).
6. Choose whether you want the token to expire and then click on `Create token`
7. Copy the access token token to your clipboard by clicking on the copy icon

![](https://media.holistics.io/0nfh00-motherduck_creating_access_token.jpg)

For more details, please visit [MotherDuck Documentation](https://motherduck.com/docs/key-tasks/authenticating-and-connecting-to-motherduck/authenticating-to-motherduck/#creating-an-access-token)

## Step 2: Connect MotherDuck to Holistics as a Data Source

From the Holistics app's header bar, open Organization Settings menu -> Data Sources.

<img src="https://cdn.holistics.io/docs/connection_settings/databricks/data-source-menu.png" width="400" height="656" style={{ width: 300 }}></img>

Click New Data Source button and fill in the details:

<img alt="" title="" src="https://media.holistics.io/ualy32-motherduck-connector.png" width="1201" height="1606" style={{ width: 600 }} />

- **Database Type**: Select **MotherDuck**.
- **Display Name**: Provide a name for your connection.
- **Token**: Input the Token that you generated in [step 1](#step-1-create-a-motherduck-access-token)