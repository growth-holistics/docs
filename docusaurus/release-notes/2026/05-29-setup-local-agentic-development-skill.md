---
slug: setup-local-agentic-development-skill
title: "🤖 Set up local agentic development in one command"
sidebar_label: "🤖 Local Dev Setup Skill"
description: "A new Holistics skill installs the CLI, authenticates via OAuth, connects the MCP server, and starts code sync — so you go from a freshly cloned project to writing AML in minutes."
date: 2026-05-29
tags: [new-feature]
---

<VideoPlayer src="https://media.holistics.io/8602418f-local-dev-setup-video.mp4" />

**Local agentic development setup** is now a single skill. After cloning your project, open Claude Code and run `/setup-amql-development` and it handles the whole setup for you.

Setting up a local development workflow used to mean a string of manual steps, each with its own way to fail:

- Set up Git integration and pull the project locally
- Install the Holistics CLI and authenticate
- Connect the MCP server and authenticate
- Install the Holistics skill
- ...and only then start developing

The new `/setup-amql-development` skill collapses that into one step. Once your project is cloned, install the [holistics/skills](https://github.com/holistics/skills) plugin, run the skill, and wait for it to finish. Under the hood it:

- Installs and authenticates the [Holistics CLI](/docs/cli) over OAuth (no more API key copying)
- Connects the [MCP server](/docs/ai/connect-external-tools/mcp-server) to your agent
- Starts a continuous `holistics sync-code` session

When it completes, your agent is wired to your workspace and you can start developing.

Learn more: [Local development with AI agents](/docs/development/local-agentic-development)
