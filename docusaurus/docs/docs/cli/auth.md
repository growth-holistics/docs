---
title: 'auth'
description: 'Login to Holistics CLI via API key'
---

Authenticates with the API key provided in the `<api_key>` argument.

```bash
$ holistics auth <api_key>
```

Find your API key in the **Users &gt; Settings** section within the Holistics app.

Once authenticated, the API key will be saved in `~/.holistics.yml`. Subsequent commands that require authentication will use the saved API key.

**Example**

```bash
$ holistics auth 7W/tAyVs8gjPCX2QQurZTQj3NFeYvdQb7YaDLcungH4=
```
