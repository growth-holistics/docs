---
title: "Cursor"
sidebar_label: "Cursor"
description: "Connect Cursor to your Holistics workspace via MCP."
slug: "/docs/ai/mcp-server/cursor"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

[Cursor](https://www.cursor.com) supports both remote URL and local command configs. Replace `<MCP_SERVER_ADDRESS>` with your [connection URL](/docs/ai/mcp-server/setup#oauth). See [Cursor MCP docs](https://docs.cursor.com/en/context/mcp#configuration-locations) for where to place the config.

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

For OAuth, omit the `headers` / `--header` argument — the client handles authentication automatically.
