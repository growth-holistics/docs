---
title: "Bring Your Own LLM"
sidebar_label: "Bring Your Own LLM"
description: "Configure your own AI providers and preferred models for Holistics AI"
slug: "/docs/ai/bring-your-own-llm"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

Holistics lets you connect your own OpenAI, Anthropic, or Gemini account. You control cost, usage, and which models power your AI workflows.

:::warning SECURITY NOTE
You are responsible for configuring your own data and security controls with your provider.
For reference, check out Holistics' [data controls for default AI providers](/docs/ai/data-access-and-policy).
:::

## Supported AI providers

- OpenAI, including OpenAI-compatible endpoints (e.g. OpenRouter, LiteLLM)
- Anthropic
- Gemini

## Model classes

When you use your own provider, you can assign a model to each class in Holistics:

- **Agentic chat model**: Used for conversational, multi-step workflows such as querying data, modeling, and building dashboards. We recommend choosing a model with strong reasoning to prioritize accuracy.
- **Quick generation model**: Used for fast, one-shot tasks such as generating field descriptions and commit messages. We recommend choosing a fast, low-cost model to prioritize speed.

You can mix models from different providers. for example, Claude Sonnet 4.6 for agentic chat and Gemini 3.1 Flash Lite for quick generation.

## Connect your own AI provider

### Obtain your API key

- [OpenAI API keys page](https://platform.openai.com/api-keys)
- [Claude API keys page](https://platform.claude.com/settings/keys)
- [Gemini API key guide](https://ai.google.dev/gemini-api/docs/api-key)
- OpenAI-compatible endpoints: refer to your proxy's documentation

**If you're using an OpenAI key:** enable the **Write** permission on **Model capabilities**.

<img alt="OpenAI API key permissions. Write access on Model capabilities" src="https://cdn.holistics.io/product/ai-openai-new-key-permissions-20250910-810.png" width="919" height="2138" style={{ maxWidth: 320, marginTop: 12 }} />

### Configure your AI providers and models

In Holistics, go to **Organization settings > AI settings > AI providers**, enter your key, then choose your preferred models.

For OpenAI-compatible endpoints, you'll also need to provide the base URL (e.g. `https://openrouter.ai/api/v1`).

<VideoPlayer src="https://cdn.holistics.io/product/ai-connect-your-own-ai-provider-20260423-884.mp4" autoPlay={false} />
