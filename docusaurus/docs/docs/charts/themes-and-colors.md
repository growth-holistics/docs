---
title: "Themes and Colors"
description: "Customize the color palettes on your reports and dashboards with Holistics to tailor your data analysis experience to your preferences"
id: themes-and-colors
---
The Holistics app allows users to create custom color palettes to be applied to their reports and dashboards.

* **Defining Dashboard Themes**: Define themes for dashboards
* **Setting Chart Colors**: set the colors of an individual chart as you wish
* **Color Palettes**: define a color palette to be used in your charts for consistency

## Dashboard Themes

Holistics allows you to define and customize dashboard themes. 

For more info, please see: [Dashboard Themes](/docs/dashboards/themes/index.md)

## Setting Chart Colors

With normal charts, you can set the colors of individual chart series by going to Chart Series
section.

<VideoPlayer src="https://media.holistics.io/6860cfd5-apply-color-pallete.mp4" />

## Color Palettes
Holistics allows you to define a color palette to be used in your chart for consistency.

On the top right, click **Other Settings > Settings > [Colors](https://secure.holistics.io/manage/settings#manage-colors)** to start creating and using new color palettes.

To use a color palette as default, click "Set as Default" (Every chart generated in your team uses this color palette by default)

<img alt="Color palette settings showing the Set as Default option" title="Set as Default" src="https://media.holistics.io/6586ce34-new-palette-created.png" width="1153" height="682" />


Once you've created a color palette, it will be available in the Edit or Explore modal. To apply it to a chart, simply click its radio button:

<img alt="Selecting a color palette in the Visualization Settings" title="Apply Palette" src="https://media.holistics.io/34aac2b6-new-palette-in-Viz-Settings.png" width="375" style={{display: 'block', margin: '0 auto'}} />

### Assign specific colors to data values

Within a palette, you can tie a specific color to a data value — so that value always shows up in the same color. This is useful for brand colors or values that need to be instantly recognizable.

In this example, let's try to always showing **Face Treatment** in green and **Guess Jeans** in purple.

To do this, follow these steps:
- Go to the **Colors** settings, select the palette.
- Add the color `purple` and `green`
- In the **Series Label** section, replace the default label names with the exact data values you want to target (e.g., `Guess Jeans`, `Face Treatment`) 

From that point on, those values will always render in their assigned colors across any chart using this palette.

<img alt="Assigning specific colors to series labels in the palette settings" title="Assign color to value" src="https://media.holistics.io/b6d04c3e-assign-color-to-value.png" width="775" style={{border: '1px solid #e0e0e0'}} />

 
<img alt="" title="" src="https://media.holistics.io/6bf65d3f-assign-color-to-value---viz-settings.png" width="775" style={{border: '1px solid #e0e0e0'}} />

## FAQs

### Will changing the default color scheme affect existing charts using the previous default scheme?

Yes. If the default color scheme is changed, existing charts using the default setting will be updated to use the new default color scheme.


### Can I delete the default color scheme?

You **cannot** delete the default color scheme unless you have set another palette as your default option.

