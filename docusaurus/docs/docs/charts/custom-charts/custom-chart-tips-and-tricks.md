---
title: "Custom Chart Tips and Tricks"
description: "Discover tips and tricks for creating customized charts in Holistics"
slug: /docs/charts/custom-chart-tips-and-tricks
---

A few practical shortcuts that make building custom charts faster, from figuring out how many fields to declare to theming the whole chart in one paste. If you are new to custom charts, start with [Understand Custom Chart](/docs/charts/understand-custom-chart) first.

## 1. Quickly know how many fields you should declare

To know how many fields you should declare for your Custom Chart, you can look at the "data" object or at the “encoding” object of the example template you are referring.

In the example below, we can see that there are two fields required: “a” and “b”.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/tip_how_many_fields.png" width="1796" height="1050" />

## 2. Avoid repetition of field referral statements

If you need to refer to a field many times in the code, you can use “transform” property to assign a string interpolation to a constant.

For example, we have two fields `x_axis` and `measure` and we don’t want to repeat writing `@{fields.x_axis.name}` and `@{fields.measure.name}` later in the code. We will assign them to “label” and “amount” respectively as below:

```json
"transform": [
  {
    "as": "label",
    "calculate": "datum['@{fields.x_axis.name | raw}']"
  },
  {
    "as": "amount",
    "calculate": "datum['@{fields.measure.name | raw}']"
  }
]
```

## 3. Customize the overall look of the chart

Vega-lite provides plenty of pre-defined themes for your visualization.

- When you view an example from the Vega-Lite library, click on "View this example in the online editor” to open the Vega editor.

  <img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/tip_customize_1.png" width="867" height="522" />

- Navigate to the CONFIG tab, choose your preferred theme, then copy all the code displayed on the screen

  <img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/tip_customize_2.png" width="969" height="859" />

- In your Chart definition, create a property called `"config"` at the root level of “template”. Copy and paste the code snippet of the theme into this `"config"` property. Click Submit and enjoy the result!

  <img alt="" title="" src="https://cdn.holistics.io/docs/v3/custom-charts/tip_customize_3.png" width="629" height="540" />
