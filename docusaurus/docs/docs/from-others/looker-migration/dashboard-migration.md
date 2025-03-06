---
title: "Dashboards (Looker to Holistics)"
description: "A practical guide on how to migrate your Looker Dashboard to Holistics Dashboard"
---

## High-level Overview

### Looker Dashboard Types vs Holistics Dashboard

Looker has two types of dashboards:
- **LookML Dashboard**: Version-controlled dashboards defined in code, managed by LookML developers
- **User-defined Dashboard**: UI-based dashboards created via drag-and-drop in Personal or Shared folders

Holistics takes a unified approach with a single dashboard type that supports both UI and code editing modes. This eliminates the need to convert between different dashboard types - users can build visually and the code is automatically generated.


### Component Mapping

| Looker Component | Holistics Equivalent | Notes |
|-----------------|---------------------|--------|
| Query Tile | Visualization Block | Created from explores/datasets |
| Look-linked Tile | N/A | Holistics doesn't have standalone reports |
| Text Tile | Text Block | For adding text, markdown content |
| Extension Tile | N/A | For custom extensions |
| Dashboard Filters | Control Block | For filtering dashboard data |


### Dashboard Settings Comparison

| Feature | Looker | Holistics | Notes |
|---------|---------|-----------|--------|
| Timezone Adjustment | ✅ | ✅ | Both platforms support |
| Run on Load | ✅ | ✅ | Load data automatically on dashboard open |
| Full-screen Mode | ✅ | ✅ | Expand visualizations to full screen |
| Auto-refresh | ✅ | Coming soon | Automatic data refresh intervals |
| Default Filter View | ✅ | N/A | Holistics uses inline filters |
| Filter Panel Location | Fixed positions | Flexible | Place filters anywhere in layout |

## Step-by-Step Migration Tutorial

### Step 1: Preparation

1. Open your source Looker dashboard
2. Create a new dashboard in Holistics
3. List all components to migrate:
   - Visualization tiles
   - Text content
   - Filters
   - Dashboard settings

### Step 2: Migrate Visualizations

1. For each query tile:
   ```tsx
	 Dashboard your_dashboard {
		title: 'Dashboard Title'

		//highlight-start
		block block_name: VizBlock {
			label: 'Visualization Label'
			viz: ChartType {  // ChartType can be BarChart, DataTable, LineChart, PieChart, ScatterPlot, Table, etc.
				dataset: dataset_name
				// other visualization settings
			}
		}
		//highlight-end

	 }
   ```

2. For each text tile:
   ```tsx
	Dashboard your_dashboard {
		title: 'Dashboard Title'

		//highlight-start
		block t5: TextBlock {
			content: @md Your markdown content here;;
		}		
		//highlight-end

	 }
   ```

### Step 3: Set Up Filters

```tsx
Dashboard your_dashboard {
	title: 'Dashboard Title'

	block block_name: VizBlock { }
	
	//highlight-start
	block block_name: FilterBlock {
		label: 'Filter Label'
		type: 'field'
		source: FieldFilterSource {
			dataset: dataset_name
			field: ref('model_name', 'field_name')
		}
		default {
			operator: 'is'
			value: []
		}
	}
	//highlight-end

}
```


### Step 4: Configure Dashboard Settings

```tsx
Dashboard your_dashboard {
	title: "Your Dashboard Title"
	description: "Dashboard description"

	//highlight-start
	settings {
		timezone: 'America/Los_Angeles'
		autorun: false
		cache_duration: 10
	}
	//highlight-end

}
```

### Step 5: Test and Validate

1. Compare visualization outputs
2. Verify filter functionality
3. Test dashboard loading performance
4. Check mobile responsiveness
5. Validate user permissions

## Common Migration Patterns

This section demonstrates how to migrate common dashboard components from Looker to Holistics.

### 1. Basic Dashboard Structure

```yml title="Looker Dashboard Structure"
- dashboard: sales_overview
  title: "Sales Overview"
  description: "Sales performance metrics and trends"
  enable_viz_full_screen: true
  layout: tile | static | grid | newspaper
  refresh: "1 hour"
  auto_run: true
  width: 1500  # For layout: static dashboards
```

```tsx title="Holistics Dashboard Structure"
Dashboard sales_overview {
  title: "Sales Overview"
  description: "Sales performance metrics and trends"

  settings {
    autorun: true
  }

  view: CanvasLayout {
    width: 1560    // Dashboard width in pixels
    height: 1080   // Dashboard height in pixels
  }
}
```

Note: 
* Holistics uses a simpler dashboard configuration model with Canvas layout by default. While Looker supports multiple layout types (`tile`, `static`, `grid`, `newspaper`), Holistics provides a flexible canvas where blocks can be freely positioned. 
* Features like refresh intervals are not currently supported.

### 2. Filter Configuration

```yml title="Looker Filter Configuration"
- dashboard: sales_overview
  crossfilter_enabled: true 
  filters:
    - name: order_status
      title: "Order Status"
      type: field_filter
      model: sales
      explore: orders
      field: orders.status
      default_value: "completed"
      allow_multiple_values: true
      ui_config:
        type: dropdown_menu
        display: popover
```

```tsx title="Holistics Filter Configuration"
Dashboard your_dashboard {
  block status_filter: ControlBlock {
    label: "Order Status"
    type: "field"
    source: FieldFilterSource {
      dataset: orders
      field: ref('orders', 'status')
    }
    settings {
      input_type: 'multiple'
    }
    default {
      operator: "is"
      value: 'completed'
    }
  }
}
```

Note: 
* Holistics filter configuration is more streamlined and has cross-filtering ability by default. 
* But currently doesn't support advanced UI configurations available in Looker.

### 3. Visualization Elements

```yaml title="Looker Visualization Elements"
- dashboard: sales_overview
  tile_size: 100
  
  elements:
	- name: monthly_sales
      title: "Monthly Sales"
      type: looker_column # Looker Column Chart 
      height: 4  # sets an element to be 400 pixels in height (when tile_size is 100)
      width: 5  # sets an element to be 500 pixels in width (when tile_size is 100)
      top: 7  # position the element 700 pixels from the top of the dashboard
      left: 8  # position the element 800 pixels from the left of the dashboard

      ## QUERY PARAMETERS
      model: sales
      explore: orders
      dimensions: [orders.created_month]
      measures: [orders.total_revenue]
      sorts: [orders.created_month desc]
      limit: 500
```

```tsx title="Holistics Visualization Elements"
Dashboard your_dashboard {

	block block_name: ControlBlock { }

	//highlight-start
	block monthly_sales: VizBlock {
		label: "Monthly Sales"
		viz: ColumnChart {
			dataset: orders
			x_axis {
				field: VizFieldFull {
					ref: ref('orders', 'created_month')
					transformation: 'datetrunc month'
				}
			}
			y_axis {
				series {
					field: VizFieldFull {
						ref: 'Revenue'
					}
				}
			}
			settings {
				row_limit: 500
				sort {
					field_index: 0
					direction: 'desc'
				}
			}
		}
	}
	//highlight-end

	view: CanvasLayout {
		block monthly_sales {
			position: pos(800, 700, 500, 400)  // position the element 800 pixels from the left of the dashboard, 700 pixels from the top, 500 pixels wide, and 400 pixels tall
		}
	}

}
```

Note: While both platforms support similar visualization capabilities, Holistics uses a more structured approach to defining chart components.

### 4. Text and Markdown Content

```yml title="Looker Text Elements"
- dashboard: sales_overview
	layout: tile
	tile_size: 100
	
	elements:
	- name: dashboard_intro
      type: text
      height: 4  # sets an element to be 400 pixels in height (when tile_size is 100)
      width: 5  # sets an element to be 500 pixels in width (when tile_size is 100)
      top: 7  # position the element 700 pixels from the top of the dashboard
      left: 8  # position the element 800 pixels from the left of the dashboard

      ## TEXT PARAMETERS
      title_text: "Welcome"
      subtitle_text: "Overview"
      body_text: "
        This dashboard shows:
         • Daily revenue trends
         • Order status breakdown
      "
```

```tsx title="Holistics Text Elements"
Dashboard your_dashboard {

	block block_name: ControlBlock { }
	block block_name: VizBlock { }

  //highlight-start
	block dashboard_intro: TextBlock {
    content: @md
      # Welcome
      ## Overview
      
      This dashboard shows:
      
      * Daily revenue trends
      * Order status breakdown
    ;;
  }
  //highlight-end

	view: CanvasLayout {
		block dashboard_intro {
			position: pos(800, 700, 500, 400)  // position the element 800 pixels from the left of the dashboard, 700 pixels from the top, 500 pixels wide, and 400 pixels tall
		}
	}
}
```

Note: Holistics uses Markdown syntax for text formatting, providing a more familiar editing experience for developers.

## Detailed Feature Comparison

<div class="table-condensed" />

| LookML Parameter | Purpose | Support | Holistics Equivalent & Implementation |
|-----------------|---------|----------------------|-----------------------------------|
| **Dashboard Parameters** | | | |
| dashboard | Create a dashboard. | ✅ | Using Holistics Dashboard syntax `Dashboard your_dashboard { }` |
| title (for dashboard) | Change the way a dashboard name appears to users. | ✅ | Using `title: 'Dashboard Title'` |	
| description (for dashboard) | Add a description to a dashboard. | ✅ | Using `description: 'Dashboard description'` |
| enable_viz_full_screen | Define whether dashboard viewers can see dashboard tiles in full-screen and expanded views. | ❌ | Users can see full-screen VizBlock by default and admins/analysts cannot control this |
| extends	| Base the LookML dashboard on another LookML dashboard. | ✅ | Using Holistics [AML Extend](/as-code/aml/extend) |
| extension	| Require that the dashboard is extended by another dashboard. | ✔️ <br/> (partial) | No direct equivalent, but can create [AML Func](/as-code/aml/func) for a Dashboard|
| layout	| Start a section of LookML to define the elements that should go into each row of a layout: grid dashboard. | ❌ | Not supported yet, but default, our dashboard will be layout as canvas. |
| elements (for rows) | Define the elements that should go into a row of a `layout: grid` dashboard. | ❌ | Holistics doesn't support grid layout. | 
| height (for rows)	| Define the height of a row for a `layout: grid` dashboard. | ❌ | Holistics doesn't support grid layout. |
| tile_size | Define the size of a tile for a `layout: tile` dashboard. | ❌ | Not supported yet. | 
| width (for dashboard) | Define the width of the dashboard for a `layout: static` dashboard. | ✅| Can change both width and height of a Dashboard via view: <br/> `CanvasLayout { width: 1560 height: 1080 }` |
| refresh (for dashboard) | Set the interval on which dashboard elements will automatically refresh. <br/><br/> Note that the dashboard must be open in a browser window for this parameter to have an effect. <br/>This setting does not run in the background to "pre-warm" the dashboard cache. | ❌ | Not suppported yet. | 
| auto_run | 	Determine whether dashboards run automatically when initially opened or reloaded. | ✅ | By default, the Dashboard is auto-run, but users can disable it by using <br/> `settings { autorun: false }` | 
| **Filter Parameters** | | | |
| crossfilter_enabled | Enable or disable cross-filtering for a dashboard. | ✅ | Holistics support [cross-filtering](/docs/cross-filtering) by default | 
| filters_bar_collapsed | Set the dashboard filter bar as default collapsed or expanded for a dashboard. | ❌ | Holistics doesn't have dedicated filter bar as filters can place anywhere in the dashboard | 
| filters_location_top |  Set the dashboard filter bar location as top or right for a dashboard. | ✅ | Users can position filters anywhere in the dashboard | 
| filters (for dashboard) | Start a section of LookML to define dashboard filters. | ✅ | Using `block block_name: ControlBlock { }` |
| name (for filters) | Create a filter. | ✅ | Using `block block_name: ControlBlock { }` | 
| title (for filters) | Change the way a filter name appears to users. | ✅ | Using `label: 'Filter Label'` | 
| type (for filters) | Determine the type of filter to be used. | ✅ | Using `type: 'field'` | 
| default_value	| Set a default value for a filter, if desired. | ✅ | Using `default { operator: 'is', value: ['value1', 'value2'] }` |
| allow_multiple_values | Limit users to a single filter value. | ✅ | Using `settings { input_type: 'single' }` |  
| required | Require that a filter is selected. | ❌ | Not supported yet. | 
| ui_config | Configure the filter controls that are available when users view a LookML dashboard. Has subparameters type, display, and options. | ❌ | Not supported yet. | 
| model (for filters) | Specify the model that contains the underlying field of a `type: field_filter` filter. | ✅ | No equivalent in Holistics | 
| explore (for filters) | Specify the Explore that contains the underlying field of a `type: field_filter` filter. | ✅ | Using `dataset: dataset_name` | 
| field | Specify the underlying field of a `type: field_filter` filter. | ✅ | Using `field: ref('model_name', 'field_name')` | 
| listens_to_filters | Narrow suggestions for dashboard filters of field_filter based on what the user enters for another dashboard filters of `type: field_filter`. | ✅ | Holistics [Parrent-child filter](/docs/filters/parent-child) | 