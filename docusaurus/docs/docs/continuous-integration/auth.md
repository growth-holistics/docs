---
title: 'auth'
description: 'Authentication commands'
slug: '/docs/continuous-integration/auth'
---

### Format

```bash
holistics auth <api-key>
```

### Arguments

- `<api-key>`: The API key to authenticate with.

### Description

Authenticates with the API key provided in the `<api-key>` argument.

The API key will be saved in `~/.holistics.yml`. Subsequent commands that require authentication will use the saved API key.

### Examples

```bash
holistics auth 7W/tAyVs8gjPCX2QQurZTQj3NFeYvdQb7YaDLcungH4=
```
