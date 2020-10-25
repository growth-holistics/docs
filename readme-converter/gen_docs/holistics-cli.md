---
title: "Holistics CLI"
id: holistics-cli
---
# Holistics Command-line Tool 

Holistics CLI is an interface to Holistics Data Preparation module (like data transport, data transform, import). 


## Setting Up
[block:callout]
{
  "type": "info",
  "title": "Ruby 2.5+ compatibility issues",
  "body": "Currently, the Holistics CLI encounters some unexpected compatibility issues on Ruby 2.5 or later. We are working on it!"
}
[/block]
Holistics CLI works with Ruby 2.0 onwards, if you don't have it installed on Linux/Mac OSX, we suggest you install it with RVM:

    $ curl -sSL https://get.rvm.io | bash -s stable --ruby

After you have Ruby installed on your computer, then run:

```
$ gem install holistics
```

### Help

For general help or a list of command, run:

```
$ holistics help
```
Here is a list of some Holistics CLI commands you can run:
[![Holistics CLI commands](https://cdn.holistics.io/docs-images/cli-commands.png)](https://cdn.holistics.io/docs-images/cli-commands.png)

### Authentication (done once)

Next, perform authentication, you can get the token in Holistics (go to Settings, under API Key section). Specifically, first grant user permissions to access API in [User Management](https://secure.holistics.io/manage/users), then visit <a href="https://secure.holistics.io/users/settings" target="_blank">your user settings</a> and generate a user token.

```
$ holistics login <token>
Authenticating token...
Authentication successful. Info:
- ID: 1
- Email: admin@you.com
```
