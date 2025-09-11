---
title: "Custom AI Providers"
sidebar_label: "Custom AI Providers"
description: "Configure your own AI providers for Holistics AI"
slug: "/docs/ai/custom-ai-providers"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

:::warning Available per-request
This feature is only available on a per-request basis. Please contact Support for assistance.
:::

## Overview
Holistics allows using your own AI provider (with your own AI API key) to control and monitor your AI usage better.

Please see supported AI providers below.

## How to setup
### General
In Holistics, on the top right corner, select **Your Tenant name** > **Organization Settings** > **More Settings**.  
At the Settings screen, navigate to **Integrations**.

### OpenAI

1. Go to your OpenAI API Keys [management page](https://platform.openai.com/api-keys)
2. Click **Create new secret key** and fill in details

    <img alt="ai-openai-new-key" title="ai-openai-new-key" src="https://cdn.holistics.io/product/ai-openai-new-key-20250910-811.png" width="918" height="800" style={{ maxWidth: 400 }} />
3. **Securely** save the generated key
4. **Edit** the key to restrict its permissions
    * Current required permissions:
        * `Write` on "Model capabilities"

    <img alt="ai-openai-new-key-permissions" title="ai-openai-new-key-permissions" src="https://cdn.holistics.io/product/ai-openai-new-key-permissions-20250910-810.png" width="919" height="2138" style={{ maxWidth: 400, marginTop: 12 }} />
5. Go to Holistics **Integrations**
    <img alt="ai-ai-openai-integration" title="ai-ai-openai-integration" src="https://cdn.holistics.io/product/ai-ai-openai-integration-20250910-809.png" width="2324" height="543" />
    1. Enable OpenAI integration
    2. Input your **API Key**
    3. Click **Verify & Save**

