# F1 Analysis — PowerBI Dashboard Guide

**Author:** Ahmed Mohamed | **Institution:** NTI — National Telecommunication Institution  
**Data source:** Cleaned CSVs from `data/clean/` OR the `F1Analysis` SQL Server database

---

## Before You Start — Connect to Your Data

### Option A: Import CSVs directly

1. Open **Power BI Desktop**.
2. In the top ribbon click **Home → Get Data → Text/CSV**.
3. Navigate to `D:\NTI-DataAnalysis\final_project\data\clean\`.
4. Select `results.csv` → click **Load**.
5. Repeat for every CSV: `circuits`, `constructors`, `drivers`, `races`, `status`, `constructor_results`, `constructor_standings`, `driver_standings`, `qualifying`, `lap_times`, `pit_stops`, `sprint_results`, `seasons`.

### Option B: Import from SQL Server

1. Click **Home → Get Data → SQL Server**.
2. In the **Server** field type your machine name (e.g. `.\SQLEXPRESS` or `localhost`).
3. In the **Database** field type `F1Analysis`.
4. Click **OK → Load** and select all tables.

### Set Up Relationships (if using CSVs)

1. In the left sidebar click the **Model** icon (three boxes connected by lines).
2. You will see all tables as boxes. Drag and connect:

   | From (column) | To (column) |
   |---|---|
   | `races[raceId]` | `results[raceId]` |
   | `races[raceId]` | `driver_standings[raceId]` |
   | `races[raceId]` | `constructor_standings[raceId]` |
   | `races[raceId]` | `constructor_results[raceId]` |
   | `races[raceId]` | `qualifying[raceId]` |
   | `races[raceId]` | `lap_times[raceId]` |
   | `races[raceId]` | `pit_stops[raceId]` |
   | `races[raceId]` | `sprint_results[raceId]` |
   | `drivers[driverId]` | `results[driverId]` |
   | `drivers[driverId]` | `driver_standings[driverId]` |
   | `drivers[driverId]` | `qualifying[driverId]` |
   | `drivers[driverId]` | `lap_times[driverId]` |
   | `drivers[driverId]` | `pit_stops[driverId]` |
   | `constructors[constructorId]` | `results[constructorId]` |
   | `constructors[constructorId]` | `constructor_results[constructorId]` |
   | `constructors[constructorId]` | `constructor_standings[constructorId]` |
   | `circuits[circuitId]` | `races[circuitId]` |
   | `status[statusId]` | `results[statusId]` |

3. For every relationship make sure the cardinality is **Many to One (*)→1)** and the cross-filter is **Single**.

### Create Required Measures

Before building dashboards, create these DAX measures. In the ribbon click **Home → New Measure** for each:

```dax
-- Total Wins
Total Wins = CALCULATE(COUNTROWS(results), results[positionOrder] = 1)

-- Win Rate %
Win Rate % = 
DIVIDE(
    CALCULATE(COUNTROWS(results), results[positionOrder] = 1),
    COUNTROWS(results),
    0
) * 100

-- Podium Rate %
Podium Rate % = 
DIVIDE(
    CALCULATE(COUNTROWS(results), results[positionOrder] <= 3),
    COUNTROWS(results),
    0
) * 100

-- DNF Rate %
DNF Rate % = 
DIVIDE(
    CALCULATE(COUNTROWS(results), results[finished] = 0),
    COUNTROWS(results),
    0
) * 100

-- Avg Points Per Race
Avg Points Per Race = AVERAGE(results[points])

-- Pole to Win Rate %
Pole to Win Rate % = 
VAR PoleRaceIds = CALCULATETABLE(VALUES(qualifying[raceId]), qualifying[position] = 1)
VAR PoleDrivers = CALCULATETABLE(
    SUMMARIZE(qualifying, qualifying[raceId], qualifying[driverId]),
    qualifying[position] = 1
)
RETURN
DIVIDE(
    CALCULATE(COUNTROWS(results),
        results[positionOrder] = 1,
        TREATAS(PoleDrivers, results[raceId], results[driverId])),
    COUNTROWS(DISTINCT(qualifying[raceId])),
    0
) * 100

-- Title Margin (current filter context — use on champion detail page)
Title Margin = 
VAR P1 = CALCULATE(MAX(driver_standings[points]), driver_standings[position] = 1)
VAR P2 = CALCULATE(MAX(driver_standings[points]), driver_standings[position] = 2)
RETURN P1 - P2
```

---

## Color Theme Setup

1. In the top ribbon click **View → Themes → Customize current theme**.
2. Set the following colors:

   | Slot | Hex Code | Meaning |
   |---|---|---|
   | Color 1 | `#E10600` | F1 Red — primary |
   | Color 2 | `#FFD700` | Championship Gold |
   | Color 3 | `#A8A9AD` | F1 Silver |
   | Color 4 | `#0067FF` | Accent Blue |
   | Color 5 | `#27AE60` | Success Green |
   | Color 6 | `#E67E22` | Warning Orange |

3. Set **Background** to `#1E1E1E` (dark) or `#F5F5F5` (light — choose one and keep it consistent).
4. Click **Apply** and **Save current theme** as `F1Theme.json` so you can reuse it.

---

## Dashboard 1 — Executive Overview (Audience: Management & FIA)

**Purpose:** High-level KPIs showing the sport's growth, champion history, and season competitiveness for strategic decision-making.

### Page setup

1. Right-click the tab at the bottom → **Rename Page** → type `Executive Overview`.
2. In the **Visualizations** pane on the right, click the **Format page** icon (paint roller).
3. Under **Canvas background** set color to `#1E1E1E` and transparency to `0%`.

### Visualisation 1 — KPI Cards (top row)

1. Click anywhere on the canvas.
2. In the **Visualizations** pane click the **Card** icon (rectangle with number).
3. From the **Fields** pane drag `races[raceId]` into the **Fields** well.
4. Click the dropdown next to the field → select **Count (Distinct)**.
5. In the **Format visual** pane → **Callout value** → set font size `36`, color `#FFD700`.
6. Under **Category label** type `Total Races`.
7. Repeat steps 2–6 for three more cards:
   - Card 2: `drivers[driverId]` → Count Distinct → label `Total Drivers`
   - Card 3: `seasons[year]` → Count → label `Seasons`
   - Card 4: `circuits[circuitId]` → Count Distinct → label `Circuits`
8. Arrange the four cards in a horizontal row at the top of the canvas. Resize each to roughly equal width.

### Visualisation 2 — Races per Season (Line Chart)

1. Click an empty area on the canvas.
2. In **Visualizations** click **Line chart**.
3. Drag `races[year]` → **X-axis**.
4. Drag `races[raceId]` → **Y-axis** → set aggregation to **Count**.
5. In **Format visual** → **Lines** → set color to `#E10600`, stroke width `3`.
6. **Title** → type `Races per Season (1950–2020)`.
7. Enable **Data labels** → set color `#FFD700`.

### Visualisation 3 — Season Competitiveness (Bar Chart)

1. Click an empty area on the canvas.
2. In **Visualizations** click **Clustered bar chart**.
3. Open the SQL query result for KPI 11 as a new table (see note below), or create a calculated table:
   - Click **Modeling → New Table**.
   - Paste the DAX:
     ```dax
     SeasonCompetitiveness = 
     SUMMARIZE(
         driver_standings,
         races[year],
         "P1_Points", CALCULATE(MAX(driver_standings[points]), driver_standings[position]=1),
         "P2_Points", CALCULATE(MAX(driver_standings[points]), driver_standings[position]=2)
     )
     ```
4. Drag `year` → **Y-axis**, `P1_Points` and `P2_Points` → **X-axis**.
5. Title: `Champion vs Runner-Up Points by Season`.

### Visualisation 4 — World Champions Table

1. Click empty area → **Visualizations** → **Table** icon.
2. Drag: `races[year]`, `drivers[full_name]`, `drivers[nationality]`, `driver_standings[points]`, `driver_standings[wins]`.
3. Filter: in the **Filters** pane drag `driver_standings[position]` → select `is 1`.
4. Sort by `year` ascending.
5. In **Format visual** → **Style presets** → select **Bold header** → change header color to `#E10600`.

### Visualisation 5 — Nationality Dominance Donut

1. Click empty area → **Visualizations** → **Donut chart**.
2. Drag `drivers[nationality]` → **Legend**.
3. Drag `results[points]` → **Values** → aggregation Sum.
4. Under **Format visual** → **Slices** → use the F1 color palette.
5. In **Filters** pane, add a **Top N filter** on `nationality`: Top 8 by Sum of `results[points]`.
6. Title: `Points Share by Driver Nationality (Top 8)`.

---

## Dashboard 2 — Driver Performance (Audience: Analysts & Media)

**Purpose:** Deep dive into individual driver statistics, career trajectory, and head-to-head comparisons.

### Page setup

1. Right-click the bottom tab → **Rename Page** → `Driver Performance`.
2. Set canvas background same as Dashboard 1.

### Visualisation 1 — Driver Slicer

1. Click empty area → **Visualizations** → **Slicer**.
2. Drag `drivers[full_name]` → **Field**.
3. In **Format visual** → **Slicer settings** → **Selection** → enable **Multi-select**.
4. Position this slicer on the left side of the canvas. This slicer will filter all other visuals on this page.

### Visualisation 2 — KPI Cards (filtered by slicer)

Place four cards in a top row:
- **Total Points**: `results[points]` → Sum
- **Total Wins**: Use measure `[Total Wins]`
- **Podiums**: Use measure `[Podium Rate %]`
- **Races Entered**: `results[resultId]` → Count

### Visualisation 3 — Career Points Trend (Line Chart)

1. Click empty area → **Line chart**.
2. Drag `races[year]` → **X-axis**.
3. Drag `results[points]` → **Y-axis** → Sum.
4. Drag `drivers[full_name]` → **Legend**.
5. Title: `Career Points Trend`.

### Visualisation 4 — Finishing Position Distribution (Bar Chart)

1. Click empty area → **Clustered bar chart**.
2. Drag `results[positionOrder]` → **Y-axis**.
3. Drag `results[resultId]` → **X-axis** → Count.
4. In **Filters** → filter `positionOrder` to **between 1 and 20**.
5. Sort by `positionOrder` ascending.
6. Title: `Finish Position Distribution`.
7. Color bars by value: In **Format visual** → **Data colors** → enable **Conditional formatting** → color scale from `#27AE60` (low position = good) to `#E10600` (high position = bad).

### Visualisation 5 — DNF vs Finish Pie

1. Click empty area → **Pie chart**.
2. Drag `results[finished]` → **Legend** (rename values: 0 = DNF, 1 = Finished using a calculated column in Power Query).
3. Drag `results[resultId]` → **Values** → Count.
4. Set slice colors: Finished = `#27AE60`, DNF = `#E10600`.

### Visualisation 6 — Head-to-Head Comparison (Scatter)

1. Click empty area → **Scatter chart**.
2. Drag `drivers[full_name]` → **Values**.
3. Drag measure `[Win Rate %]` → **X-axis**.
4. Drag measure `[Podium Rate %]` → **Y-axis**.
5. Drag `results[points]` (Sum) → **Size**.
6. Title: `Win Rate vs Podium Rate (bubble size = total points)`.
7. Add a constant line at the average win rate: **Analytics pane** → **Average line** → color `#FFD700`.

---

## Dashboard 3 — Constructor & Sponsor Insights (Audience: Sponsors & Investors)

**Purpose:** Team-level metrics that sponsors care about: wins, visibility (race entries), and consistency.

### Page setup

1. Rename page `Sponsor Intelligence`.

### Visualisation 1 — Constructor Slicer

1. Add a **Slicer** for `constructors[name]`.
2. Enable multi-select.

### Visualisation 2 — KPI Cards

- **Season Wins** (filtered by slicer): `[Total Wins]`
- **Total Points**: `constructor_results[points]` → Sum
- **Avg Points per Race**: `[Avg Points Per Race]`
- **Podium Rate**: `[Podium Rate %]`

### Visualisation 3 — Constructor Points Over Time (Line Chart)

1. **Line chart** → X: `races[year]`, Y: `constructor_results[points]` Sum, Legend: `constructors[name]`.
2. Set line thickness to `3`.
3. Apply **Top N filter**: top 6 constructors by total points.
4. Title: `Season Points Progression — Top 6 Teams`.

### Visualisation 4 — Points Distribution per Constructor (Box Plot / Violin)

PowerBI does not have a native box plot. Use instead:

1. Download the **Box and Whisker Chart** visual: click **...** (three dots) in the Visualizations pane → **Get more visuals** → search "Box and Whisker" → Add.
2. Drag `constructors[name]` → **Category**, `results[points]` → **Sampling**.
3. Title: `Season Points Variability per Constructor`.

### Visualisation 5 — Constructor Wins by Season (Clustered Column)

1. **Stacked column chart** → X: `races[year]`, Y: `[Total Wins]`, Legend: `constructors[name]`.
2. Apply Top 6 filter.
3. Title: `Race Wins by Constructor per Season`.

### Visualisation 6 — Win Rate vs DNF Rate Matrix (Scatter)

1. **Scatter chart** → Values: `constructors[name]`, X: `[Win Rate %]`, Y: `[DNF Rate %]`, Size: Sum of `constructor_results[points]`.
2. Add **Quadrant lines**: Analytics pane → **Constant lines** (X and Y at averages).
3. Annotate quadrants mentally: Top-right = fast but unreliable, Bottom-right = fast & reliable (ideal for sponsors).
4. Title: `Win Rate vs DNF Rate (Sponsor Reliability Matrix)`.

---

## Dashboard 4 — Race Strategy & Technical (Audience: Engineers & Technical Staff)

**Purpose:** Pit stop efficiency, lap time evolution, qualifying trends.

### Page setup

1. Rename page `Technical Analysis`.

### Visualisation 1 — Year Slicer

1. Add a **Slicer** for `races[year]` → set to **Range** slider mode (in Format visual → **Slicer settings → Style → Between**).

### Visualisation 2 — Average Pit Stop Duration Trend (Line + Area)

1. **Area chart** → X: `races[year]`, Y: `pit_stops[duration]` Average.
2. Apply filter: `pit_stops[duration_valid]` = 1.
3. Set fill color `#E10600`, line color `#FFD700`.
4. Title: `Average Pit Stop Duration (s) per Season`.

### Visualisation 3 — Fastest Lap Time Evolution (Line Chart)

1. **Line chart** → X: `races[year]`, Y: `lap_times[milliseconds]` Minimum → divide by 1000 (create calculated column `lap_times[seconds] = lap_times[milliseconds] / 1000`).
2. Invert Y-axis: **Format visual** → **Y-axis** → **Invert range** → On.
3. Title: `Fastest Lap Time (s) per Season — Lower = Faster`.
4. Color: `#E10600`.

### Visualisation 4 — Pit Stops per Race Distribution (Bar Chart)

1. Create a calculated column in **pit_stops**:
   - Click **Data view** (table icon) → select `pit_stops` table.
   - **New Column**: `StopNumber = pit_stops[stop]`.
2. **Clustered bar chart** → X: `pit_stops[stop]` (Count), Y: create a grouped count. Actually use a **Histogram**:
   - Download **Histogram Chart** from marketplace (same steps as box plot).
   - Drag `pit_stops[stop]` → **Value**.
3. Title: `Distribution of Pit Stop Numbers per Driver per Race`.

### Visualisation 5 — Q1/Q2/Q3 Participation Rate Over Years (Stacked Bar)

1. Create a calculated table:
   ```dax
   QualiParticipation = 
   ADDCOLUMNS(
       SUMMARIZE(qualifying, races[year]),
       "Q1 Count", CALCULATE(COUNTROWS(qualifying), NOT ISBLANK(qualifying[q1_ms])),
       "Q2 Count", CALCULATE(COUNTROWS(qualifying), NOT ISBLANK(qualifying[q2_ms])),
       "Q3 Count", CALCULATE(COUNTROWS(qualifying), NOT ISBLANK(qualifying[q3_ms]))
   )
   ```
2. **Stacked bar chart** → Y: `year`, X: Q1/Q2/Q3 counts.
3. Colors: Q1=`#A8A9AD`, Q2=`#FFD700`, Q3=`#E10600`.
4. Title: `Qualifying Session Participation by Year`.

### Visualisation 6 — Grid vs Finish Heatmap

PowerBI does not have a native hexbin. Use a **Matrix** visual instead:

1. **Matrix** visual → Rows: `results[grid]`, Columns: `results[positionOrder]`, Values: `results[resultId]` Count.
2. Filter rows and columns: both between 1 and 20.
3. In **Format visual** → **Cell elements** → enable **Background color** → conditional formatting → color scale `#1E1E1E` (low count) to `#E10600` (high count).
4. Title: `Grid Position → Finish Position Heatmap`.

---

## Dashboard 5 — Global Reach & History (Audience: Commercial Rights, Broadcasters)

**Purpose:** Geographic spread, decade-by-decade evolution, and national representation to support rights deals and market expansion.

### Page setup

1. Rename page `Global & Historical`.

### Visualisation 1 — World Circuit Map (Map Visual)

1. Click empty area → **Visualizations** → **Map** icon.
2. Drag `circuits[lat]` → **Latitude**, `circuits[lng]` → **Longitude**.
3. Drag `circuits[name]` → **Tooltips**.
4. Drag `circuits[country]` → **Legend**.
5. Drag a count of `races[raceId]` → **Size** (shows which circuits hosted the most races).
6. In **Format visual** → **Map styles** → set style to **Dark** (matches F1 theme).
7. Title: `F1 Circuits Around the World`.

### Visualisation 2 — Races by Country (Filled Map)

1. Click empty area → **Visualizations** → **Filled map**.
2. Drag `circuits[country]` → **Location**.
3. Drag `races[raceId]` (Count) → **Color saturation**.
4. Set color from `#1E1E1E` (few races) to `#E10600` (many races).
5. Title: `Total Races Hosted per Country`.

### Visualisation 3 — Driver Nationality Timeline (Stacked Area)

1. **Stacked area chart** → X: `races[year]`, Y: `results[resultId]` Count, Legend: `drivers[nationality]`.
2. Apply Top 8 filter on nationality.
3. Title: `Driver Representation by Nationality over Time`.

### Visualisation 4 — Season Calendar Growth (Bar + Line combo)

1. **Line and clustered column chart** (combo chart, found in the visualization pane).
2. Column Y: `races[raceId]` Count per year.
3. Line Y: a running total measure:
   ```dax
   Cumulative Races = 
   CALCULATE(COUNTROWS(races), FILTER(ALL(races), races[year] <= MAX(races[year])))
   ```
4. Title: `Annual Races + Cumulative Total (F1 Calendar Growth)`.

### Visualisation 5 — Decade Summary Table

1. **Table** visual → Columns:
   - `races[decade]`
   - Distinct `drivers[driverId]` count → rename `Drivers`
   - Distinct `constructors[constructorId]` count → rename `Teams`
   - `races[raceId]` count → rename `Races`
   - `results[points]` sum → rename `Points Scored`
   - `[Total Wins]` per decade
2. In **Format visual** → enable **Conditional formatting** on Points Scored → color gradient.
3. Title: `F1 Decade Summary`.

---

## Final Steps — Report & Publishing

### Add Slicers / Cross-Filters
1. Click any slicer → in top ribbon **Format** → **Edit interactions** → click the **Filter** icon on each visual to make the slicer filter all visuals on the page.

### Add Page Navigation Buttons
1. Click **Insert → Buttons → Blank**.
2. In **Format button** → **Button text** → type the dashboard name (e.g. `Executive`).
3. Under **Action** → enable → **Type: Page navigation** → select the target page.
4. Repeat for each dashboard. Group all navigation buttons in the same header area across every page.

### Save the File
1. **File → Save As** → name it `F1_Dashboard.pbix`.
2. Save to `D:\NTI-DataAnalysis\final_project\powerbi\`.

### Export PDF (for submission)
1. **File → Export → Export to PDF**.
2. This exports all pages as a single PDF for your project submission.
