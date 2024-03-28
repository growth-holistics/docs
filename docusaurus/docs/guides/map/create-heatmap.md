---
title: How to create a Heatmap?
---

## What is Heatmap?

Heatmap is an interactive visualization that displays your data points on a real map and signifies areas of low and high density.

In Holistics, you can use Heatmap to:

- Visualize the density of an object (i.e. how many stores, events...) in certain areas
- Visualize the magnitude of value of an object (i.e. how high is the temperature, revenue, population...) in certain areas

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/create-heatmap/us-pop-without-value.png" width="1330" height="858" />
## Types of Fields
- **Latitude and Longitude:** represent the geographical coordinates of each location.
- **Value**: The value field represents a numerical or quantitative attribute associated with each data point.
- **Conditions**: The condition field allows for the application of filters to selectively view data points based on specific criteria or requirements.

<img alt="" title="" src="https://cdn.holistics.io/docs/geo-map/heat-map-fields.png" width="544" height="597" />
## Creating a Heatmap
:memo: **Goal**: Following these steps to visualize the population density of the United States and to answer the question: "How is the US population distributed geographically?"
### Sample Data
* Dataset: [Google Sheet link.](https://docs.google.com/spreadsheets/d/1gOtr6I1fCvz6GyvL7y9POjPIbLa9cuBmz6BtsCFRqno/edit?usp=sharing)

* For more information on importing data from the Google Sheet link into Holistics., see [How to import data](https://docs.holistics.io/docs/import-data).

### Step 1: Select the Heat Map icon from the visualization pane
<img alt="" title="" src="https://cdn.holistics.io/docs/geo-map/heat-map-icon.png" width="1101" height="614" />
### Step 2: Define the Location
In the Viz settings, drag or type your latitude and longitude values into the **`Latitude`** and **`Longitude`** fields, respectively.

If you click on **`Get Results`**, Holistics will display a heatmap that represents the **density of cities in the US,** which is informational but might not directly answer our question.

DEMO GIF HERE

### Step 3: Visualize the Population Density 
You can also **visualize the population density**, drag `Population` to the **`Value`** field, then click **`Get Results`**.

To customize the color of the population density:
<video src="https://cdn.holistics.io/docs/geo-map/heat-map-customize.mp4" width="600" autoplay="autoplay" muted loop controls>

 Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can go to <a href="https://cdn.holistics.io/docs/geo-map/heat-map-customize.mp4">download it</a>
  and watch it with your favorite video player!
</video>

### Step 4: Customize the Heat Map
To make the Heatmap more visually appealing, you can customize the Heatmap with three options:

- **Map background**: Choose how the base layer of the map is displayed. Holistics has five options: Light, Dark, Street, Satellite, and Outdoor.
- **Opacity**: Adjust the strength of the color display.
- **Intensity**: Control the size of the colored areas displayed.
<img alt="" title="" src="https://cdn.holistics.io/docs/geo-map/heat-map-styles.png" width="622" height="433" />

For example, we want to find out "Why is the US population distributed mostly in the mid-east of part of the country?"

We will change the map background to Satellite, and reduce the opacity (so the color does not hide the geographical characteristics of the map).

### Final Result

We can immediately see that the mid-eastern part of the US is characterized by mountains and plateaus, making it less inhabitable.

<img alt="" title="" src="https://cdn.holistics.io/docs/v3/create-heatmap/us-pop-satellite-view.png" width="1333" height="859" />

