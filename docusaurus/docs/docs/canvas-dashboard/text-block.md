---
title: "Text Block in Canvas Dashboard"
description: "Canvas Dashboard gives greater control over the presentation of information. You can easily develop a wide range of presentations to satisfy your reporting needs, from executive dashboards, narrative reports, and beyond."
image: "https://cdn.holistics.io/canvas/canvas-dashboard-thumbnail.png"
sidebar_label: Text, Markdown, HTML Blocks
---

## Introduction

Text blocks allow you to incorporate context and information into your Canvas Dashboard. There are two ways to use them:

- **[Static content](#static-content)**: Add formatted text, links, images, and embedded media using Markdown and HTML.
- **[Dynamic content](#dynamic-content)**: Display live, data-driven content using [Dynamic Content Blocks](/docs/charts/dynamic-content-block).

<img alt="reporting-intro-to-blocks-text-blocks" title="reporting-intro-to-blocks-text-blocks" src="https://cdn.holistics.io/product/reporting-intro-to-blocks-text-blocks-20241011-316.png" width="2000" height="1000" />

<img src="https://media.holistics.io/254a65e8-dynamic-content-hero-official.png" alt="Dynamic Content Block overview" />

## Static Content

Text blocks support Markdown, a markup language for formatting text in a plain text editor. You can use markdown to format text, insert links, add images, and embed external content to your dashboard.

For more information on markdown syntax, see [this guide](https://www.markdownguide.org/cheat-sheet/).

### Creating A Static Text/Markdown/HTML Block

To add a text block, click the "Text" button in the dashboard toolbar.

<img src="https://media.holistics.io/245eddc0-add-text-block.png" alt="Add text block from dashboard toolbar" width="600" />

### Using HTML

You can use the `HTML` in the Text block to have Holistics render HTML instead of just showing plain text. Common use cases can be:
- Use HTML to style text with in-line CSS.
- use HTML's `img/video` tag to embed videos and images in your dashboard.

Here is an example code of how to add an image/video to the Holistics dashboard:

```markdown
<img src="insert-link" width="50%" height="50%"/>

<video width="290" height="130" controls autoplay>
    <controls>
    <source src="insert-link" type="video/mp4">
</video>
```

#### Using Markdown inside HTML
Since our markdown engine follows the CommonMark convention if the content has markdown inside an HTML block you need to specify HTML (followed by the start condition and end condition as described [here](https://spec.commonmark.org/0.28/#html-blocks)) to ensure the content renders correctly.

Here is an example of text widget content that has a markdown inside HTML:
```markdown
<div style="width: 500px; height: 500px; background-color: pink">
# Heading level 1
</div>
```

### Examples

#### Add Table of Contents

```markdown
# Table of Contents
- [Section 1](#block-v1)
- [Section 2](#block-t1)
- [Section 3](#block-uname)
<!-- Link to the block uname -->
```

#### Add images

You can add **publicly hosted images** with the following syntax `![description](url)`.

```markdown
<!-- replace with the description and URL of the image you want to show -->
![Holistics Logo](https://cdn.holistics.io/landing/logo-color.svg)
```

<img alt="reporting-text-block-add-images" title="reporting-text-block-add-images" src="https://cdn.holistics.io/product/reporting-text-block-add-images-20241015-322.png" width="1428" height="632" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

#### Add Youtube videos

```markdown
<iframe width="600" height="400" src="https://www.youtube.com/embed/Pj81XFRaNBM"></iframe>
```

<img alt="reporting-text-block-add-videos" title="reporting-text-block-add-videos" src="https://cdn.holistics.io/product/reporting-text-block-add-videos-20241015-323.png" width="1372" height="930" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />


#### Add Mermaid diagrams

````markdown
```mermaid
flowchart LR
%% Nodes
A("Project Idea"):::green
B("Initial Planning"):::orange
C("Detailed Design <br> & <br> Requirements"):::blue
D{"Decision: Continue or Stop?"}:::yellow
E("Development Phase"):::pink
F("Testing Phase"):::purple
G("Deployment"):::green
H("Feedback and Improvement"):::orange

%% Edges
A --> B --> C --> D
D -- Continue --> E --> F --> G
D -- Stop --> H
G --> H
H --> B

%% Styling
classDef green fill:#B2DFDB,stroke:#00897B,stroke-width:2px;
classDef orange fill:#FFE0B2,stroke:#FB8C00,stroke-width:2px;
classDef blue fill:#BBDEFB,stroke:#1976D2,stroke-width:2px;
classDef yellow fill:#FFF9C4,stroke:#FBC02D,stroke-width:2px;
classDef pink fill:#F8BBD0,stroke:#C2185B,stroke-width:2px;
classDef purple fill:#E1BEE7,stroke:#8E24AA,stroke-width:2px;
```
````

<img alt="reporting-text-block-add-mermaid-diagrams" title="reporting-text-block-add-mermaid-diagrams" src="https://cdn.holistics.io/product/reporting-text-block-add-mermaid-diagrams-20241015-324.png" width="2236" height="706" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' }} />

## Dynamic Content

To display live data that updates automatically, use [**Dynamic Content Blocks**](/docs/charts/dynamic-content-block).

Dynamic Content Blocks combine your data with HTML/Markdown templates to create data-driven content such as narrative insights, custom visualizations or dashboard controls.

<img src="https://media.holistics.io/6aafe97f-dynamic-content-mech.png" alt="Dynamic Content Block mechanism" width="600" />

### Examples

Executive summary with live metrics and conditional formatting:

<img src="https://media.holistics.io/a4dc2d7f-dynamic-content-block-ex1.png" alt="Executive Insights example" width="800" />

Product cards grid with images and live data:

<img src="https://media.holistics.io/a801bd65-dynamic-content-block-ex3.png" alt="Product Cards Grid example" width="800" />

For more examples and a step-by-step guide, see [**Dynamic Content Blocks**](/docs/charts/dynamic-content-block).
