---
title: "Customize themes in Canvas Dashboard (Coming soon)"
description: "Customize your canvas dashboard style with Page Themes"
sidebar_label: Customize Themes
image: "https://holistics-cdn.s3.amazonaws.com/canvas/canvas-dashboard-thumbnail.png"
---

:::info
This feature is currently under development and is expected to be released by **Q3 2024.** If you are interested in this feature, please reach out to us, or leave a comment in our [Community page](https://community.holistics.io/t/upcoming-reusable-themes-in-canvas-dashboard/1931).
:::

## Introduction

We are excited to introduce **Page Themes** - a new capability that allows greater control over the styling of your dashboards. Page Themes enables customization of a wide range of elements, including but not limited to:

- **Typography:** change font family, font size and color of text and data labels
- **Colors:** customize color palettes for visualizations and other chart elements
- **Canvas & block styling:** add borders, margins, shadows or even use custom image as background

With Page Themes, you can easily create stunning dashboards, match dashboard's color theme with your branding, and even craft your own dark mode.

<video autoplay="autoplay" muted loop controls width="100%">
  <source src="https://cdn.holistics.io/docs/dashboard-theme.mp4" />
</video>

## How it works

Page Themes is defined using Holistics's AML. You can either pre-define a theme and reference to it later, or define the theme **locally** in components when building the dashboard. The order in which themes are applied is as follow:

- Page Themes override default styles of the dashboard
- Locally defined themes override pre-defined Page Themes

In the following example, we will pre-define a Page Theme called `classic`, then assign this theme to the dashboard, and add finally override some theme settings with local settings:

```jsx
PageTheme classic {
	page {
		background {
			bg_color: 'rgb(248, 248, 248)'
		}
	}
	
	canvas {
		background {
			bg_color: 'rgb(248, 248, 248)'
		}
		shadow: 'sm'
	}
	
	block {
		border {
			border_radius: 10
		}
		background {
			bg_color: 'rgb(248, 248, 248)'
		}
		shadow: 'sm'
		padding: 6
		label {
			font_size: 16
			font_family: 'Arial'
			font_color: 'grey'
			font_style: 'italic'
		}
		
	}
}
```

```jsx
Dashboard ecommerce {
	title: 'eCommerce dashboard'
	view: CanvasLayout {
		...
	}
	
	// highlight-next-line
	theme: classic  // Assign the 'classic' theme to the dashboard
	
	block v1: VizBlock {
		...
		
		// Local definitions override 'classic' theme
		// highlight-next-line
		theme {
			// highlight-next-line
			border {
				// highlight-next-line
				border_radius: 10
			// highlight-next-line	
			}
			// highlight-next-line
			background {
				// highlight-next-line
				bg_color: 'rgb(248, 248, 248)'
			// highlight-next-line
			}
		// highlight-next-line
		}
	}
}
```
:::tip
You can define and edit themes inside a Canvas Dashboard file for an instantaneous feedback loop.
:::