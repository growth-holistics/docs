# Template Analysis: Record Lookup

## Overview
A detailed card visualization that displays comprehensive information for a single record, such as a user profile, product details, or customer account.

## Use Cases

### Generic Use Case
Display detailed information for a single record in a card format, ideal for profile views, detail panels, or cross-filtered drill-downs.

### Demo Use Case (E-commerce)
**Scenario**: User Profile Detail Card
- **Context**: Side card next to the Users table
- **Interaction**: Click on a table row to cross-filter and see detailed user information
- **Content**: Profile image, contact details, order history, and key metrics

**User Journey**:
1. User views a table of customers
2. Clicks on a specific customer row
3. Cross-filter triggers and updates the detail card
4. Card shows: name, email, location, profile image, total orders, lifetime value, registration date

### Other Business Applications
1. **Product Details**: Show product info when clicking on a product in inventory
2. **Deal Overview**: Display deal details when selecting from pipeline
3. **Ticket Details**: Show support ticket info when clicked from list
4. **Employee Profile**: Display team member details from org chart

## Solution Design

### Visual Structure
```
┌─────────────────────────────────────┐
│ [Profile Image]  Name               │
│                  Email               │
│                  Location            │
├─────────────────────────────────────┤
│ Metric 1    Metric 2    Metric 3    │
│ Value 1     Value 2     Value 3     │
├─────────────────────────────────────┤
│ Additional Details                  │
│ • Field 1: Value                    │
│ • Field 2: Value                    │
└─────────────────────────────────────┘
```

### Card Sections
1. **Header**: Profile image + primary info (name, title)
2. **Contact Details**: Email, phone, location with icons
3. **Metrics Bar**: Key performance indicators in a grid
4. **Details Section**: Additional fields in key-value format
5. **Actions** (optional): Links or buttons for related actions

### Design Features
- **Two-column grid**: Image on left, info on right
- **Rounded profile image**: Circular or rounded square
- **Icon integration**: Email, location, phone icons
- **Clickable links**: Email (mailto:), location (maps), external links
- **Color-coded metrics**: Positive/negative indicators
- **Responsive layout**: Stack vertically on mobile

### User Experience
- Clear visual hierarchy from primary to secondary info
- Quick scanning with metrics bar
- Action-oriented with clickable elements
- Updates dynamically via cross-filtering

## Data Requirements

### Required Fields
1. **Primary Identifier** (string): Name, Title, or ID
2. **Key Metrics** (numbers): 2-4 important metrics
3. **Detail Fields** (mixed): Additional context information

### Optional Fields
- **Image URL** (string): Profile photo or product image
- **Email** (string): For mailto: links
- **Location** (string): For Google Maps integration
- **Timestamp** (date): Registration, last login, created date
- **Status** (string): Active, pending, etc.

### Data Preparation
- Query should return exactly **1 row** (filtered by cross-filter)
- Use `LIMIT 1` or filter by selected ID
- Format dates and numbers appropriately
- Handle missing values with defaults

## Technical Considerations

### Cross-Filter Integration
```javascript
// In Holistics, the card automatically filters when:
// - User clicks on a table row
// - Dashboard filter is applied
// - URL parameter is set

// The query filters to a single record:
WHERE user_id = {{ filter.user_id }}
LIMIT 1
```

### Single Record Access
- Template uses `rows[0]` or first row logic
- All field references assume one record
- Empty state needed if no data matches filter

### CSS Approach
- CSS Grid for layout structure
- Flexbox for metric rows
- CSS variables for theming and spacing
- Responsive breakpoints for mobile

### Image Handling
- Fallback image if URL is missing
- Lazy loading for performance
- Aspect ratio preservation
- Border radius for styling

## Holistics-Specific Features

### Cross-Filtering Setup
1. Create a table visualization with user list
2. Add this record lookup card to the same dashboard
3. Enable cross-filtering on user_id field
4. When user clicks table row, card updates automatically

### Field References
```markdown
{{ `User Name` }}           # Display value
{{ `Email`.raw }}           # Raw value without formatting
{{ values.`Total Orders` }} # Formatted number value
```

## Success Metrics
- Users can quickly view detailed information without navigating away
- Cross-filtering provides seamless drill-down experience
- All critical information visible at a glance
- Actionable links (email, maps) improve workflow efficiency