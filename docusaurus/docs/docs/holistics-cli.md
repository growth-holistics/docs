---
title: "Holistics CLI"
---
:::tip Note
The current Holistics CLI version is: 0.4.0

- Requirements:
  -  Ruby 2.4

**Note:** This CLI is currently incompatabile with Ruby 2.5+. 
:::


Holistics CLI is an interface to Holistics Data Preparation module (like data transport, data transform, import). 


## Setting Up

:::info Ruby 2.5+ compatibility issues
Currently, the Holistics CLI encounters some unexpected compatibility issues on Ruby 2.5 or later. We are working on it!
:::
### Linux/Mac OSX
 If you are using Linux/Mac OSX, we suggest you install it with RVM:

    $ curl -sSL https://get.rvm.io | bash -s stable --ruby

The above command would install rvm (a Ruby Version Manager), and the latest stable Ruby version to your device. 

After you have Ruby installed on your computer, run:

```
$ gem install holistics -v 0.4.0
```

### Windows
Or, if you are using Windows, head over to:

    https://rubyinstaller.org/downloads/

And download Ruby 2.7.4 installer. Remember to select the `Devkit` option for your installer so that you 
can run the `gem install` command in the next step from your command line. 

After you have Ruby installed on your computer, run:

```
$ gem install holistics -v 0.4.0
```

## Authentication (done once)

The next step is authentication. You first need to be granted permissions to have an API authentication token. If you are not 
sure how, visit: 

    https://docs.holistics.io/api/v2#section/Authentication.


Assuming that the above step is successful, you can access your token by going to  <span class="material-icons">
settings </span> My Account -> API Key. After that, run this in your command line to authenticate yourself.

```
$ holistics login <my_authentication_token>
Authenticating token...
Authentication successful. Info:
- ID: 1
- Email: admin@you.com
```

:::info Important - Invalid Authentication Token error

By default, the CLI connects to the Asia-Pacific servers. If your account is in another server (EU or US), you will have to specify the `HOLISTICS_HOST` environment variable in your authentication command. 

👉 If you are not sure what server you are on, please follow [this guide](data-centers#how-do-i-know-which-data-center-im-on) to find out.

Assuming you are in EU server (https://eu.holistics.io), the command will now become: 

    HOLISTICS_HOST=https://eu.holistics.io holistics login

You will need to prepend every command with `HOLISTICS_HOST=https://eu.holistics.io`. 

Alternatively, specify it only once as a global variable by running: 

    export HOLISTICS_HOST=https://eu.holistics.io

And you can run the commands without prepending the host everytime. 
:::


## CLI Commands 

### Help Command

For general help or a list of command, run:

```
$ holistics help
```
Here is a list of some Holistics CLI commands you can run:
[![Holistics CLI commands](https://cdn.holistics.io/docs-images/cli-commands.png)](https://cdn.holistics.io/docs-images/cli-commands.png)

