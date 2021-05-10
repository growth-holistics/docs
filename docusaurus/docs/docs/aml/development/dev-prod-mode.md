---
title: "Development Mode, Production Mode and Deploy"
sidebar_label: Mode & Deployment
---

_(This feature is currently in active development. Please reach out if you want to become beta tester)_

:::info

If you're familiar with git, each Holistics project has an associated Git repository. Switching between Production and Development Mode is basically switching from production branch and non-production branch of your repository.

:::

## Production Mode

Production mode is the shortcut for your analysts to quickly switch to the production version of your project files. Basically, your business users can only see and explore datasets that you deploy to production.

Note that all files in production mode are **non-editable**.

## Development Mode

Development Mode is the shortcut for your analysts to switch to the development version of your project files. All of your reports in Reporting will not be affected during your development process in Development Mode. 

Also, if you decide to integrate your project with any 3rd party git hosting service (GitHub, GitLab,...), each of your analysts can work on their isolated branch in development mode without affecting each other works. 

## Getting your changes from Development to Production

Once you are happy with your changes in Development, you can Deploy to Production and allowing your Business Users to explore and get insights from the Ready-to-use Dataset in the Reporting layer. 

There are some notes about Holistics deployment 

- Do remember to include the dataset you want to deploy in the `index.aml` file
- If you do not integrate your project with any 3rd party git hosting service (GitHub, GitLab,...), while the project is being deployed, other people cannot save their changes.