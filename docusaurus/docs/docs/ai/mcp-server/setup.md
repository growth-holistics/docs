---
title: "Set up"
sidebar_label: "Set up"
description: "Connection details and troubleshooting for the Holistics MCP Server."
slug: "/docs/ai/mcp-server/setup"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Enable MCP server

This is a one-time setup done by a workspace admin. Go to [AI Settings](/docs/ai/ai-settings) and enable both **[Holistics AI](/docs/ai/enable-ai)** and the **MCP Server**. 


<img alt="ai-mcp-setting" title="ai-mcp-setting" src="https://cdn.holistics.io/product/ai-enable-mcp-20260518-886.png" width="2464" height="744" />


## Authentication

Holistics MCP supports two authentication methods. Choose the one that best fits your needs:

| | OAuth (recommended) | API key |
|---|---|---|
| **Best for** | Individual users connecting under their own Holistics identity | Admins managing keys centrally, or automated workflows |
| **Setup complexity** | Low — browser login flow | Medium — manual configuration |
| **Key management** | Automatic | Manual |
| **User permissions** | Uses your Holistics account permissions | Uses the API key owner's permissions |

### OAuth

<VideoPlayer src="https://cdn.holistics.io/product/ai-mcp-oauth-20260518-894.mp4" autoPlay={false} />

Your connection URL depends on your data center region and the Holistics environment you want your AI to work with.

<p className="picker-label">App domain</p>

<Tabs groupId="holistics-region" queryString className="tabs--button">
  <TabItem value="apac" label="APAC (secure.holistics.io)">
    <p className="picker-label">Environment</p>
    <Tabs groupId="holistics-env" queryString className="tabs--button">
      <TabItem value="reporting" label="Reporting">
        <p className="picker-label" style={{textTransform: 'none'}}>Let your AI work with published Holistics objects — those on the Reporting tab.</p>
        <p className="picker-label">Connection URL</p>

        ```text
        https://mcp-apac.holistics.io/reporting/mcp
        ```

      </TabItem>
      <TabItem value="development" label="Development">
        <p className="picker-label" style={{textTransform: 'none'}}>Let your AI work with unpublished Holistics objects in your current AMQL project branch — those on the Development tab.</p>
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
        <p className="picker-label" style={{textTransform: 'none'}}>Let your AI work with published Holistics objects — those on the Reporting tab.</p>
        <p className="picker-label">Connection URL</p>

        ```text
        https://mcp-us.holistics.io/reporting/mcp
        ```

      </TabItem>
      <TabItem value="development" label="Development">
        <p className="picker-label" style={{textTransform: 'none'}}>Let your AI work with unpublished Holistics objects in your current AMQL project branch — those on the Development tab.</p>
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
        <p className="picker-label" style={{textTransform: 'none'}}>Let your AI work with published Holistics objects — those on the Reporting tab.</p>
        <p className="picker-label">Connection URL</p>

        ```text
        https://mcp-eu.holistics.io/reporting/mcp
        ```

      </TabItem>
      <TabItem value="development" label="Development">
        <p className="picker-label" style={{textTransform: 'none'}}>Let your AI work with unpublished Holistics objects in your current AMQL project branch — those on the Development tab.</p>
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

### API key

Pass a Holistics API key via the `X-Holistics-Key` HTTP header. It's long-lived and requires no login flow. Find your key under **Account settings** in Holistics.

<img alt="Holistics Account Settings page showing the API key location" src="https://media.holistics.io/4a2b763e-account-settings.png" width="500" />

## Test and troubleshoot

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
