---
title: "Bring Your Own LLM"
sidebar_label: "Bring Your Own LLM"
description: "Configure your own AI providers and preferred models for Holistics AI"
slug: "/docs/ai/bring-your-own-llm"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
---

Holistics lets you connect your own OpenAI, Anthropic, or Gemini account to Holistics AI — you control cost, usage, and which models power your workflows.

:::warning SECURITY NOTE
You are responsible for configuring your own data and security controls with your provider.
For reference, check out Holistics' [data controls for default AI providers](/docs/ai/data-access-and-policy).
:::

## Supported providers

| Provider | Where to get a key |
| --- | --- |
| OpenAI | [OpenAI API keys page](https://platform.openai.com/api-keys) |
| Anthropic (Claude) | [Claude API keys page](https://platform.claude.com/settings/keys) |
| Gemini | [Gemini API key guide](https://ai.google.dev/gemini-api/docs/api-key) |

## Model classes

When you use your own provider, you can choose a model for each model class in Holistics:

- **Agentic chat model** — Used for conversational, multi-step workflows such as querying data, modeling, and building dashboards. We recommend choosing a high-reasoning model to prioritize accuracy.
- **Quick generation model** — Used for fast, one-shot tasks such as generating field descriptions and commit messages. We recommend choosing a fast, low-cost model to prioritize speed.

You can mix models from different providers — for example, Claude Sonnet 4.6 for agentic chat and Gemini 3.1 Flash Lite for quick generation. 

## OpenAI

Connect your OpenAI key in three steps.

**Step 1:** Obtain your API key from the [OpenAI API keys page](https://platform.openai.com/api-keys). Make sure to enable the **Write** permission on **Model capabilities**.

<img alt="ai-openai-new-key-permissions" title="ai-openai-new-key-permissions" src="https://cdn.holistics.io/product/ai-openai-new-key-permissions-20250910-810.png" width="919" height="2138" style={{ maxWidth: 320, marginTop: 12 }} />

**Step 2:** In Holistics, go to **Organization settings > AI settings > AI providers** and enter your key.

**Step 3:** Choose your preferred models.

<VideoPlayer src="https://cdn.holistics.io/product/ai-ai-provider-open-ai-20260421-875.mp4" autoPlay={false} />

## Anthropic

Connect your Anthropic key in three steps.

**Step 1:** Obtain your API key from the [Claude API keys page](https://platform.claude.com/settings/keys).

**Step 2:** In Holistics, go to **Organization settings > AI settings > AI providers** and enter your key.

**Step 3:** Choose your preferred models.

<VideoPlayer src="https://cdn.holistics.io/product/ai-ai-provider-anthropic-20260421-876.mp4" autoPlay={false} />

## Gemini

Connect your Gemini key in three steps.

**Step 1:** Follow [Gemini's guide](https://ai.google.dev/gemini-api/docs/api-key) to obtain your API key.

**Step 2:** In Holistics, go to **Organization settings > AI settings > AI providers** and enter your key.

**Step 3:** Choose your preferred models.

<VideoPlayer src="https://cdn.holistics.io/product/ai-ai-provider-gemini-20260421-877.mp4" autoPlay={false} />
