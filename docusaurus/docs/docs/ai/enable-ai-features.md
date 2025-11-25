---
title: "Enable AI Features"
sidebar_label: "Enable AI Features"
description: "Configure your own AI providers for Holistics AI"
slug: "/docs/ai/enable-ai-features"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

:::info Early Access
Holistics AI is now in Beta! [Request access](https://www.jotform.com/230511857392457?betaFeature=Holistics%20AI) to be among the first to try it.

Disclaimer: Holistics AI is only available in Holistics 4.0. See [Migrating to 4.0](/as-code/3.0-to-4.0-migration).
:::

## Request access

Holistics AI is currently in Beta. If you're interested in trying it out:

- Please fill out this [form](https://www.jotform.com/230511857392457?betaFeature=Holistics%20AI)
- We'll contact you when access becomes available
- Your organization admin can enable/disable Holistics AI in workspace settings


## Set up your key

Holistics allows using your own AI provider (with your own AI API key) to control and monitor your AI usage better.

Please see supported AI providers below.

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


## AI Settings

In Holistics, on the top right corner, select **Your Tenant name** > **Organization Settings** > **More Settings**.  
At the Settings screen, navigate to **AI Settings**.

<img alt="ai-ai-settings" title="ai-ai-settings" src="https://cdn.holistics.io/product/ai-ai-settings-20250910-808.png" width="2344" height="2425" />

On this page, you can control workspace-level settings:
* Enable/disable **AI entirely**
* Enable/disable specific **data provided to AI**
* Enable/disable specific **AI features**
