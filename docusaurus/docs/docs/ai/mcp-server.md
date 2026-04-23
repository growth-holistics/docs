---
title: "MCP Server"
sidebar_label: "MCP Server"
description: "Model Context Protocol server that lets your AI agents access and perform BI tasks on your Holistics workspace."
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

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
Holistics MCP server supports:
* **Transport**: **Streamable HTTP**
  * **Addresses**: Choose the correct one according to your [data center](/docs/data-centers#how-do-i-know-which-data-center-im-on) and use it as `<MCP_SERVER_ADDRESS>`
    * APAC: https://mcp-apac.holistics.io/mcp
    * US: https://mcp-us.holistics.io/mcp
    * EU: https://mcp-eu.holistics.io/mcp
* **Authentication**:
  * **API Key**: via `X-Holistics-Key` HTTP header
  * OAuth: coming soon
* **Environment** (`X-Holistics-Env`):
  * `reporting` (default): Let your AI work with **published** Holistics objects (i.e. objects on your Holistics **Reporting** tab)
  * `development`: Let your AI work with **unpublished** Holistics objects in your current AMQL project branch (i.e. objects on your Holistics **Development** tab)

## How to connect
### Prerequisites
1. Enable Holistics AI and MCP server in your Holistics workspace [settings](/docs/ai/ai-settings)
<img alt="ai-mcp-setting" title="ai-mcp-setting" src="https://cdn.holistics.io/product/ai-mcp-setting-20250910-807.png" width="2464" height="744" />
2. Obtain a [Holistics API key](/api/v2/getting-started) for `<YOUR_HOLISTICS_API_KEY>`
3. Obtain the [MCP server address](#protocol) of your data center for `<MCP_SERVER_ADDRESS>`
4. Decide the target [Holistics environment](#protocol) for `<YOUR_HOLISTICS_ENV>`

### Using remote url config
Example supported tools:
* [Claude Code](https://docs.anthropic.com/en/docs/claude-code/mcp#add-mcp-servers-from-json-configuration)
* [Cursor](https://docs.cursor.com/en/context/mcp#configuration-locations)
* [VS Code](https://code.visualstudio.com/docs/copilot/customization/mcp-servers#_add-an-mcp-server) (NOTE: specify `"servers"` instead of `"mcpServers"`)

Please refer to their linked docs for more details on how to configure.


```json
{
  "mcpServers": {
    "holistics": {
      "url": "<MCP_SERVER_ADDRESS>",
      "headers": {
        "X-Holistics-Key": "<YOUR_HOLISTICS_API_KEY>",
        "X-Holistics-Env": "<YOUR_HOLISTICS_ENV>"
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

```json
{
  "mcpServers": {
    "holistics": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "<MCP_SERVER_ADDRESS>",
        "--header", "X-Holistics-Key:<YOUR_HOLISTICS_API_KEY>",
        "--header", "X-Holistics-Env:<YOUR_HOLISTICS_ENV>"
      ]
    }
  }
}
```

**Notes**:
* Do not leave any spaces between `X-Holistics-Key:` and `<YOUR_HOLISTICS_API_KEY>`
* Do not leave any spaces between `X-Holistics-Env:` and `<YOUR_HOLISTICS_ENV>`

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
          "X-Holistics-Env": "<YOUR_HOLISTICS_ENV>",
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
    3. Configure **Authentication** > **API Token Authentication**
        * **Header Name**: `X-Holistics-Key`
        * **Bearer Token**: `<YOUR_HOLISTICS_API_KEY>`
3. Click **Connect** button
    * You should see "Connected" status below the button
4. Go to **Tools** tab -> Click **List Tools**
    * You should see the Tools listed
