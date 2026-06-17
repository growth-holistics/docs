---
title: "Claude (Web & Desktop)"
sidebar_label: "Claude (Web & Desktop)"
description: "Connect Claude.ai and Claude Desktop to your Holistics workspace via MCP."
slug: "/docs/ai/mcp-server/claude"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Claude.ai

[Claude.ai](https://claude.ai) connects via OAuth — no API key needed.

1. Go to [claude.ai/settings/connectors](https://claude.ai/customize/connectors).
2. Choose **Add custom connector**.

   <img src="https://cdn.holistics.io/product/ai-claude.ai-add-custom-connector-20260518-887.png" alt="Add custom connector button in Claude.ai settings" style={{border: '2px solid #ebebeb', borderRadius: '8px', width: '480px'}} />

3. Enter a name and your [connection URL](/docs/ai/mcp-server/setup#oauth), then click **Add**.

   <img src="https://cdn.holistics.io/product/ai-claude.ai-add-url-20260518-888.png" style={{border: '2px solid #ebebeb', borderRadius: '8px', width: '480px'}} />

4. Click **Connect** and follow the OAuth flow to authenticate with your Holistics account.

   <img src="https://cdn.holistics.io/product/ai-claude.ai-authorize-20260518-890.png" style={{border: '2px solid #ebebeb', borderRadius: '8px', width: '480px'}} />

5. To use it in a chat, make sure Holistics under Connectors is enabled.

   <img src="https://cdn.holistics.io/product/ai-claude.ai-use-holistics-20260518-892.png" style={{border: '2px solid #ebebeb', borderRadius: '8px', width: '480px'}} />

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
