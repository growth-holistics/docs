---
title: "Geo Map"
id: map
---
# Map concept
A map is the best way to analyze your data geographically and answer spatial questions.

You might want to resort to a map when you're asking: "What's the landscape like near the stores with the highest revenue?" or "Which states of the US have the highest number of COVID-19 cases?"
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/d15d11f-doc_-_concept_-_total_case.png",
        "doc - concept - total case.png",
        1153,
        714,
        "#d0d2b7"
      ],
      "caption": "Number of COVID-19 cases in the US -  Data source: [The New York Times](https://www.nytimes.com/interactive/2020/us/coronavirus-us-cases.html)"
    }
  ]
}
[/block]
# Holistics map components
In Holistics, a map comprises of 2 components:
- **A base map**: A base map is a layer with basic geographical information (streets, lakes, buildings...)  that serves as a background setting for your analytical data. The base map alone does not provide any analytical information. Holistics uses [OpenStreetMap](https://www.openstreetmap.org/) as our base map. 
- **A data layer:** A data layer is the visualization of your raw data that sits on top of the base map and creates a full picture to answer your spatial questions. For example, we have the world map below as the base map, and each country has a different color based on its population (those with population >50m will be red). The colored shape (that aligns the country border) is the data layer in this case. Holistics uses [LeafletJS](https://leafletjs.com/) to draw these data layers.

# Required and optional fields
To create a map, the compulsory field is the **Location field**. This field will accept your location field's value as input. 

Your location data can be in the form of full name or code (read more: [Supported location formats](https://docs.holistics.io/docs/supported-location-formats)). 

When you drag or type in a location field to **Location**, Holistics will automatically expand a dropdown for you to choose the Location type for that field. This will help Holistics better detect and locate each location on the map. Read more: [How to improve map precision in Holistics](https://www.holistics.io/guides/how-to-improve-map-precision-in-holistics/)

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/7de7fb1-doc-map-dropdown.png",
        "doc-map-dropdown.png",
        994,
        1008,
        "#000000"
      ]
    }
  ]
}
[/block]
Other fields are required or optional based on the type of map you are setting:
- **Legend** (only required for [Distribution map](https://docs.holistics.io/docs/map#distribution-map-coming-soon)): Provide more dimensional information for a location. Legend accepts a dimension's value as its input. The best scenario is when your dataset has one unique legend per location. If your dataset has more legends per location, consider using Point Map to fully visualize the information.
- **Value** (only required for [Choropleth map](https://www.holistics.io/guides/how-to-improve-map-precision-in-holistics/)): Provide a statistical meaning to your map. Value accepts a measure's value as its input. 
- **Condition** (optional): Help you filter your data and only see the locations that match the conditions (i.e. only see countries from continent Europe). Please remember that our Conditions only work with non-aggregated results. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/3c54d75-viz_settings.png",
        "viz settings.png",
        512,
        1112,
        "#000000"
      ],
      "caption": "Map settings"
    }
  ]
}
[/block]
# Holistics supported map
In Holistics we support 2 main types of map:

- Filled Map
- Point Map (Coming soon)

## **1. Filled Map**
Filled Maps are maps that have polygon shapes often defined by the geographical borders (i.e. country's border, state's border), and each shape will contain a different color based on the value it carries. 

In Holistics we support 2 sub-categories of Filled Map based on the fields required to set up those maps: Choropleth and Distribution Map.


### **Choropleth Map**

Choropleth Maps are Filled maps but the regions are colored based on a numerical value, most typically ratio data like per-capita income or population density. 

More specifically, choropleth maps use color progression to represent the spatial difference, most common of which is a single hue progression (as in the image below) or a transition from a color to another. 

Choropleth Maps require at least one `Location` field and one `Value` field. Learn [how to set up Choropleth Maps here](https://www.holistics.io/guides/how-to-create-a-filled-map).
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/9a896b9-map-official.gif",
        "map-official.gif",
        1832,
        1016,
        "#eeeeee"
      ],
      "caption": "Creating a Choropleth Map in Holistics"
    }
  ]
}
[/block]
### **Distribution Map (Coming soon)** 

Distribution Maps are Filled maps but the regions are colored based on the presence of a subject such as a living species (i.e. the habitat of the Rusty Blackbird - image a), or human (i.e. supporters of Trump and Hilary - image b) 

In Distribution Maps, each subject will carry a differentiated color. 

Distribution Maps require at least one `Location` field and one `Legend` field. The `Legend` field has the data of the subjects. 

## **2. Point Map (Coming soon)**

Point maps plot geographic latitude/longitude data to visualize the location of data on a map. The point is identified by either a value or a subject, and depending on the visualization of the point we divide Point Map into 2 sub-categories: Bubble Map and Heat Map. 

### **Bubble Map (Coming soon)**

Bubble Maps are Point Maps where points on the map are visualized by circles (or bubbles). The bubbles can communicate information using both their size and color. 


### **Heat Map (Released)** 

Heat Maps are Point Map where points on the map are not visualized by concrete circles, but rather areas of color. The color reflects the concentration of data clusters in a given area. 
[block:html]
{
  "html": "<video src=\"http://cdn.holistics.io/docs/geo-heatmap-demo.mov\" width=\"100%\" autoplay loop controls>\n  Sorry, your browser doesn't support embedded videos, \n  but don't worry, you can <a href=\"http://cdn.holistics.io/docs/geo-heatmap-demo.mov\">download it</a>\n  and watch it with your favorite video player!\n</video>"
}
[/block]
Learn more about [how to create a Heat Map here](https://holistics.io/guides/how-to-create-a-geo-heat-map). 

*Updated on 11th August 2020:  We are revamping the current Heat Map to be more powerful, customizable, and fit to the new map design. If you are already using Holistics Heat Map, you might see some changes in the upcoming weeks.*
