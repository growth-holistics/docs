---
title: "Command Line Interface (CLI)"
description: "Learn how to use Holistics CLI"
---

:::caution Note:
The Holistics CLI is currently in beta. Some features may not be available or may be unstable.
:::

## Introduction

The Holistics CLI tool provides a powerful command-line interface for interacting with Holistics services. This tool allows developers and analysts to streamline workflows by integrating Holistics capabilities directly into their development environment and automation pipelines.

With the Holistics CLI, you can:

- Compile AML files into JSON objects
- Validate AML repositories for errors
- Integrate and upload dbt models

## Installation

### For macOS and Linux

Run the following command to install the Holistics CLI:

```bash
curl -fsSL https://raw.githubusercontent.com/holistics/holistics-cli/refs/heads/master/install.sh | bash
```

:::caution Note:
The installation script supports `bash`, `zsh`, and `fish`. If you are using other shells, please update `PATH` to include `~/.holistics/bin`.
:::

### For Windows

:::danger Note:
At the moment, despite having a Windows version of the Holistics CLI, we do not have an installation script for Windows. Please install the CLI manually.
at: https://github.com/holistics/holistics-cli/releases
:::

## Authentication

Retrieve your API Key as described in [this document](/docs/account-setting#manage-your-api-key).

Then, run the following command to authenticate:

```bash
holistics auth <your-api-key>
```

Your API Key will be saved in your local machine. Subsequent commands that require authentication with Holistics will use this API Key to authenticate.

## Quick Start

### Upload a dbt model

To upload a dbt model, you need to have a manifest JSON file.

For example, to upload `manifest.json` to data source `demodb`, run the following command:

```bash
holistics dbt upload --file-path manifest.json --data-source demodb
```

### Compile AML files

:::caution Note:
In order to compile AML files, the current working directory must be the root directory of a valid AML repository.
:::

To compile AML models, run the following command:

```bash
holistics aml compile **/*.model.aml
```

## Modules Overview

The Holistics CLI is organized into several modules, each with its own set of commands and options.

| Module | Description |
|--------|-------------|
| [`auth`](/docs/continuous-integration/auth) | Authentication commands |
| [`aml`](/docs/continuous-integration/aml) | AML-related commands |
| [`dbt`](/docs/continuous-integration/dbt) | dbt-related commands |
