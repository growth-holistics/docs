---
title: "Style your Canvas Dashboard with Page Themes"
description: "Customize your canvas dashboard style with Page Themes"
sidebar_label: Style with Page Themes
---


## Introduction

We are excited to introduce **Page Themes** - a new capability that allows greater control over the styling of your dashboards. Page Themes enables customization of a wide range of elements, including but not limited to:

- **Typography:** change font family, font size and color of text and data labels
- **Colors:** customize color palettes for visualizations and other chart elements
- **Canvas & block styling:** add borders, margins, shadows or even use custom image as background

With Page Themes, you can easily create stunning dashboards, match dashboard's color theme with your branding, and even craft your own dark mode.

## How it works

Page Themes is defined using Holistics's AML. You can either pre-define a theme and reference to it later, or define the theme **locally** when building the dashboard. The order in which themes are applied is as follow:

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
	
	theme: classic  // Assign the 'classic' theme to the dashboard
	
	block v1: VizBlock {
		...
		
		// Local definitions override 'classic' theme
		theme {
			border {
				border_radius: 10
			}
			background {
				bg_color: 'rgb(248, 248, 248)'
			}
		}
	}
}
```

## Using Page Themes in Canvas Dashboard

You can define and edit themes inside a Canvas Dashboard file for an instantaneous feedback loop.

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/dashboard-theme.mp4" width="100%" controls autoplay loop>
  </video>
</figure>


## Release Timeline

This feature is currently under development and is expected to be released by **Q3 2024.** If you are interested in this feature, please reach out to us, or leave a comment in our [Community page](https://community.holistics.io/t/upcoming-reusable-themes-in-canvas-dashboard/1931). 

We look forward to hearing your potential use cases for Page Themes!