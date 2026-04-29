---
title: "MCP Server"
sidebar_label: "MCP Server"
description: "Model Context Protocol server that lets your AI agents access and perform BI tasks on your Holistics workspace."
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Overview
Holistics provides an **MCP server** that lets **your own AI agents** access and perform BI tasks on your Holistics workspace.

### Demo
Here is a demo where Claude Desktop uses Holistics MCP to build a business report:
<VideoPlayer src="https://cdn.holistics.io/product/ai-mcp-claude-desktop-20250910-805.mp4" width="4436" height="2462" autoPlay={false} />

### Why MCP server?
It enables you to combine and leverage:
* **Holistics** resources and features
  * Data analytics resources: datasets, dashboards, etc.
  * Holistics features: [Explore Data AI](/docs/ai/capabilities), create dashboards, export data, etc.
* **Your own AI agent tool** (e.g. Claude Desktop, Cursor, Slack bot) with:
    * Its reasoning and research capabilities
    * Other "tools" that you provided to it
    * etc.

## Protocol
Holistics MCP server supports **Streamable HTTP** Transport with either **OAuth** or **API Key** Authentication.

### Connection URL
Select options to build your connection URL:

<p className="picker-label">App domain</p>

<Tabs groupId="holistics-region" queryString className="tabs--button">
  <TabItem value="apac" label="APAC (secure.holistics.io)">
    <p className="picker-label">Environment</p>
    <Tabs groupId="holistics-env" queryString className="tabs--button">
      <TabItem value="reporting" label="Reporting">
        <p className="picker-label">Connection URL</p>

        ```text
        https://mcp-apac.holistics.io/reporting/mcp
        ```

      </TabItem>
      <TabItem value="development" label="Development">
        <p className="picker-label">Connection URL</p>

        ```text
        https://mcp-apac.holistics.io/development/mcp
        ```

      </TabItem>
    </Tabs>
  </TabItem>
  <TabItem value="us" label="US (us.holistics.io)">
    <p className="picker-label">Environment</p>
    <Tabs groupId="holistics-env" queryString className="tabs--button">
      <TabItem value="reporting" label="Reporting">
        <p className="picker-label">Connection URL</p>

        ```text
        https://mcp-us.holistics.io/reporting/mcp
        ```

      </TabItem>
      <TabItem value="development" label="Development">
        <p className="picker-label">Connection URL</p>

        ```text
        https://mcp-us.holistics.io/development/mcp
        ```

      </TabItem>
    </Tabs>
  </TabItem>
  <TabItem value="eu" label="EU (eu.holistics.io)">
    <p className="picker-label">Environment</p>
    <Tabs groupId="holistics-env" queryString className="tabs--button">
      <TabItem value="reporting" label="Reporting">
        <p className="picker-label">Connection URL</p>

        ```text
        https://mcp-eu.holistics.io/reporting/mcp
        ```

      </TabItem>
      <TabItem value="development" label="Development">
        <p className="picker-label">Connection URL</p>

        ```text
        https://mcp-eu.holistics.io/development/mcp
        ```

      </TabItem>
    </Tabs>
  </TabItem>
  <TabItem value="custom" label="Custom domain">
    <p className="picker-label">Connection URL</p>

    :::note
    Please contact [support@holistics.io](mailto:support@holistics.io) for your MCP server address.
    :::

  </TabItem>
</Tabs>

<br/>
<br/>

<details>
<summary>URL format</summary>

```
https://mcp-<REGION>.holistics.io/<ENV>/mcp
```

* **`<REGION>`**: Choose based on your [data center](/docs/security-compliance/data-centers#how-do-i-know-which-data-center-im-on): `apac`, `eu`, or `us`
* **`<ENV>`**:
  * `reporting` (default): Let your AI work with **published** Holistics objects (i.e. objects on your Holistics **Reporting** tab)
  * `development`: Let your AI work with **unpublished** Holistics objects in your current AMQL project branch (i.e. objects on your Holistics **Development** tab)

</details>

### Authentication
Either:
* **OAuth**: MCP clients that support OAuth will handle the authentication flow automatically when you connect
* **API Key**: via `X-Holistics-Key` HTTP header

## How to connect
### Prerequisites
1. Enable Holistics AI and MCP server in your Holistics workspace [settings](/docs/ai/ai-settings)
<img alt="ai-mcp-setting" title="ai-mcp-setting" src="https://cdn.holistics.io/product/ai-mcp-setting-20250910-807.png" width="2464" height="744" />
2. Build your `<MCP_SERVER_ADDRESS>` [connection URL](#connection-url) — pick your data center region and target environment. For example: `https://mcp-apac.holistics.io/reporting/mcp`
3. *(API Key auth only)* Obtain a [Holistics API key](/api/v2/getting-started) for `<YOUR_HOLISTICS_API_KEY>`

### Using Claude.ai

[Claude.ai](https://claude.ai) connects to MCP servers via OAuth (requires Pro or higher plan).

1. Click **Customize** in the left sidebar (or go to [claude.ai/settings/connectors](https://claude.ai/settings/connectors))
2. Click **Add custom connector**

    <img src="https://media.holistics.io/ca083329-pasted-image-1777449755830.png" alt="pasted-image-1777449755830.png" />
4. Enter name and your `<MCP_SERVER_ADDRESS>`, then click **Add**

    <img src="https://media.holistics.io/3ce1e47f-pasted-image-1777449701807.png" alt="pasted-image-1777449701807.png" width="810" height="767" style={{width: 400}} />
5. Click **Connect** and follow the OAuth flow to authenticate with your Holistics account

To use it in a chat, click the **tools icon** (to the left of the message field) and enable your connector under **Connectors**.

### Using ChatGPT

[ChatGPT](https://chatgpt.com) connects to MCP servers via OAuth (requires a paid plan; currently in beta).

1. Open **Settings** > **Apps**, then click **Advanced settings** at the bottom
2. Toggle **Developer mode** on

    <img src="https://media.holistics.io/8f49a5bc-pasted-image-1777441434966.png" alt="pasted-image-1777441434966.png" width="842" height="743" style={{width: 600}} />
3. Click **Create app**. Enter a name, your `<MCP_SERVER_ADDRESS>`, and select **OAuth** as the authentication method

    <img src="https://media.holistics.io/e7cef613-pasted-image-1777441625989.png" alt="pasted-image-1777441625989.png" width="842" height="1473" style={{width: 400}} />
4. Click **Save** — the app appears under **Drafts** in **Settings** > **Apps**

To use it in a chat, click **+** in the composer > **More** > **Developer mode**, then select your app.

### Using Claude Code

[Claude Code](https://claude.ai/code) lets you add MCP servers with a single `claude mcp add` command.

**With OAuth**:
```bash
claude mcp add holistics-<ENV> <MCP_SERVER_ADDRESS> --transport http
```

**With API Key**:
```bash
claude mcp add holistics-<ENV> <MCP_SERVER_ADDRESS> --transport http --header "X-Holistics-Key:<YOUR_HOLISTICS_API_KEY>"
```

:::note
Do not leave any spaces between `X-Holistics-Key:` and `<YOUR_HOLISTICS_API_KEY>`.
:::

### Using remote url config
Example supported tools:
* [Claude Code](https://docs.anthropic.com/en/docs/claude-code/mcp#add-mcp-servers-from-json-configuration)
* [Cursor](https://docs.cursor.com/en/context/mcp#configuration-locations)
* [VS Code](https://code.visualstudio.com/docs/copilot/customization/mcp-servers#_add-an-mcp-server) (NOTE: specify `"servers"` instead of `"mcpServers"`)

Please refer to their linked docs for more details on how to configure.

**With OAuth** — the MCP client handles the authentication flow automatically:

```json
{
  "mcpServers": {
    "holistics": {
      "url": "<MCP_SERVER_ADDRESS>"
    }
  }
}
```

**With API Key**:

```json
{
  "mcpServers": {
    "holistics": {
      "url": "<MCP_SERVER_ADDRESS>",
      "headers": {
        "X-Holistics-Key": "<YOUR_HOLISTICS_API_KEY>"
      }
    }
  }
}
```

### Using local command config
Example supported tools:
* [Claude Desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers#installing-the-filesystem-server)
* [Claude Code](https://docs.anthropic.com/en/docs/claude-code/mcp#add-mcp-servers-from-json-configuration)
* [Cursor](https://docs.cursor.com/en/context/mcp#configuration-locations)
* [VS Code](https://code.visualstudio.com/docs/copilot/customization/mcp-servers#_add-an-mcp-server) (NOTE: specify `"servers"` instead of `"mcpServers"`)

Please refer to their linked docs for more details on how to configure.

**With OAuth** — the MCP client handles the authentication flow automatically:

```json
{
  "mcpServers": {
    "holistics": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "<MCP_SERVER_ADDRESS>"
      ]
    }
  }
}
```

**With API Key**:

```json
{
  "mcpServers": {
    "holistics": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "<MCP_SERVER_ADDRESS>",
        "--header", "X-Holistics-Key:<YOUR_HOLISTICS_API_KEY>"
      ]
    }
  }
}
```

**Note**: Do not leave any spaces between `X-Holistics-Key:` and `<YOUR_HOLISTICS_API_KEY>`

**Example: [Claude Desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers#installing-the-filesystem-server)**

1. Go to Claude Desktop Settings > Developer > Edit Config <img src="https://media.holistics.io/b11471c1-claude-desktop-mcp.png" alt="claude-desktop-mcp.png" />
2. Input the above json into the config

### Using OpenAI API
```typescript
import OpenAI from "openai";
import type { ResponseInput } from 'openai/resources/responses/responses';

const client = new OpenAI({
  apiKey: "<YOUR_OPENAI_KEY>",
});

async function chat(input: ResponseInput) {
  const completion = await client.responses.create({
    model: "gpt-4.1",
    input: input,
    tools: [
      // Other tools
      {
        type: "web_search",
      },
      // BEGIN HOLISTICS MCP DECLARATION
      {
        type: "mcp",
        server_label: "holistics_mcp",
        server_url: "<MCP_SERVER_ADDRESS>",
        server_description: 'Holistics MCP to access my BI and business data',
        headers: {
          "X-Holistics-Key": "<YOUR_HOLISTICS_API_KEY>",
        },
        require_approval: "never", // optional
      },
      // END HOLISTICS MCP DECLARATION
    ],
    tool_choice: "auto",
    parallel_tool_calls: true,
  });

  console.log(completion.output_text)
}
```

### Using a Slack (MCP Client) bot
See this guide [Running a self-hosted Slack bot](/docs/ai/guides/running-a-self-hosted-slack-bot).

## Troubleshooting
### Verify that Holistics MCP server is enabled
You can use [MCP Inspector](https://modelcontextprotocol.io/legacy/tools/inspector) to test your Holistics MCP server.

<img alt="ai-mcp-inspector" title="ai-mcp-inspector" src="https://cdn.holistics.io/product/ai-mcp-inspector-20250910-806.png" width="3286" height="2570" />

Steps:
1. Run MCP Inspector (in your terminal): `npx @modelcontextprotocol/inspector`
    * MCP Inspector will be automatically opened in your browser
2. Configure Holistics MCP:
    1. Choose **Transport Type**: `Streamable HTTP`
    2. Enter **URL**: `<MCP_SERVER_ADDRESS>`
    3. Configure **Authentication** — choose one:
        * **OAuth**: Click **Connect** and follow the OAuth flow
        * **API Key**: Select **API Token Authentication**, set **Header Name** to `X-Holistics-Key`, and enter your API key as the **Bearer Token**
3. Click **Connect** button
    * You should see "Connected" status below the button
4. Go to **Tools** tab -> Click **List Tools**
    * You should see the Tools listed
