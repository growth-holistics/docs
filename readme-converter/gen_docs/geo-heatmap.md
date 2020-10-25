---
title: "Geo Heatmap"
id: geo-heatmap
---
Geographic Heat Map (**Geo Heatmap** for short) is an interactive visualization that displays your data points on a real map and signifies areas of low and high density.
[block:html]
{
  "html": "<video src=\"http://cdn.holistics.io/docs/geo-heatmap-demo.mov\" width=\"100%\" autoplay loop controls>\n  Sorry, your browser doesn't support embedded videos, \n  but don't worry, you can <a href=\"http://cdn.holistics.io/docs/geo-heatmap-demo.mov\">download it</a>\n  and watch it with your favorite video player!\n</video>"
}
[/block]
# Create a Geo Heatmap
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/d627e6d-Selection_496.png",
        "Selection_496.png",
        1788,
        836,
        "#dbe4ec"
      ]
    }
  ]
}
[/block]
To create a Geo Heat map, the following fields are required:

- **Latitude**: The latitude value of your data point
- **Longitude**: The longitude value of your data point
- **Weight**: The weight, or "intensity" of the point.
- **Label**: Label to be displayed on the tool tip when you click on a point's market

Latitude and Longitude are compulsory fields, while Weight and Label are optional.

# Styling options

- **Radius**: The radius of influence of each point
- **Max Intensity**
- **Show Markers:** Toggle this on to show markers on the data points.
- **Auto Center**: Toggle this on to center the map and zoom out automatically so all data points are visible.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/fb8ee67-geo-heatmap-settings.gif",
        "geo-heatmap-settings.gif",
        1187,
        411,
        "#e9ebeb"
      ]
    }
  ]
}
[/block]
