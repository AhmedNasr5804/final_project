# F1 History & Future Analysis
End-to-end capstone data analysis project on Formula 1 history (1950–2020), built for NTI (National Telecommunication Institution).

This repository covers the full analytics lifecycle:
- Python preprocessing + exploratory data analysis (EDA)
- SQL Server schema design + KPI querying
- Power BI dashboarding
- Automated report and presentation generation

## Project scope
- **Dataset source:** Kaggle (Formula 1 World Championship dataset)
- **Coverage:** 14 related tables (drivers, races, results, lap times, qualifying, pit stops, standings, etc.)
- **Scale:** ~660k+ rows across all tables
- **Main outputs:** cleaned datasets, 20 EDA figures, SQL KPI scripts, Power BI dashboard, written report, and presentation

## Repository structure
```text
final_project/
├─ data/
│  └─ clean/                         # cleaned CSVs used for analysis and BI
├─ f1_datasets/                      # raw/source CSVs
├─ notebooks/
│  ├─ build_notebook.py              # generates the analysis notebook programmatically
│  ├─ F1_Preprocessing_and_EDA.ipynb
│  └─ F1_Preprocessing_and_EDA_executed.ipynb
├─ outputs/
│  └─ figures/                       # exported EDA figures (01..20)
├─ sql/
│  └─ f1_schema_and_queries.sql      # SQL schema, data load, integrity checks, KPI queries
├─ powerbi/
│  ├─ F1_analysis.pbix
│  ├─ F1_analysis.pdf
│  └─ PowerBI_Dashboard_Guide.md
├─ report/
│  ├─ build_report.js
│  └─ F1_History_Future_Analysis_Report.docx
├─ presentation/
│  ├─ build_presentation.js
│  ├─ Presentation_Script.md
│  └─ F1_History_Future_Analysis_Presentation.pptx
└─ README.md
```

## Workflow summary
1. **Preprocess and analyze in Python**
   - Normalizes raw data (including `\N` null handling), preserves meaningful nulls, adds encoded columns, and exports cleaned CSVs.
   - Produces visual analytics figures under `outputs/figures/`.

2. **Model and query in SQL Server**
   - Creates `F1Analysis` database schema with primary/foreign keys.
   - Includes bulk load scripts for cleaned CSVs.
   - Provides KPI query set for historical, performance, and competitiveness analysis.

3. **Visualize in Power BI**
   - `powerbi/F1_analysis.pbix` contains the dashboard file.
   - `powerbi/PowerBI_Dashboard_Guide.md` documents data connections, measures, and dashboard build steps.

4. **Generate report and presentation**
   - `report/build_report.js` builds the DOCX report.
   - `presentation/build_presentation.js` builds the PPTX deck.

## How to run / reproduce
### 1) Python notebook generation
From the project root, run:
- `python notebooks/build_notebook.py`

This regenerates `notebooks/F1_Preprocessing_and_EDA.ipynb`.

### 2) SQL setup and KPIs
Open `sql/f1_schema_and_queries.sql` in SQL Server Management Studio and execute sections in order:
1. Database and table creation
2. Bulk insert cleaned CSVs
3. Foreign key constraints
4. Integrity checks
5. KPI query section

### 3) Build presentation
```bash
cd presentation
npm install
node build_presentation.js
```

### 4) Build report
```bash
cd report
npm install
node build_report.js
```

## Key deliverables
- Cleaned analytics-ready CSV layer (`data/clean/`)
- 20 generated figures (`outputs/figures/`)
- SQL schema + KPI suite (`sql/f1_schema_and_queries.sql`)
- Power BI dashboard and guide (`powerbi/`)
- Final report and presentation artifacts (`report/`, `presentation/`)

## Tech stack
- **Python:** pandas, numpy, matplotlib, seaborn, nbformat
- **SQL:** SQL Server (DDL, constraints, KPI queries)
- **BI:** Power BI
- **Node.js:** `pptxgenjs`, `docx`

## Author
Ahmed Mohamed  
NTI — National Telecommunication Institution
