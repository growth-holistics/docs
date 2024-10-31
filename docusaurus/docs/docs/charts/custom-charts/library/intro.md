---
title: "Custom Chart Library"
sidebar_label: "Introduction"
sidebar_position: 1
description: "A collection of pre-defined Custom Chart to demonstrate advanced visualizations that can be done in Holistics."
sidebar_custom_props:
  image: https://cdn.holistics.io/docs/custom-chart/library/custom-chart-library.png
---

## Introduction

This is a collection of pre-defined Custom Chart templates to demonstrate a variety of use cases that Custom Chart can support.

You can use the templates to familiarize yourself with Custom Chart feature, or copy-paste them to use in Holistics.

import CustomChartGallery from '@site/src/components/CustomChartGallery';
import {useCurrentSidebarCategory} from '@docusaurus/theme-common';

<CustomChartGallery 
  items={useCurrentSidebarCategory().items.filter(item => 
    !["Introduction"].includes(item.label)
  )}
/>

## Contribution

All of the templates are hosted in our public <span ><img style={{  width: "20px", height: "20px" }} class="manImg" src="https://cdn.holistics.io/docs/icon/github-mark.png" width="20" height="20"></img></span> <a href="https://github.com/holistics/custom-chart-library/tree/main"> Holistics Custom Chart Library</a>.

We welcome contributors to this library! And don't forget to share your templates on [Holistics Community](https://community.holistics.io/) so more people can see it too.
