<style>
.cohort-container {
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
font-size: 12px;
overflow-x: auto;
padding: 1rem;

/* Centralized color scale settings */
--hue: 201;
--saturation: 96%;
}

.cohort-table {
border-collapse: collapse;
width: 100%;
min-width: 900px;
}

.cohort-table th,
.cohort-table td {
padding: 8px 12px;
text-align: center;
border: 1px solid #E5E7EB;
white-space: nowrap;
}

.cohort-table thead th {
background-color: #F9FAFB;
font-weight: 600;
color: #374151;
}

.cohort-table th.month-header {
min-width: 55px;
}

.cohort-table th.cohort-header {
text-align: left;
min-width: 120px;
}

.cohort-table th.size-header {
text-align: right;
min-width: 120px;
}

.cohort-table td.cohort-cell {
text-align: left;
font-weight: 500;
color: #111827;
background-color: #FFFFFF;
}

.cohort-table td.size-cell {
text-align: right;
color: #6B7280;
background-color: #FFFFFF;
}

/* Centralized color scale for percentage cells */
.cohort-table td.percentage-cell {
--percentage: 0;
--bg-lightness: calc(95 - var(--percentage) * 50);
--text-lightness: calc(25 + (1 - var(--percentage)) * 30);

font-weight: 500;
min-width: 55px;
background-color: hsl(var(--hue) var(--saturation) calc(var(--bg-lightness) * 1%));
color: hsl(var(--hue) var(--saturation) calc(var(--text-lightness) * 1%));
}


.month-group-header {
text-align: center;
font-weight: 600;
color: #374151;
}
</style>

<div class="cohort-container">
<table class="cohort-table">
<thead>
<tr>
<th class="cohort-header" rowspan="2">Cohort Month ↑</th>
<th class="size-header" rowspan="2">Users Cohort Size</th>
<th class="month-group-header" colspan="13">Month Number</th>
</tr>
<tr>
{% map(columns) %}
<th class="month-header"><span>{{ `Month Number` }}</span>
{% end %}
</tr>
</thead>
<tbody>
{% map(rows) %}
<tr>
<td class="cohort-cell">{{ `Cohort Month` }}</td>
<td class="size-cell">{{ `Users Cohort Size` }}</td>
{% map(values) %}
<td class="percentage-cell" style="--percentage: {{ value.`Heat Intensity`.raw }};">{{ value.`Total Users` }}</td>
{% end %}
</tr>
{% end %}
</tbody>
</table>
</div>      