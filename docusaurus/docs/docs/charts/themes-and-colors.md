---
title: "Themes and Colors"
description: "Customize the color palettes on your reports and dashboards with Holistics to tailor your data analysis experience to your preferences"
id: themes-and-colors
---
The Holistics app allows users to create custom color palettes to be applied to their reports and dashboards.

* **Defining dashboard themes**: Define themes for dashboards
* **Setting chart colors**: set the colors of an individual chart as you wish
* **Color palettes**: define a color palette to be used in your charts for consistency

## Dashboard themes

Holistics allows you to define and customize dashboard themes. 

For more info, please see: [Dashboard themes](/docs/admin/dashboard-themes/index.md)

## Setting chart colors

With normal charts, you can set the colors of individual chart series by going to Chart Series
section.

<VideoPlayer src="https://media.holistics.io/6860cfd5-apply-color-pallete.mp4" />

## Color palettes

Holistics lets you define custom color palettes as code and apply them consistently across charts.

### Define a color palette

<img alt="Defining a color palette in the palette AML file" title="Defining a color palette" src="https://media.holistics.io/f31c1252-color-palette.png" width="800" height="600" />

To create a palette, go to **Development > Library > Palettes** and create a new `.palette.aml` file:

```aml
ColorPalette palette_name {
  title: "Display Name"       // shown in the palette picker
  // highlight-start
  categorical {
    colors: [
      "#FF5733",                // accepts hex, rgb, oklch, and other CSS color formats
      "#33FF57",
      "#3357FF"
    ]
  }
  // highlight-end
}
```

See [`ColorPalette` AML reference](/reference/aml/theme#colorpalette) for all available parameters.

### Apply a color palette

Once defined, the palette is available in the **Edit** or **Explore** modal. To apply it to a chart, click its radio button in the **Visualization Settings**.

<img alt="Selecting a color palette in the Visualization Settings" title="Apply Palette" src="https://media.holistics.io/34aac2b6-new-palette-in-Viz-Settings.png" width="375" style={{display: 'block', margin: '0 auto'}} />

You can also reference a palette in a [dashboard theme](/docs/admin/dashboard-themes#set-a-chart-color-palette) to apply it consistently across all charts in a dashboard.

### Set a default palette

You can set a palette as the default for all charts in your project in two ways:
- **GUI:** Go to **Project settings > Dashboard & Visualization > Default color palette** and select from the dropdown.

  <img alt="Setting default color palette in Project Settings" title="Default color palette settings" src="https://media.holistics.io/754a29a9-default-palette.png" width="800" height="600" />

- **Code:** Update the `settings.aml` file in your **Development > settings** folder:

```aml
ProjectSettings project_settings {
  viz {
    // highlight-next-line
    default_color_palette: palette_name
  }
}
```

### Legacy palettes

These palettes were created through the old **Admin Settings** before as-code palette support was introduced. They have a few limitations - have no AML definition, and cannot be referenced in a dashboard theme.

<img alt="Legacy color palettes in Project Settings" title="Legacy color palettes" src="https://media.holistics.io/6586ce34-new-palette-created.png" width="1153" height="682" />

Legacy palettes are now centralized under **Project Settings** in **Development** alongside your as-code palettes. You can view, use, and delete them, but they can no longer be edited. To replace a legacy palette, delete it and recreate it as a `.palette.aml` file.

<!--
### Assign specific colors to data values

Within a palette, you can tie a specific color to a data value. That value always shows up in the same color, which is useful for brand colors or values that need to be instantly recognizable.

In this example, let's try to always show **Face Treatment** in green and **Guess Jeans** in purple.

To do this, follow these steps:
- Go to the **Colors** settings, select the palette.
- Add the color `purple` and `green`
- In the **Series Label** section, replace the default label names with the exact data values you want to target (e.g., `Guess Jeans`, `Face Treatment`) 

From that point on, those values always render in their assigned colors across any chart using this palette.

<img alt="Assigning specific colors to series labels in the palette settings" title="Assign color to value" src="https://media.holistics.io/b6d04c3e-assign-color-to-value.png" width="775" style={{border: '1px solid #e0e0e0'}} />

 
<img alt="" title="" src="https://media.holistics.io/6bf65d3f-assign-color-to-value---viz-settings.png" width="775" style={{border: '1px solid #e0e0e0'}} />
-->

## FAQs

### Will changing the default color palette affect existing charts using the previous default scheme?

Yes. If the default color palette is changed, existing charts using the default setting will be updated to use the new default color palette.


### Can I delete the default color palette?

You **cannot** delete the default color palette unless you have set another palette as your default option.

