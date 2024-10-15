---
title: "Interact with Canvas Dashboard"
description: "Canvas Dashboard gives greater control over the presentation of information. You can easily develop a wide range of presentations to satisfy your reporting needs, from executive dashboards, narrative reports, and beyond."
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
sidebar_label: Interact with Dashboard
---

## Dashboard metadata
You can find useful information about your dashboard by clicking on **More Info**, which includes:

- Dashboard description
- Created time & person
- Last edited time & person
- Frequent viewers - Top 5 users who view the dashboard most frequently in the last 30 days (excluding public users)
- Views - The number of dashboard views in the last 30 days
- Favorites

<!-- <video src="https://cdn.holistics.io/docs/community-post/DashboardMetadata-Final.mp4" width="600" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos,
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/community-post/DashboardMetadata-Final.mp4">download it</a>
  and watch it with your favorite video player!
</video> -->

Admins can hide the metadata in case of security risks. Find the option in `Organization Settings` > `General Settings`.

## Dashboard options

If you click on the **... (More)** symbol, you can see there are a few more things you can do with your dashboard:

<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/more-options.png" width="403" height="248" /> -->

- **Dashboard Preferences:** This section contains all important configurations of your dashboard, including the ones we have mentioned above.
- **Embedded Analytics**: Embed the Holistics dashboard in your application and make it available to your customers. For more information, please refer to the [Embedded Analytics](/docs/embedded-analytics) documentation page.
- **Move to**: Move your dashboard to another folder. Note that:
    - If the dashboard is in the public workspace, it can only be moved within the public workspace.
    - If the dashboard is in your private workspace, it can be moved out to the public workspace.
- **Delete:** **Permanently** remove your dashboard from the workspace. This action is irreversible.

## Applying controls

After altering the values of your controls, click `Apply` to apply the filters, cross-filters, period comparison, or date drill on your dashboard.

You can view all applied controls on the dashboard footer.

<img alt="" title="" src="https://cdn.holistics.io/canvas/interact-canvas-dashboard.gif" width="2000" height="607" />

## Export Dashboard

You can either download your dashboard as a static PNG/PDF snapshot or set a schedule to deliver the snapshot regularly to you. Please refer to the [Data Export](/docs/delivery/export-data) for more details about this feature.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/export-dashboard.png" width="456" height="311" />

## Share Dashboard

You can give users in your organization access to a dashboard, or share it with an external party with a shareable link. For more details, please refer to the [Permission System](/docs/permission-system) and [Shareable Links](/docs/delivery/shareable-links) documentation pages.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/dashboards/share-dashboard.png" width="468" height="200" />

## Disable dashboard autoruns

Holistics Dashboards, by default, automatically run its widgets when a user visits the Dashboard. Sometimes this is not a desirable behavior, since auto-run dashboards will:
- cost the user unnecessary wait time
- yield unnecessary load on your Data Warehouse
- spawn unnecessary jobs that occupy your [Job Workers](/docs/job-queues-and-workers)

To disable this behavior:

1. Go to Dashboard **Preferences** -> **General**
2. Change the **Dashboard Auto-run** mode to `Off` and **Save Changes**.
3. Refresh the dashboard for the change to take effect.

<video src="https://cdn.holistics.io/community/performance/disable-dashboard-autorun.mp4" width="100%" muted loop controls>
  Your browser doesn't support embedded video.
</video>

*Video timestamps:*
* **0:00 - 0:10**: How to disable Dashboard Auto-run in the Dashboard Preferences
* **0:10 - 0:25**: How a Dashboard with Disabled Auto-run works


<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/dashboard/disable-dashboard-autorun-demo.png" width="2282" height="1211" /> -->

With Disabled Auto-run, the Dashboard will not run any widget until the user makes an explicit run action such as:
- Click the Run Dashboard button at the bottom
- Submit Filters
- Click the Refresh button on the right side of the Dashboard Title

:::caution
Note that this setting will **NOT** be applied in
- Shareable Links
- Embed Links
- or when the Dashboard URL has pre-applied filters.
:::

## Pin Dashboards to Homepage

Pinning dashboards to the homepage allows admins to prominently display crucial dashboards for all users. This ensures broader visibility and easier access to key insights throughout your organization.

**How to Pin a Dashboard to Homepage**

1. Navigate to the desired dashboard you want to pin.
2. Locate the ellipsis button (...) on the dashboard view.
3. Select the option "Pin Dashboard to Org Homepage."   

<video src="https://cdn.holistics.io/product/reporting-pin-dashboards-to-homepage-20240719-131.0.mov" width="100%" muted loop controls>
</video>

Once pinned, the dashboard will be displayed on the Homepage for all users within your Organization **who have the necessary permissions to view it.** 

For example, a pinned dashboard might only be shared with a user group in the Singapore region. Users from other regions who don't have access to that specific dashboard **won't see it** displayed on their Homepage.

**Permissions and Visibility**

1. **Pinning Permissions:** Currently, only users with the "Admin" role can pin and unpin dashboards to the Homepage.
2. **Workspace Restrictions:** Only dashboards located in [Public Workspace](/docs/workspaces#public-workspace) can be pinned. If you want to pin [Shared](/docs/workspaces#shared-with-me) or [Private](/docs/workspaces#private-workspace) dashboards, please move them to the Public Workspace.
3. **User Access:** As we shared above, not all users are allowed to see the pinned dashboards — it depends on their access permission.
If a pinned dashboard isn't shared with all users, the system will prompt you with the "Edit User Access" modal. This allows you to adjust user permissions if necessary.  
![](https://cdn.holistics.io/product/reporting-permission-of-pinned-dashboard-20240719-133.png)

4. **Pinned Dashboard Display Order:** Recently pinned dashboards will show up first on the left side of the Homepage.

## Using HTML
You can use the `HTML` in the Text widget to have Holistics render HTML instead of just showing a text value. Common use cases can be:
- Use HTML to style text with in-line CSS.
- use HTML's `img/video` tag to embed videos and images in your dashboard.

Here is an example code of how to add an image/video to the Holistics dashboard:

```html
<img src="insert-link" width="50%" height="50%"/>;

<video width="290" height="130" controls autoplay> <controls> <source src="insert-link" type="video/mp4"> </video>
```

## Using Markdown inside HTML
Since our markdown engine follows the CommonMark convention if the content has markdown inside an HTML block you need to specify HTML (followed by the start condition and end condition as described [here](https://spec.commonmark.org/0.28/#html-blocks)) to ensure the content renders correctly.

Here is an example of text widget content that has a markdown inside HTML:
```
<div style="width: 500px; height: 500px; background-color: pink">;

# Heading level 1
</div>
```
