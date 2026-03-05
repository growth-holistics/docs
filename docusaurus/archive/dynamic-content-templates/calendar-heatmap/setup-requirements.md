Calendar Heatmap (Holistics Dynamic Content Block) – Key Requirements

# Data (daily grain)

- One row per day.

- Required fields:
    - `Date`
    - `Value` (e.g., Revenue)
    - `Day Of Week` → integer 1–7 (Mon–Sun)
    - `Week Index` → continuous week index across the full date range
    - `Color Bucket` → integer 0–5 (intensity level)

- Optional fields:
    - Month Label → e.g., Jan 2025
    - Month Label Display → 'block' once per month, else 'none'
    - Month Week Index → first week column of each month

# Query / table settings

- **Pagination size must exceed total rows** (e.g., >365 for 1 year).

- Sort data by Date ascending.

# Dynamic Content Block template

- Loop rows with ``{% map(rows) %}``.

- Use **CSS grid**:
    - `grid-column` = week index
    - `grid-row` = day-of-week

- Use `.raw` for grid positioning values.

- Use `.formatted` or string fields for CSS class names.

# Layout

- Separate grid rows for:
    - **Month labels**
    - **Heatmap cells**

- Allow horizontal scroll if multiple months/years.

# Color scaling

- Normalize value (e.g., `value / window_max(value)`).

- Convert to bucket 0–5 for color classes.

# Common pitfalls

- Pagination truncates rows → only first month appears.

- Week index resets monthly → months overlap.