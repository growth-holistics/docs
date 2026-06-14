---
title: "How it works: MCP Server"
sidebar_label: "How It Works: MCP Server"
description: "Learn how Holistics AI is connected to external tools via MCP Server"
slug: "/docs/ai/connect-external-tools/mcp-server"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## What is MCP Server?

Holistics connects to external tools via its **MCP (Model Context Protocol) Server.** MCP is an open standard that defines how your tool discovers what Holistics can do, calls those capabilities, and receives results. When your tool connects to Holistics via MCP, it can query datasets, list dashboards, export data, and more.

## Why MCP Server?

The MCP Server lets you combine the best of both worlds:

* **Holistics** brings your governed data — datasets, dashboards, metrics, and [AI-powered exploration](/docs/ai/capabilities)
* **Your AI agent** brings its reasoning ability, other connected tools, and the interface your team already uses

The result: your AI tool can answer data questions, build dashboards, and run analytics — all through natural conversation, without switching apps.

## Connection details

The Holistics MCP Server uses **Streamable HTTP** transport. You'll need a connection URL and an authentication method to connect.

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

Holistics MCP supports two authentication methods.

**OAuth (recommended when available)**

Your tool redirects you through a standard login flow. You authenticate with your Holistics account, approve access, and your tool handles token refresh automatically — no credential management on your end.

Best when:
- Multiple users connect under their own Holistics identities
- You want per-user access control and audit trails

**API Key**

Pass a Holistics API key via the `X-Holistics-Key` HTTP header. It's long-lived and requires no login flow.

Find your API key under **Account Settings** in Holistics.

<img alt="Holistics Account Settings page showing the API key location" src="https://media.holistics.io/4a2b763e-account-settings.png" width="500" />

Best when:
- You're running a server-side or automated integration with no user present (e.g. a Slack bot, a custom agent)
- Your tool doesn't support OAuth

Notes:
API key requests are attributed to the key owner's account — all users of a shared deployment act as the same Holistics identity. Use OAuth when individual identity matters.


## Test your connection

If your AI tool can't connect, use [MCP Inspector](https://modelcontextprotocol.io/legacy/tools/inspector) to test the server directly.

<img alt="MCP Inspector interface showing a successful connection to Holistics" title="ai-mcp-inspector" src="https://cdn.holistics.io/product/ai-mcp-inspector-20250910-806.png" width="3286" height="2570" />

1. Run MCP Inspector in your terminal:
   ```bash
   npx @modelcontextprotocol/inspector
   ```
   It opens automatically in your browser.

2. Configure the connection:
   - **Transport Type**: `Streamable HTTP`
   - **URL**: your connection URL from above
   - **Authentication** — choose one:
     - **OAuth**: click **Connect** and follow the OAuth flow
     - **API Key**: select **API Token Authentication**, set **Header Name** to `X-Holistics-Key`, enter your API key as the **Bearer Token**

3. Click **Connect** — you should see "Connected" status.

4. Go to the **Tools** tab and click **List Tools** — you should see the available Holistics tools.

If you still can't connect, verify that Holistics AI and MCP Server are enabled in your [AI Settings](/docs/ai/ai-settings) and that your API key is valid (in case you use API).
