---
title: "Bring Your Own LLM"
sidebar_label: "Bring Your Own LLM"
description: "Configure your own AI providers for Holistics AI"
slug: "/docs/ai/bring-your-own-llm"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

Holistics lets you use your own AI provider with your own API key, and choose your preferred AI models for better control and visibility over AI usage.

:::warning SECURITY NOTE
You are responsible for configuring your own data and security controls with your provider.
For reference, check out Holistics' [data controls for default AI providers](/docs/ai/data-access-and-policy).
:::

## Connect your AI provider

Holistics currently supports these AI providers:

- OpenAI
- Gemini
- Anthropic

Go to **Organization settings > AI settings > AI providers.** Select your preferred provider, then add your API key.

Here is an example of how to add your own OpenAI API key:

1. Go to your OpenAI API Keys [management page](https://platform.openai.com/api-keys)
2. Click **Create new secret key** and fill in details

    <img alt="ai-openai-new-key" title="ai-openai-new-key" src="https://cdn.holistics.io/product/ai-openai-new-key-20250910-811.png" width="918" height="800" style={{ maxWidth: 400 }} />
3. **Securely** save the generated key
4. **Edit** the key to restrict its permissions
    * Current required permissions:
        * `Write` on "Model capabilities"

    <img alt="ai-openai-new-key-permissions" title="ai-openai-new-key-permissions" src="https://cdn.holistics.io/product/ai-openai-new-key-permissions-20250910-810.png" width="919" height="2138" style={{ maxWidth: 400, marginTop: 12 }} />
5. In Holistics, go to **AI settings -> AI providers**
    <img alt="ai-ai-openai-integration" title="ai-ai-openai-integration" src="https://cdn.holistics.io/product/ai-ai-openai-integration-20250910-809.png" width="2324" height="543" />
    1. Enable OpenAI integration
    2. Input your **API Key**
    3. Click **Verify & Save**

## Choose your preferred AI model

When you use your own AI provider, you can choose a model for each model class in Holistics:

- **Agentic chat model:** Used for conversational and complex workflows, such as querying data, visualizing data, modeling, and building dashboards.

- **Quick generation model:** Used for fast, non-conversational tasks, such as generating object descriptions and commit messages.

<img alt="ai-models" title="" src="https://cdn.holistics.io/product/ai-ai-models-20260403-868.png" width="" height="" />
