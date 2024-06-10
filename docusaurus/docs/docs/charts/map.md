---
title: "Geo Map Introduction"
id: map
description: "Explore your data with Holistics' Geo Map visualization"
---
## Map Concept

A Map is an effective tool for analyzing data geographically and gaining insights into spatial relationships.

You may consider using a Geo Map when seeking answers to questions like: "What is the geographical distribution of stores with the highest revenue?" or "Which states in the US have the highest number of COVID-19 cases?”
<img alt="" title="" src="https://cdn.holistics.io/docs/readme/d15d11f-doc_-_concept_-_total_case.png" width="1153" height="714" />

## Holistics Map Components

In Holistics, a map comprises of two components:
- **A base map**: Providing geographical information and serves as the background for your analytical data. The base map doesn't provide any analytical information. Holistics uses [OpenStreetMap](https://www.openstreetmap.org/) as our base map provider.
- **A data layer:** Visualizing your raw data on top of the base map. It helps answer spatial questions by presenting a comprehensive picture. Holistics uses [LeafletJS](https://leafletjs.com/) to draw these data layers.

## Types of Fields

- **Location**:  This field indicates the specific geographic positions where the data points are located.
- **Legend**: The legend field provides additional information or categories to distinguish and classify the data points on the map. It can be used to assign colors, symbols, or labels to represent different groups or types of data.
- **Latitude/Longitude**: represent the geographical coordinates of each location.
- **Value**: The value field represents a numerical or quantitative attribute associated with each data point.
- **Conditions**: The condition field allows for the application of filters to selectively view data points based on specific criteria or requirements.

<img alt="" title="" src="https://cdn.holistics.io/docs/geo-map/map-fields.png" width="438" height="913" />

## Types of Geo Map that Holistics supports


In Holistics we support these types of Geo Map:

- [Filled Map](../../guides/map/create-filled-map)
- [Choropleth Map](../../guides/map/create-filled-map#choropleth-map-beta)
- [Distribution Map (Incoming)](../../guides/map/create-filled-map#distribution-map-coming-soon)
- [Point Map](../../guides/map/create-point-map.md)
- [Heatmap](geo-heatmap.md)
- [Custom Map](../../guides/map/create-custom-map.md)

<!-- ### 1. Filled Map

Filled Maps are maps that have polygon shapes often defined by the geographical borders (i.e. country's border, state's border), and each shape will contain a different color based on the value it carries.

In Holistics we support 2 sub-categories of Filled Map based on the fields required to set up those maps: Choropleth and Distribution Map. Besides, we support creating custom Filled Map in case you have special geographical datasets.


#### Choropleth Map

Choropleth Maps are Filled maps but the regions are colored based on a numerical value, most typically ratio data like per-capita income or population density.

More specifically, choropleth maps use color progression to represent the spatial difference, most common of which is a single hue progression (as in the image below) or a transition from a color to another.

Choropleth Maps require at least one `Location` field and one `Value` field. Learn [how to set up Choropleth Maps here](/guides/map/create-filled-map.md).

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/9a896b9-map-official.gif" width="1832" height="1016" />

#### **Distribution Map (Coming soon)**

Distribution Maps are Filled maps but the regions are colored based on the presence of a subject such as a living species (i.e. the habitat of the Rusty Blackbird - image a), or human (i.e. supporters of Trump and Hilary - image b)

In Distribution Maps, each subject will carry a differentiated color.

Distribution Maps require at least one `Location` field and one `Legend` field. The `Legend` field has the data of the subjects.

#### **Custom Map**

If your company has hyper-local geographical data that Holistics has not supported (see: [Supported location formats](/docs/charts/supported-location-formats.md), worry no more because you can use our Custom Map feature to build it.

To build your custom map, you should prepare a GeoJSON file that contains the polygons of the locations you want to visualize on the map, upload it to Holistics and use it when building the map.

For more information about how to create custom maps, [click here](/guides/map/create-custom-map.md).

<img alt="Custom map of Alabama counties' population" title="" src="https://cdn.holistics.io/docs/v3/custom-map-generated.png" width="1470" height="911" />


### **2. Point Map**

Point maps plot geographic latitude/longitude data to visualize the location of data on a map. The point is identified by either a value or a subject, and depending on the visualization of the point we divide Point Map into 2 sub-categories: Bubble Map and Heat Map.

Bubble Maps are Point Maps where points on the map are visualized by circles (or bubbles). The bubbles can communicate information using both their size and color.

Learn [how to set up Point Maps here.](/guides/map/create-point-map.md)

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/Geo%20map%20Intro%20post/pointmap-demo.gif" width="1543" height="931" />


### **Heatmap**

Heat Maps are basically Point Map but points on the map are not visualized by concrete circles, but rather areas of color. The color reflects the concentration of data clusters or of the value of those clusters in a given area.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/create-heatmap/us-pop-without-value.png" width="1330" height="858" />

Learn more about [how to create a Heat Map here](/guides/map/create-heatmap.md).

--- -->
