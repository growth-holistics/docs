---
title: "Connect AI tools"
sidebar_label: "Connect AI Tools"
description: "Connect Claude.ai, Claude Code, Claude Desktop, Cursor, and ChatGPT to your Holistics workspace via MCP."
slug: "/docs/ai/connect-external-tools/connect-ai-tools"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

This guide walks you through connecting an AI tool to your Holistics workspace. Once connected, your AI tool can query data, explore dashboards, and run analytics — all from the interface you already use.

<VideoPlayer src="https://cdn.holistics.io/product/ai-mcp-oauth-20260518-894.mp4" autoPlay={false} />

## Before you start

Connecting any AI tool takes three steps. Steps 1 and 2 are the same for every tool — do them once, then jump to your specific tool below.

1. **Enable MCP in AI Settings**
2. **Select your connection URL**
3. **Connect your tool**

### Step 1: Enable MCP in AI Settings

This is a one-time setup done by a workspace admin. Go to [AI Settings](/docs/ai/ai-settings) and enable both **[Holistics AI](/docs/ai/enable-ai)** and the **MCP Server**.

If you don't have admin access, ask your workspace admin to do this.

<img alt="ai-mcp-setting" title="ai-mcp-setting" src="https://cdn.holistics.io/product/ai-enable-mcp-20260518-886.png" width="2464" height="744" />

### Step 2: Select your connection URL

Your connection URL depends on your data center region and the Holistics environment you want your AI to work with.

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

## Claude.ai

[Claude.ai](https://claude.ai) connects via [OAuth](/docs/ai/connect-external-tools/mcp-server#authentication) — no API key needed.

1. Go to [claude.ai/settings/connectors](https://claude.ai/customize/connectors).
2. Choose **Add custom connector**.

   <img src="https://cdn.holistics.io/product/ai-claude.ai-add-custom-connector-20260518-887.png" alt="Add custom connector button in Claude.ai settings" style={{border: '2px solid #ebebeb', borderRadius: '8px', width: '480px'}} />

3. Enter a name and your **connection URL** obtained from [Step 2](/docs/ai/connect-external-tools/connect-ai-tools#step-2-select-your-connection-url), then click **Add**.

   <img src="https://cdn.holistics.io/product/ai-claude.ai-add-url-20260518-888.png" style={{border: '2px solid #ebebeb', borderRadius: '8px', width: '480px'}} />



4. Click **Connect** and follow the OAuth flow to authenticate with your Holistics account.
    <img src="https://cdn.holistics.io/product/ai-claude.ai-authorize-20260518-890.png" style={{border: '2px solid #ebebeb', borderRadius: '8px', width: '480px'}} />

5. To use it in a chat, make sure Holistics under Connectors is enabled.
    <img src="https://cdn.holistics.io/product/ai-claude.ai-use-holistics-20260518-892.png" style={{border: '2px solid #ebebeb', borderRadius: '8px', width: '480px'}} />


## Claude Code

[Claude Code](https://claude.ai/code) supports both a CLI command and a JSON config.

**Option 1 — CLI command** (quickest):

```bash
# With OAuth
claude mcp add holistics-<ENV> <MCP_SERVER_ADDRESS> --transport http

# With API Key
claude mcp add holistics-<ENV> <MCP_SERVER_ADDRESS> --transport http --header "X-Holistics-Key:<YOUR_HOLISTICS_API_KEY>"
```

**Option 2 — JSON config** — add to your [Claude Code MCP config](https://docs.anthropic.com/en/docs/claude-code/mcp#add-mcp-servers-from-json-configuration):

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

For [OAuth](/docs/ai/connect-external-tools/mcp-server#authentication), omit the `headers` field — the client handles authentication automatically.

Note: No spaces between `X-Holistics-Key:` and your API key.

## Claude Desktop

[Claude Desktop](https://claude.ai/download) uses a local command config.

1. Go to **Settings > Developer > Edit Config**.

   <img src="https://media.holistics.io/b11471c1-claude-desktop-mcp.png" alt="claude-desktop-mcp.png" />

2. Add Holistics to your config:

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

   For API Key auth, add `"--header", "X-Holistics-Key:<YOUR_HOLISTICS_API_KEY>"` to the `args` array.

3. Save and restart Claude Desktop.

## Cursor

[Cursor](https://www.cursor.com) supports both remote URL and local command configs. See [Cursor MCP docs](https://docs.cursor.com/en/context/mcp#configuration-locations) for where to place them.

**Remote URL config**:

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

**Local command config**:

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

For [OAuth](/docs/ai/connect-external-tools/mcp-server#authentication), omit the `headers` / `--header` argument — the client handles authentication automatically.

## ChatGPT

[ChatGPT](https://chatgpt.com) connects via OAuth — no API key needed.

1. Open **Settings > Apps**, then click **Advanced settings** at the bottom.
2. Toggle **Developer mode** on.

   <img src="https://media.holistics.io/8f49a5bc-pasted-image-1777441434966.png" alt="Developer mode toggle in ChatGPT settings" width="842" height="743" style={{width: 600}} />

3. Click **Create app**. Enter a name, your connection URL, and select **OAuth** as the authentication method.

   <img src="https://media.holistics.io/e7cef613-pasted-image-1777441625989.png" alt="Create app dialog in ChatGPT with OAuth selection" width="842" height="1473" style={{width: 400}} />

4. Click **Save** — the app appears under **Drafts** in **Settings > Apps**.

To use it in a chat, click **+** in the composer > **More** > **Developer mode**, then select your app.
