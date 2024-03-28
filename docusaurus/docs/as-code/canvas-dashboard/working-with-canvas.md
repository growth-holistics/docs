---
title: "Working with Canvas Dashboard"
description: "Getting started with Canvas Dashboard"
---


## Create & Deploy your Canvas Dashboard 
### Create Canvas Dashboard in Modeling 
To create a Canvas Dashboard, go to the Modeling tab, and click on `Create Dashboard` on the homepage or in the navigation bar. 

A new `.page.aml` file with Canvas layout will be added to your Holistics Project.

<video autoplay="autoplay" controls muted loop width="1852" height="944">
  <source src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/create-canvas.mp4" />
</video>

```
project-name (root)
    |- model-directory
    |   |- model-file-1.model.aml
    |   |- model-file-2.model.aml
    |   |- model-file-n.model.aml
    |- dataset-directory
    |   |- dataset-file-1.dataset.aml
    |   |- dataset-file-n.dataset.aml
    |- dashboard-directory
    |   |- dashboard-file-1.page.aml
    |- index.aml
    |- README.md
```


### Deploy Canvas Dashboard to Reporting 
Before deploying the Canvas Dashboard to the Reporting layer, you can review changes by visiting the Source Control tab. Additionally, you can also click on a commit to compare code differences between two commits.

<div style={{ display: 'flex', flexWrap: 'wrap' }}>
  <img src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/deploy-canvas-1.png" width="409" height="315" style={{ width: '30%' }}></img>

  <video autoplay='autoplay' controls  muted loop width="1852" height="944" style={{ width: '65%', marginLeft: '5%'}}>
    <source src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/deploy-canvas-2.mp4" />
  </video>
</div>

After editing your dashboard, save changes and deploy to Reporting. You will see a list of dashboard successfully deployed; click on them to navigate to Reporting to view the dashboard.

<video autoplay="autoplay" controls muted loop width="1852" height="944">
  <source src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/deploy-canvas-3.mp4" />
</video>


:::info 
Canvas Dashboards created in Modeling cannot be edited in the Reporting layer. To edit the dashboard, go to the Modeling layer to make your changes and redeploy.
:::

## Edit your Canvas Dashboard
### Blocks in Canvas Dashboard 
In Closed Beta release, you can add the following blocks to your Canvas Dashboard:

- Text block
- Visualization block
- Filter block
- Period-over-Period block
- Date Drill block

To add new blocks, press `+Add` and select the type of block you want. New blocks are added in the top of your dashboards.

<div style={{ display: 'flex', flexWrap: 'wrap' }}>
  <div style={{maxWidth: '31%', margin: '5px' }}>
    <video autoplay="autoplay" controls muted loop width="1852" height="944">
      <source src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/edit-canvas-1.mp4" />
    </video>
    <i>Add a new text block</i>
  </div>

  <div style={{maxWidth: '31%', margin: '5px' }}> 
    <video autoplay="autoplay" controls muted loop width="1852" height="944">
      <source src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/edit-canvas-2.mp4" />
    </video>
    <i>Add a new visualization block</i>
  </div> 
  
  <div style={{maxWidth: '31%', margin: '5px' }}>
    <video autoplay="autoplay" controls muted loop width="1852" height="944">
      <source src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/edit-canvas-3.mp4" />
    </video>
    <i>Add a new filter block</i>
  </div>

</div>


### Interactions in Canvas Dashboard 
<div style={{ display: 'flex' }}>
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <img src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/interaction-canvas-1.png" width="697" height="738" style={{ width: '40%' }}></img>
    <div style={{ marginLeft: '20px' }}>
      <h3>Filter interaction</h3>
      <p>
        In Canvas Dashboard, Filter interaction is automatically enabled for (field) filters and visualizations from the same dataset.
        <br /><br />
        To view and customize these interactions, go to <code>Edit Filter</code>. You can enable/disable or change the field to which filters apply.
      </p>
    </div>
  </div>
</div>

<br />

<div style={{ display: 'flex' }}>
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <img src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/interaction-canvas-2.png" width="831" height="609" style={{ width: '40%' }}></img>
    <div style={{ marginLeft: '20px' }}>
      <h3>Cross-filter interaction</h3>
      <p>
        In Canvas Dashboard, Cross-filter interaction is automatically enabled for visualizations from the same dataset.
        <br /><br />
        To customize this behavior, go to <code>··· > Block preferences > Cross-filtering </code>. You can selectively disable Cross-filtering on a number of visualizations.
      </p>
    </div>
  </div>
</div>

<br />

<div style={{ display: 'flex' }}>
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <img src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/interaction-canvas-3.png" width="645" height="821" style={{ width: '40%' }}></img>
    <div style={{ marginLeft: '20px' }}>
      <h3>Linked filter interaction (formerly Parent-child filters)</h3>
      <p>
        In Canvas Dashboard, Linked filters can be used to limit the suggested values viewers can choose from in a filter based on the selected values in other filters.
        <br /><br />
        To view and customize these interactions, go to <code> Edit Filter </code>. You can enable/disable or change the linked field.
      </p>
    </div>
  </div>
</div>

### Reusable Visual in Dashboard
To benefit from the reusability of the canvas dashboard, checkout [Reusable Visuals in Dashboard](/as-code/canvas-dashboard/reusable-components).

## Interact with Canvas Dashboard 
After altering the values of your filters, click `Apply` to apply the filters, cross-filters, period comparison, or date drill on your dashboard. This can be done in both Edit and View mode.

You can view all controls being applied on dashboard toolbar.

<video controls width="100%" height="50%" autoplay="autoplay" muted loops controls>
  <source src="https://cdn.holistics.io/docs/working-with-canvas-dashboard/interact-with-canvas.mp4"/>
</video>