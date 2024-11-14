---
title: "Custom Chart Library"
sidebar_label: "Overview"
sidebar_position: 0
description: "A collection of example Custom Chart templates to demonstrate a variety of use cases that Custom Chart can support."
hide_table_of_contents: true
pagination_next: "docs/charts/custom-charts/library/sankey-chart"
---


This is a collection of example Custom Chart templates to demonstrate a variety of use cases that Custom Chart can support.

You can use the templates to familiarize yourself with Custom Chart feature, or copy-paste them to use in Holistics.

import CustomChartGallery from '@site/src/components/CustomChartGallery';
import {useCurrentSidebarCategory} from '@docusaurus/theme-common';

<CustomChartGallery 
  items={useCurrentSidebarCategory().items.filter(item => 
    !["Overview"].includes(item.label)
  )}
/>

## Contribution

All of the templates are hosted in our public repository <span ><img style={{  width: "20px", height: "20px" }} class="manImg" src="https://cdn.holistics.io/docs/icon/github-mark.png" width="20" height="20"></img></span> <a href="https://github.com/holistics/custom-chart-library/tree/main"> Holistics Custom Chart Library</a>.

We welcome contributors to this library! And don't forget to share your templates on [Holistics Community](https://community.holistics.io/) so more people can see it too.
