"""
Builds the F1 Preprocessing + EDA Jupyter notebook programmatically.
Run this script once to generate F1_Preprocessing_and_EDA.ipynb
"""
import nbformat
from nbformat.v4 import new_notebook, new_markdown_cell, new_code_cell

cells = []

# ─── TITLE ───────────────────────────────────────────────────────────────────
cells.append(new_markdown_cell(
    "# F1 History & Future Analysis\n"
    "## Preprocessing + Exploratory Data Analysis Notebook\n"
    "**Author:** Ahmed Mohamed | **Institution:** NTI — National Telecommunication Institution  \n"
    "**Dataset:** Formula 1 World Championship 1950–2020 (Kaggle)\n\n"
    "This notebook follows a strict sequential structure:\n"
    "1. **Setup** — imports, paths, F1 visual theme\n"
    "2. **Preprocessing Pipeline** — clean every table, encode where useful, save cleaned CSVs\n"
    "3. **EDA Pipeline** — deep analysis per table, cross-table linked insights, save all figures\n"
))

# ─── SECTION 1 — SETUP ───────────────────────────────────────────────────────
cells.append(new_markdown_cell("## 1. Setup — Imports, Paths & Visual Theme"))

cells.append(new_code_cell(
    "import os, warnings\n"
    "import pandas as pd\n"
    "import numpy as np\n"
    "import matplotlib.pyplot as plt\n"
    "import matplotlib.ticker as mticker\n"
    "import seaborn as sns\n"
    "from pathlib import Path\n"
    "\n"
    "warnings.filterwarnings('ignore')\n"
    "\n"
    "# ── Paths ──────────────────────────────────────────────────────────────────\n"
    "ROOT       = Path(r'D:\\NTI-DataAnalysis\\final_project')\n"
    "RAW_DIR    = ROOT / 'f1_datasets'\n"
    "CLEAN_DIR  = ROOT / 'data' / 'clean'\n"
    "FIG_DIR    = ROOT / 'outputs' / 'figures'\n"
    "CLEAN_DIR.mkdir(parents=True, exist_ok=True)\n"
    "FIG_DIR.mkdir(parents=True, exist_ok=True)\n"
    "\n"
    "# ── F1 Color Palette ───────────────────────────────────────────────────────\n"
    "F1_RED    = '#E10600'\n"
    "F1_GOLD   = '#FFD700'\n"
    "F1_SILVER = '#A8A9AD'\n"
    "F1_DARK   = '#1E1E1E'\n"
    "F1_WHITE  = '#F5F5F5'\n"
    "F1_BLUE   = '#0067FF'\n"
    "\n"
    "PALETTE = [F1_RED, F1_GOLD, F1_BLUE, F1_SILVER, '#27AE60', '#E67E22',\n"
    "           '#8E44AD', '#16A085', '#D35400', '#2980B9']\n"
    "\n"
    "# ── Matplotlib global style ────────────────────────────────────────────────\n"
    "plt.rcParams.update({\n"
    "    'figure.facecolor' : '#1E1E1E',\n"
    "    'axes.facecolor'   : '#2A2A2A',\n"
    "    'axes.edgecolor'   : '#555555',\n"
    "    'axes.labelcolor'  : '#F5F5F5',\n"
    "    'xtick.color'      : '#F5F5F5',\n"
    "    'ytick.color'      : '#F5F5F5',\n"
    "    'text.color'       : '#F5F5F5',\n"
    "    'grid.color'       : '#444444',\n"
    "    'grid.linestyle'   : '--',\n"
    "    'grid.alpha'       : 0.5,\n"
    "    'axes.titlesize'   : 14,\n"
    "    'axes.labelsize'   : 11,\n"
    "    'figure.titlesize' : 16,\n"
    "    'legend.facecolor' : '#2A2A2A',\n"
    "    'legend.edgecolor' : '#555555',\n"
    "})\n"
    "sns.set_palette(PALETTE)\n"
    "\n"
    "# ── Helper functions ───────────────────────────────────────────────────────\n"
    "NULL_MARKER = r'\\N'\n"
    "\n"
    "def load_raw(filename):\n"
    "    return pd.read_csv(RAW_DIR / filename, na_values=[NULL_MARKER])\n"
    "\n"
    "def save_fig(name):\n"
    "    path = FIG_DIR / f'{name}.png'\n"
    "    plt.savefig(path, dpi=150, bbox_inches='tight',\n"
    "                facecolor=plt.gcf().get_facecolor())\n"
    "    print(f'  Figure saved -> {path.name}')\n"
    "\n"
    "def save_clean(df, name):\n"
    "    path = CLEAN_DIR / name\n"
    "    df.to_csv(path, index=False)\n"
    "    print(f'  Saved {name}: {df.shape[0]:,} rows x {df.shape[1]} cols')\n"
    "\n"
    "def laptime_to_ms(t):\n"
    "    \"\"\"Convert '1:23.456' lap-time string to milliseconds.\"\"\"\n"
    "    try:\n"
    "        t = str(t)\n"
    "        if ':' in t:\n"
    "            m, s = t.split(':')\n"
    "            return int(m) * 60000 + int(float(s) * 1000)\n"
    "        return np.nan\n"
    "    except:\n"
    "        return np.nan\n"
    "\n"
    "def encode_pos_text(x):\n"
    "    \"\"\"Encode positionText: finish position as int, special codes as negatives.\"\"\"\n"
    "    mapping = {'R': 0, 'D': -1, 'E': -2, 'W': -3, 'F': -4, 'N': -5}\n"
    "    x = str(x)\n"
    "    if x in mapping:\n"
    "        return mapping[x]\n"
    "    try:\n"
    "        return int(float(x))\n"
    "    except:\n"
    "        return np.nan\n"
    "\n"
    "print('Setup complete.')\n"
    "print(f'Raw data  : {RAW_DIR}')\n"
    "print(f'Clean data: {CLEAN_DIR}')\n"
    "print(f'Figures   : {FIG_DIR}')\n"
))

# ─── SECTION 2 — PREPROCESSING ───────────────────────────────────────────────
cells.append(new_markdown_cell(
    "---\n"
    "## 2. Preprocessing Pipeline\n\n"
    "**Rules applied:**\n"
    "- `\\N` Kaggle sentinel is treated as NaN.\n"
    "- Nulls are **kept** unless the row is factually meaningless without the value.\n"
    "- URL columns carry no analytical value and are dropped.\n"
    "- Datetime columns are parsed so time-based aggregations work.\n"
    "- Label-encoding added as `*_enc` companion columns (original labels preserved).\n"
    "- No rows deleted unless exactly duplicated.\n"
))

# 2.1 status
cells.append(new_markdown_cell("### 2.1 `status.csv`\nMaps numeric status codes to finish descriptions. We add a broad category column."))
cells.append(new_code_cell(
    "status = load_raw('status.csv')\n"
    "print(status.shape)\n"
    "status.head()\n"
))
cells.append(new_code_cell(
    "def categorise_status(s):\n"
    "    s = str(s).lower()\n"
    "    if 'finished' in s:                                         return 'Finished'\n"
    "    if any(x in s for x in ['accident','collision','spun off','damage']): return 'Accident'\n"
    "    if any(x in s for x in [\n"
    "        'engine','gearbox','transmission','electrical','hydraulics',\n"
    "        'brakes','throttle','fuel','water','oil','clutch','suspension',\n"
    "        'wheel','tyre','driveshaft','differential','alternator','exhaust',\n"
    "        'overheating','power','mechanical','electronics','turbo','pneumatic',\n"
    "        'coolant','fire','battery','radiator','wing']):\n"
    "                                                                 return 'Mechanical Failure'\n"
    "    if any(x in s for x in ['disqualified','excluded']):        return 'Disqualified'\n"
    "    if any(x in s for x in ['withdrew','retired','not classified',\n"
    "                             'not started','did not qualify',\n"
    "                             'did not pre-qualify']):            return 'Withdrew/DNQ'\n"
    "    if 'lapped' in s:                                           return 'Finished (Lapped)'\n"
    "    return 'Other'\n"
    "\n"
    "status['status_category']     = status['status'].apply(categorise_status)\n"
    "status['status_category_enc'] = pd.Categorical(status['status_category']).codes\n"
    "save_clean(status, 'status.csv')\n"
    "status['status_category'].value_counts()\n"
))

# 2.2 circuits
cells.append(new_markdown_cell("### 2.2 `circuits.csv`\nGeographic reference table. Drop URL; encode country."))
cells.append(new_code_cell(
    "circuits = load_raw('circuits.csv')\n"
    "print('Nulls before:', circuits.isnull().sum().to_dict())\n"
    "circuits = circuits.drop(columns=['url'])\n"
    "circuits['alt'] = pd.to_numeric(circuits['alt'], errors='coerce')\n"
    "circuits['country_enc'] = pd.Categorical(circuits['country']).codes\n"
    "save_clean(circuits, 'circuits.csv')\n"
    "circuits.describe()\n"
))

# 2.3 seasons
cells.append(new_markdown_cell("### 2.3 `seasons.csv`\nSimple year list. Drop URL."))
cells.append(new_code_cell(
    "seasons = load_raw('seasons.csv')\n"
    "seasons = seasons.drop(columns=['url'])\n"
    "save_clean(seasons, 'seasons.csv')\n"
    "seasons.head()\n"
))

# 2.4 constructors
cells.append(new_markdown_cell("### 2.4 `constructors.csv`\nTeam reference. Drop URL; encode nationality."))
cells.append(new_code_cell(
    "constructors = load_raw('constructors.csv')\n"
    "constructors = constructors.drop(columns=['url'])\n"
    "constructors['nationality_enc'] = pd.Categorical(constructors['nationality']).codes\n"
    "save_clean(constructors, 'constructors.csv')\n"
    "print(constructors.shape)\n"
    "constructors.head()\n"
))

# 2.5 drivers
cells.append(new_markdown_cell(
    "### 2.5 `drivers.csv`\n"
    "Driver reference. `number` and `code` are null for most pre-1990s drivers — correct absence, kept. "
    "Parse `dob` and derive `birth_year`. Add `full_name` helper column."
))
cells.append(new_code_cell(
    "drivers = load_raw('drivers.csv')\n"
    "print('Nulls:', drivers.isnull().sum().to_dict())\n"
    "drivers = drivers.drop(columns=['url'])\n"
    "drivers['dob']        = pd.to_datetime(drivers['dob'], errors='coerce')\n"
    "drivers['birth_year'] = drivers['dob'].dt.year\n"
    "drivers['full_name']  = drivers['forename'].str.strip() + ' ' + drivers['surname'].str.strip()\n"
    "drivers['nationality_enc'] = pd.Categorical(drivers['nationality']).codes\n"
    "save_clean(drivers, 'drivers.csv')\n"
    "drivers[['driverId','full_name','dob','birth_year','nationality']].head(10)\n"
))

# 2.6 races
cells.append(new_markdown_cell(
    "### 2.6 `races.csv`\n"
    "Race schedule reference. Drop URL and all session-schedule columns (fp1/fp2/fp3/quali/sprint times — "
    "mostly null for pre-2000s and not used in analysis). Parse `date`; derive `decade`."
))
cells.append(new_code_cell(
    "races = load_raw('races.csv')\n"
    "drop_cols = ['url','fp1_date','fp1_time','fp2_date','fp2_time',\n"
    "             'fp3_date','fp3_time','quali_date','quali_time',\n"
    "             'sprint_date','sprint_time']\n"
    "races = races.drop(columns=drop_cols)\n"
    "races['date']   = pd.to_datetime(races['date'], errors='coerce')\n"
    "races['decade'] = (races['year'] // 10 * 10).astype(str) + 's'\n"
    "save_clean(races, 'races.csv')\n"
    "races.head()\n"
))

# 2.7 results
cells.append(new_markdown_cell(
    "### 2.7 `results.csv` *(primary fact table)*\n"
    "- `position` null = DNF/DSQ — kept, flagged with `finished` binary column.\n"
    "- `time`, `milliseconds`, `fastestLap*` nulls are for historical races with no timing data — kept.\n"
    "- `positionText` encoded: finish position → int; R=0, D=-1, E=-2, W=-3, F=-4, N=-5.\n"
    "- `fastestLapTime` string converted to milliseconds."
))
cells.append(new_code_cell(
    "results = load_raw('results.csv')\n"
    "print('Shape:', results.shape)\n"
    "print('Nulls:', results.isnull().sum().to_dict())\n"
))
cells.append(new_code_cell(
    "results['finished']         = results['position'].notna().astype(int)\n"
    "results['positionText_enc'] = results['positionText'].apply(encode_pos_text)\n"
    "\n"
    "for col in ['position','milliseconds','fastestLap','rank','fastestLapSpeed']:\n"
    "    results[col] = pd.to_numeric(results[col], errors='coerce')\n"
    "\n"
    "results['fastestLapTime_ms'] = results['fastestLapTime'].apply(laptime_to_ms)\n"
    "\n"
    "save_clean(results, 'results.csv')\n"
    "results[['resultId','raceId','driverId','constructorId','grid',\n"
    "         'position','positionText','points','finished']].head()\n"
))

# 2.8 constructor_results
cells.append(new_markdown_cell("### 2.8 `constructor_results.csv`\n`status` column is 99.9% null — dropped."))
cells.append(new_code_cell(
    "con_res = load_raw('constructor_results.csv')\n"
    "print('Status null rate:', con_res['status'].isnull().mean())\n"
    "con_res = con_res.drop(columns=['status'])\n"
    "save_clean(con_res, 'constructor_results.csv')\n"
    "con_res.head()\n"
))

# 2.9 constructor_standings
cells.append(new_markdown_cell("### 2.9 `constructor_standings.csv`\nEncode `positionText`."))
cells.append(new_code_cell(
    "con_std = load_raw('constructor_standings.csv')\n"
    "con_std['positionText_enc'] = con_std['positionText'].apply(encode_pos_text)\n"
    "save_clean(con_std, 'constructor_standings.csv')\n"
    "con_std.head()\n"
))

# 2.10 driver_standings
cells.append(new_markdown_cell("### 2.10 `driver_standings.csv`\nEncode `positionText`."))
cells.append(new_code_cell(
    "drv_std = load_raw('driver_standings.csv')\n"
    "drv_std['positionText_enc'] = drv_std['positionText'].apply(encode_pos_text)\n"
    "save_clean(drv_std, 'driver_standings.csv')\n"
    "drv_std.head()\n"
))

# 2.11 qualifying
cells.append(new_markdown_cell(
    "### 2.11 `qualifying.csv`\n"
    "Q2/Q3 nulls = driver eliminated in earlier session — kept. Convert Q1/Q2/Q3 time strings to ms."
))
cells.append(new_code_cell(
    "quali = load_raw('qualifying.csv')\n"
    "print('Q2 null %:', quali['q2'].isnull().mean()*100)\n"
    "print('Q3 null %:', quali['q3'].isnull().mean()*100)\n"
    "\n"
    "for q in ['q1','q2','q3']:\n"
    "    quali[q + '_ms'] = quali[q].apply(laptime_to_ms)\n"
    "\n"
    "save_clean(quali, 'qualifying.csv')\n"
    "quali[['qualifyId','raceId','driverId','position','q1','q1_ms','q2_ms','q3_ms']].head()\n"
))

# 2.12 lap_times
cells.append(new_markdown_cell("### 2.12 `lap_times.csv`\nLargest table (589k rows). No nulls. `milliseconds` is authoritative timing column."))
cells.append(new_code_cell(
    "lap_times = load_raw('lap_times.csv')\n"
    "print('Shape:', lap_times.shape)\n"
    "print('Nulls:', lap_times.isnull().sum().to_dict())\n"
    "print('Suspicious ms <= 0:', (lap_times['milliseconds'] <= 0).sum())\n"
    "save_clean(lap_times, 'lap_times.csv')\n"
    "lap_times.head()\n"
))

# 2.13 pit_stops
cells.append(new_markdown_cell("### 2.13 `pit_stops.csv`\nConvert `duration` to float. Flag impossible durations (<1s or >600s) without removing them."))
cells.append(new_code_cell(
    "pit_stops = load_raw('pit_stops.csv')\n"
    "pit_stops['duration'] = pd.to_numeric(pit_stops['duration'], errors='coerce')\n"
    "invalid = (pit_stops['duration'] < 1) | (pit_stops['duration'] > 600)\n"
    "pit_stops['duration_valid'] = (~invalid).astype(int)\n"
    "print(f'Invalid duration rows flagged: {invalid.sum()}')\n"
    "save_clean(pit_stops, 'pit_stops.csv')\n"
    "pit_stops.describe()\n"
))

# 2.14 sprint_results
cells.append(new_markdown_cell("### 2.14 `sprint_results.csv`\nSame structure as `results`. Apply same encoding."))
cells.append(new_code_cell(
    "sprint = load_raw('sprint_results.csv')\n"
    "print('Nulls:', sprint.isnull().sum().to_dict())\n"
    "sprint['finished']         = sprint['position'].notna().astype(int)\n"
    "sprint['positionText_enc'] = sprint['positionText'].apply(encode_pos_text)\n"
    "for col in ['position','milliseconds','fastestLap']:\n"
    "    sprint[col] = pd.to_numeric(sprint[col], errors='coerce')\n"
    "sprint['fastestLapTime_ms'] = sprint['fastestLapTime'].apply(laptime_to_ms)\n"
    "save_clean(sprint, 'sprint_results.csv')\n"
    "sprint.head()\n"
))

# 2.15 Summary
cells.append(new_markdown_cell("### 2.15 Preprocessing Summary"))
cells.append(new_code_cell(
    "print('=== Cleaned CSV Files ===')\n"
    "total_rows = 0\n"
    "for f in sorted(os.listdir(CLEAN_DIR)):\n"
    "    if f.endswith('.csv'):\n"
    "        df = pd.read_csv(CLEAN_DIR / f)\n"
    "        total_rows += len(df)\n"
    "        print(f'  {f:<38} {df.shape[0]:>8,} rows  x  {df.shape[1]:>2} cols')\n"
    "print(f'\\nTotal rows across all tables: {total_rows:,}')\n"
))

# ─── SECTION 3 — EDA ─────────────────────────────────────────────────────────
cells.append(new_markdown_cell(
    "---\n"
    "## 3. Exploratory Data Analysis (EDA) Pipeline\n\n"
    "All cleaned tables are loaded from `data/clean/`. "
    "Sections are linked via shared keys (`raceId`, `driverId`, `constructorId`) "
    "producing cross-table insights. Every figure is saved to `outputs/figures/`.\n"
))

# 3.0 Load clean
cells.append(new_markdown_cell("### 3.0 Load All Cleaned Tables"))
cells.append(new_code_cell(
    "circuits     = pd.read_csv(CLEAN_DIR / 'circuits.csv')\n"
    "seasons      = pd.read_csv(CLEAN_DIR / 'seasons.csv')\n"
    "constructors = pd.read_csv(CLEAN_DIR / 'constructors.csv')\n"
    "drivers      = pd.read_csv(CLEAN_DIR / 'drivers.csv', parse_dates=['dob'])\n"
    "races        = pd.read_csv(CLEAN_DIR / 'races.csv',   parse_dates=['date'])\n"
    "results      = pd.read_csv(CLEAN_DIR / 'results.csv')\n"
    "con_res      = pd.read_csv(CLEAN_DIR / 'constructor_results.csv')\n"
    "con_std      = pd.read_csv(CLEAN_DIR / 'constructor_standings.csv')\n"
    "drv_std      = pd.read_csv(CLEAN_DIR / 'driver_standings.csv')\n"
    "quali        = pd.read_csv(CLEAN_DIR / 'qualifying.csv')\n"
    "lap_times    = pd.read_csv(CLEAN_DIR / 'lap_times.csv')\n"
    "pit_stops    = pd.read_csv(CLEAN_DIR / 'pit_stops.csv')\n"
    "sprint       = pd.read_csv(CLEAN_DIR / 'sprint_results.csv')\n"
    "status       = pd.read_csv(CLEAN_DIR / 'status.csv')\n"
    "print('All clean tables loaded.')\n"
))

# 3.1 Circuits
cells.append(new_markdown_cell(
    "### 3.1 Circuits EDA\n"
    "**Question:** Which countries host the most F1 circuits, and what is the altitude profile of tracks?\n"
    "Altitude matters for engine performance (thinner air at high altitude requires tuning)."
))
cells.append(new_code_cell(
    "print(f'Total circuits: {len(circuits)}')\n"
    "print(f'Countries represented: {circuits[\"country\"].nunique()}')\n"
    "print(circuits.describe())\n"
))
cells.append(new_code_cell(
    "fig, axes = plt.subplots(1, 2, figsize=(14, 5))\n"
    "fig.suptitle('Fig 1 — Circuits: Global Distribution', color='#F5F5F5', fontsize=15)\n"
    "\n"
    "top_countries = circuits['country'].value_counts().head(15)\n"
    "axes[0].barh(top_countries.index[::-1], top_countries.values[::-1],\n"
    "             color=[PALETTE[i % len(PALETTE)] for i in range(len(top_countries))])\n"
    "axes[0].set_title('Top 15 Countries by Circuit Count')\n"
    "axes[0].set_xlabel('Number of Circuits')\n"
    "\n"
    "alt_data = circuits['alt'].dropna()\n"
    "axes[1].hist(alt_data, bins=20, color=F1_RED, edgecolor='#1E1E1E', alpha=0.85)\n"
    "axes[1].axvline(alt_data.mean(), color=F1_GOLD, linestyle='--',\n"
    "                label=f'Mean: {alt_data.mean():.0f}m')\n"
    "axes[1].set_title('Circuit Altitude Distribution (metres)')\n"
    "axes[1].set_xlabel('Altitude (m)')\n"
    "axes[1].set_ylabel('Count')\n"
    "axes[1].legend()\n"
    "\n"
    "save_fig('01_circuits_overview')\n"
    "plt.show()\n"
))

# 3.2 Drivers
cells.append(new_markdown_cell(
    "### 3.2 Drivers EDA\n"
    "**Questions:** Which nationalities dominate F1 entry? How has the age profile of drivers changed?\n"
    "Understanding demographics reveals the sport's geographic evolution."
))
cells.append(new_code_cell(
    "print(f'Total drivers: {len(drivers)}')\n"
    "print(f'Nationalities: {drivers[\"nationality\"].nunique()}')\n"
    "print(f'DOB available: {drivers[\"dob\"].notna().sum()} / {len(drivers)}')\n"
))
cells.append(new_code_cell(
    "fig, axes = plt.subplots(1, 2, figsize=(14, 6))\n"
    "fig.suptitle('Fig 2 — Driver Demographics (1950–2020)', color='#F5F5F5', fontsize=15)\n"
    "\n"
    "nat_counts = drivers['nationality'].value_counts().head(15)\n"
    "axes[0].barh(nat_counts.index[::-1], nat_counts.values[::-1],\n"
    "             color=[PALETTE[i % len(PALETTE)] for i in range(len(nat_counts))])\n"
    "axes[0].set_title('Top 15 Driver Nationalities')\n"
    "axes[0].set_xlabel('Number of Drivers')\n"
    "\n"
    "axes[1].hist(drivers['birth_year'].dropna(), bins=30, color=F1_GOLD, edgecolor='#1E1E1E')\n"
    "axes[1].set_title('Driver Birth Year Distribution')\n"
    "axes[1].set_xlabel('Birth Year')\n"
    "axes[1].set_ylabel('Count')\n"
    "\n"
    "save_fig('02_driver_demographics')\n"
    "plt.show()\n"
))

# 3.3 Races
cells.append(new_markdown_cell(
    "### 3.3 Races EDA — Season History\n"
    "**Question:** How has the F1 calendar grown over 70 years? "
    "Expansion of the calendar reflects commercialisation and global reach of the sport."
))
cells.append(new_code_cell(
    "races_per_year = races.groupby('year').size().reset_index(name='n_races')\n"
    "print(f'Total races: {len(races)}')\n"
    "print(f'Season span: {races[\"year\"].min()} - {races[\"year\"].max()}')\n"
    "print(races_per_year.tail(10))\n"
))
cells.append(new_code_cell(
    "fig, axes = plt.subplots(2, 1, figsize=(14, 9))\n"
    "fig.suptitle('Fig 3 — F1 Season History', color='#F5F5F5', fontsize=15)\n"
    "\n"
    "axes[0].fill_between(races_per_year['year'], races_per_year['n_races'],\n"
    "                     color=F1_RED, alpha=0.75)\n"
    "axes[0].plot(races_per_year['year'], races_per_year['n_races'],\n"
    "             color=F1_GOLD, linewidth=2)\n"
    "axes[0].set_title('Races per Season 1950–2020')\n"
    "axes[0].set_xlabel('Year')\n"
    "axes[0].set_ylabel('Races')\n"
    "\n"
    "decade_counts = races.groupby('decade').size()\n"
    "axes[1].bar(decade_counts.index, decade_counts.values,\n"
    "            color=PALETTE[:len(decade_counts)], edgecolor='#1E1E1E')\n"
    "axes[1].set_title('Total Races per Decade')\n"
    "axes[1].set_xlabel('Decade')\n"
    "axes[1].set_ylabel('Total Races')\n"
    "\n"
    "save_fig('03_season_history')\n"
    "plt.show()\n"
))

# 3.4 Results
cells.append(new_markdown_cell(
    "### 3.4 Race Results EDA\n"
    "**Questions:**\n"
    "- How reliable have F1 cars become over the decades (DNF rate)?\n"
    "- Does starting grid position determine the winner?\n"
    "- Who are the all-time highest scoring drivers?\n"
))
cells.append(new_code_cell(
    "# Master merged table: results + race year + driver name + constructor + status\n"
    "res_race = results.merge(races[['raceId','year','name']], on='raceId')\n"
    "res_full = res_race.merge(\n"
    "    drivers[['driverId','full_name','nationality']], on='driverId')\n"
    "res_full = res_full.merge(\n"
    "    constructors[['constructorId','name']].rename(\n"
    "        columns={'name':'constructor_name'}), on='constructorId')\n"
    "res_full = res_full.merge(\n"
    "    status[['statusId','status_category']], on='statusId')\n"
    "print('Merged results shape:', res_full.shape)\n"
))
cells.append(new_code_cell(
    "dnf_by_year = (res_full.groupby('year')\n"
    "               .apply(lambda x: (x['finished']==0).sum() / len(x) * 100)\n"
    "               .reset_index(name='dnf_pct'))\n"
    "\n"
    "fig, axes = plt.subplots(1, 2, figsize=(14, 5))\n"
    "fig.suptitle('Fig 4 — Race Reliability & Finish Status', color='#F5F5F5', fontsize=15)\n"
    "\n"
    "axes[0].plot(dnf_by_year['year'], dnf_by_year['dnf_pct'], color=F1_RED, linewidth=2)\n"
    "axes[0].fill_between(dnf_by_year['year'], dnf_by_year['dnf_pct'],\n"
    "                     alpha=0.3, color=F1_RED)\n"
    "axes[0].set_title('DNF Rate (%) per Season — Improving Reliability')\n"
    "axes[0].set_xlabel('Year')\n"
    "axes[0].set_ylabel('DNF %')\n"
    "\n"
    "cat_counts = res_full['status_category'].value_counts()\n"
    "axes[1].pie(cat_counts.values, labels=cat_counts.index,\n"
    "            colors=PALETTE[:len(cat_counts)], autopct='%1.1f%%',\n"
    "            startangle=140, textprops={'color':'#F5F5F5'})\n"
    "axes[1].set_title('All-Time Result Status Breakdown')\n"
    "\n"
    "save_fig('04_reliability_and_status')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "finished_only = results[results['finished']==1].dropna(subset=['grid','position'])\n"
    "finished_only = finished_only[\n"
    "    (finished_only['grid'] > 0) & (finished_only['position'] > 0)]\n"
    "corr = finished_only['grid'].corr(finished_only['position'])\n"
    "print(f'Grid vs Finish correlation: {corr:.3f}')\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(8, 7))\n"
    "hb = ax.hexbin(finished_only['grid'], finished_only['position'],\n"
    "               gridsize=30, cmap='Reds', mincnt=1)\n"
    "ax.set_xlabel('Grid Position (Qualifying)')\n"
    "ax.set_ylabel('Finishing Position')\n"
    "ax.set_title(f'Fig 5 — Grid vs Finish Position (corr={corr:.2f})')\n"
    "plt.colorbar(hb, ax=ax, label='Race Count')\n"
    "save_fig('05_grid_vs_finish')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "driver_total_pts = (res_full.groupby(['driverId','full_name'])['points']\n"
    "                   .sum().reset_index()\n"
    "                   .sort_values('points', ascending=False).head(10))\n"
    "print(driver_total_pts[['full_name','points']].to_string(index=False))\n"
    "\n"
    "pts_by_year = (res_full[res_full['driverId'].isin(driver_total_pts['driverId'])]\n"
    "               .groupby(['year','full_name'])['points'].sum().reset_index())\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(14, 6))\n"
    "for i, name in enumerate(driver_total_pts['full_name']):\n"
    "    d = pts_by_year[pts_by_year['full_name'] == name]\n"
    "    ax.plot(d['year'], d['points'], label=name,\n"
    "            color=PALETTE[i % len(PALETTE)], linewidth=1.8)\n"
    "ax.set_title('Fig 6 — Season Points: Top 10 All-Time Drivers')\n"
    "ax.set_xlabel('Year')\n"
    "ax.set_ylabel('Season Points')\n"
    "ax.legend(fontsize=8, ncol=2)\n"
    "save_fig('06_top_drivers_points_trend')\n"
    "plt.show()\n"
))

# 3.5 Constructors
cells.append(new_markdown_cell(
    "### 3.5 Constructor (Team) EDA\n"
    "**Questions:** Which teams accumulated the most all-time points? "
    "How have the leading teams' fortunes changed over time? "
    "These insights matter for sponsors evaluating teams for partnership."
))
cells.append(new_code_cell(
    "con_pts = (con_res.merge(constructors[['constructorId','name','nationality']], on='constructorId')\n"
    "           .groupby(['constructorId','name'])['points'].sum()\n"
    "           .reset_index().sort_values('points', ascending=False))\n"
    "\n"
    "fig, axes = plt.subplots(1, 2, figsize=(14, 6))\n"
    "fig.suptitle('Fig 7 — Constructor Performance (All Time)', color='#F5F5F5', fontsize=15)\n"
    "\n"
    "top_con = con_pts.head(15)\n"
    "axes[0].barh(top_con['name'][::-1], top_con['points'][::-1],\n"
    "             color=[PALETTE[i % len(PALETTE)] for i in range(len(top_con))])\n"
    "axes[0].set_title('Top 15 Constructors by Total Points')\n"
    "axes[0].set_xlabel('Total Points')\n"
    "\n"
    "con_nat = constructors['nationality'].value_counts().head(12)\n"
    "axes[1].bar(con_nat.index, con_nat.values,\n"
    "            color=[PALETTE[i % len(PALETTE)] for i in range(len(con_nat))])\n"
    "axes[1].set_title('Constructor Nationalities')\n"
    "axes[1].set_xticklabels(con_nat.index, rotation=45, ha='right')\n"
    "axes[1].set_ylabel('Count')\n"
    "\n"
    "save_fig('07_constructor_overview')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "top6_ids  = con_pts.head(6)['constructorId'].tolist()\n"
    "top6_names = con_pts.head(6)['name'].tolist()\n"
    "\n"
    "con_yearly = (con_res.merge(races[['raceId','year']], on='raceId')\n"
    "              .merge(constructors[['constructorId','name']], on='constructorId')\n"
    "              .query('constructorId in @top6_ids')\n"
    "              .groupby(['year','name'])['points'].sum().reset_index())\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(14, 6))\n"
    "for i, cname in enumerate(top6_names):\n"
    "    d = con_yearly[con_yearly['name'] == cname]\n"
    "    ax.plot(d['year'], d['points'], label=cname,\n"
    "            color=PALETTE[i], linewidth=2.2)\n"
    "ax.set_title('Fig 8 — Season Points: Top 6 Constructors Over Time')\n"
    "ax.set_xlabel('Year')\n"
    "ax.set_ylabel('Season Points')\n"
    "ax.legend()\n"
    "save_fig('08_constructor_points_trend')\n"
    "plt.show()\n"
))

# 3.6 Championships
cells.append(new_markdown_cell(
    "### 3.6 Driver Standings & Championship Analysis\n"
    "**Questions:** Who are the most successful champions? "
    "Has the points gap between champion and runner-up grown (dominance eras)?"
))
cells.append(new_code_cell(
    "drv_std_race = drv_std.merge(races[['raceId','year']], on='raceId')\n"
    "last_race_per_year = (drv_std_race.groupby('year')['raceId']\n"
    "                     .max().reset_index(name='last_raceId'))\n"
    "\n"
    "champions = (drv_std_race\n"
    "             .merge(last_race_per_year,\n"
    "                    left_on=['year','raceId'], right_on=['year','last_raceId'])\n"
    "             .query('position == 1')\n"
    "             .merge(drivers[['driverId','full_name','nationality']], on='driverId')\n"
    "             [['year','full_name','nationality','points','wins']])\n"
    "print('Championships identified:', len(champions))\n"
    "champions.tail(10)\n"
))
cells.append(new_code_cell(
    "champ_wins = champions['full_name'].value_counts().head(15)\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(10, 6))\n"
    "colors = [F1_GOLD if v >= 3 else F1_RED for v in champ_wins.values[::-1]]\n"
    "bars = ax.barh(champ_wins.index[::-1], champ_wins.values[::-1], color=colors)\n"
    "ax.set_title('Fig 9 — F1 World Championship Titles by Driver')\n"
    "ax.set_xlabel('Championship Titles')\n"
    "for bar, val in zip(bars, champ_wins.values[::-1]):\n"
    "    ax.text(bar.get_width()+0.05, bar.get_y()+bar.get_height()/2,\n"
    "            str(val), va='center', color='#F5F5F5', fontsize=10)\n"
    "save_fig('09_championship_titles')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "fig, ax = plt.subplots(figsize=(14, 5))\n"
    "ax.scatter(champions['year'], champions['points'], s=60, color=F1_GOLD, zorder=5)\n"
    "ax.plot(champions['year'], champions['points'], color=F1_RED, lw=1, alpha=0.5)\n"
    "# Annotate every 10 years\n"
    "for _, row in champions[champions['year'] % 10 == 0].iterrows():\n"
    "    ax.annotate(row['full_name'].split()[-1],\n"
    "                (row['year'], row['points']),\n"
    "                textcoords='offset points', xytext=(0,8),\n"
    "                fontsize=7, color='#F5F5F5', ha='center')\n"
    "ax.set_title('Fig 10 — Championship-Winning Season Points 1950–2020')\n"
    "ax.set_xlabel('Year')\n"
    "ax.set_ylabel('Points')\n"
    "save_fig('10_champion_season_points')\n"
    "plt.show()\n"
))

# 3.7 Qualifying
cells.append(new_markdown_cell(
    "### 3.7 Qualifying EDA\n"
    "**Questions:** How has qualifying speed improved? Does pole position guarantee a win? "
    "These metrics are essential KPIs for team performance benchmarking."
))
cells.append(new_code_cell(
    "quali_race = quali.merge(races[['raceId','year']], on='raceId')\n"
    "q1_by_year = quali_race.groupby('year')['q1_ms'].median().dropna() / 1000\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(14, 5))\n"
    "ax.plot(q1_by_year.index, q1_by_year.values, color=F1_RED, lw=2)\n"
    "ax.fill_between(q1_by_year.index, q1_by_year.values, alpha=0.25, color=F1_RED)\n"
    "ax.set_title('Fig 11 — Median Q1 Lap Time (s) per Season — Qualifying Speed Evolution')\n"
    "ax.set_xlabel('Year')\n"
    "ax.set_ylabel('Median Q1 Time (seconds)')\n"
    "save_fig('11_qualifying_speed_evolution')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "pole = quali.query('position == 1')[['raceId','driverId']].rename(\n"
    "    columns={'driverId':'pole_driver'})\n"
    "winner = results.query('positionOrder == 1')[['raceId','driverId']].rename(\n"
    "    columns={'driverId':'win_driver'})\n"
    "pw = pole.merge(winner, on='raceId')\n"
    "pw['pole_won'] = pw['pole_driver'] == pw['win_driver']\n"
    "pw_year = pw.merge(races[['raceId','year']], on='raceId')\n"
    "pole_win_rate = pw_year.groupby('year')['pole_won'].mean() * 100\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(14, 5))\n"
    "ax.bar(pole_win_rate.index, pole_win_rate.values, color=F1_GOLD, alpha=0.8)\n"
    "ax.axhline(pole_win_rate.mean(), color=F1_RED, linestyle='--',\n"
    "           label=f'Overall avg {pole_win_rate.mean():.1f}%')\n"
    "ax.set_title('Fig 12 — Pole Position -> Race Win Conversion Rate (%)')\n"
    "ax.set_xlabel('Year')\n"
    "ax.set_ylabel('Win Rate from Pole (%)')\n"
    "ax.legend()\n"
    "save_fig('12_pole_to_win_rate')\n"
    "plt.show()\n"
    "print(f'Overall pole-to-win rate: {pole_win_rate.mean():.1f}%')\n"
))

# 3.8 Lap Times
cells.append(new_markdown_cell(
    "### 3.8 Lap Times EDA\n"
    "**Questions:** How have lap times evolved — proof of engineering progress? "
    "Do front runners maintain significantly faster lap times than mid-field?"
))
cells.append(new_code_cell(
    "lap_race = lap_times.merge(races[['raceId','year']], on='raceId')\n"
    "fastest_per_year = lap_race.groupby('year')['milliseconds'].min() / 1000\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(14, 5))\n"
    "ax.plot(fastest_per_year.index, fastest_per_year.values, color=F1_RED, lw=2.5)\n"
    "ax.fill_between(fastest_per_year.index, fastest_per_year.values,\n"
    "                alpha=0.3, color=F1_RED)\n"
    "ax.invert_yaxis()\n"
    "ax.set_title('Fig 13 — Fastest Single Lap per Season (seconds) — F1 Car Speed Progress')\n"
    "ax.set_xlabel('Year')\n"
    "ax.set_ylabel('Fastest Lap (s) [lower = faster]')\n"
    "save_fig('13_fastest_lap_by_year')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "lt = lap_times.copy()\n"
    "lt['pos_band'] = pd.cut(lt['position'], bins=[0,3,6,10,20],\n"
    "                        labels=['P1-3','P4-6','P7-10','P11+'])\n"
    "band_ms = lt.groupby('pos_band', observed=True)['milliseconds'].median() / 1000\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(8, 5))\n"
    "bars = ax.bar(band_ms.index.astype(str), band_ms.values,\n"
    "              color=[F1_GOLD, F1_RED, F1_SILVER, F1_BLUE])\n"
    "ax.set_title('Fig 14 — Median Lap Time by Race Position Band')\n"
    "ax.set_xlabel('Position Band')\n"
    "ax.set_ylabel('Median Lap Time (seconds)')\n"
    "for bar, val in zip(bars, band_ms.values):\n"
    "    ax.text(bar.get_x()+bar.get_width()/2, bar.get_height()+0.3,\n"
    "            f'{val:.1f}s', ha='center', color='#F5F5F5')\n"
    "save_fig('14_lap_time_by_position_band')\n"
    "plt.show()\n"
))

# 3.9 Pit Stops
cells.append(new_markdown_cell(
    "### 3.9 Pit Stops EDA\n"
    "**Questions:** Have pit stops become faster (better equipment + crew training)? "
    "How many stops per race is most common? Strategy KPI for team performance."
))
cells.append(new_code_cell(
    "pit_race = pit_stops.merge(races[['raceId','year']], on='raceId')\n"
    "valid_pits = pit_race[pit_race['duration_valid'] == 1]\n"
    "avg_duration = valid_pits.groupby('year')['duration'].mean()\n"
    "\n"
    "fig, axes = plt.subplots(1, 2, figsize=(14, 5))\n"
    "fig.suptitle('Fig 15 — Pit Stop Strategy Analysis', color='#F5F5F5', fontsize=15)\n"
    "\n"
    "axes[0].plot(avg_duration.index, avg_duration.values, color=F1_RED, lw=2)\n"
    "axes[0].fill_between(avg_duration.index, avg_duration.values, alpha=0.3, color=F1_RED)\n"
    "axes[0].set_title('Average Pit Stop Duration (s) per Season')\n"
    "axes[0].set_xlabel('Year')\n"
    "axes[0].set_ylabel('Duration (seconds)')\n"
    "\n"
    "stops_dist = (pit_stops.groupby(['raceId','driverId'])['stop']\n"
    "              .max().reset_index(name='total_stops')\n"
    "              ['total_stops'].value_counts().sort_index())\n"
    "axes[1].bar(stops_dist.index.astype(str), stops_dist.values,\n"
    "            color=PALETTE[:len(stops_dist)])\n"
    "axes[1].set_title('Pit Stops per Driver per Race — Distribution')\n"
    "axes[1].set_xlabel('Number of Pit Stops')\n"
    "axes[1].set_ylabel('Count')\n"
    "\n"
    "save_fig('15_pit_stops_analysis')\n"
    "plt.show()\n"
))

# 3.10 Cross-table linked EDA
cells.append(new_markdown_cell(
    "### 3.10 Cross-Table Linked EDA — Strategic Insights\n"
    "These are the highest-value insights linking multiple tables together. "
    "They answer questions that require joining facts across the schema."
))
cells.append(new_code_cell(
    "# Fig 16: Fastest lap speed vs champion points — are faster cars producing dominant champions?\n"
    "spd = (results.merge(races[['raceId','year']], on='raceId')\n"
    "       .dropna(subset=['fastestLapSpeed'])\n"
    "       .groupby('year')['fastestLapSpeed'].max().reset_index())\n"
    "champ_pts_s = champions.set_index('year')['points']\n"
    "\n"
    "fig, ax1 = plt.subplots(figsize=(14, 6))\n"
    "ax2 = ax1.twinx()\n"
    "ax1.plot(spd['year'], spd['fastestLapSpeed'], color=F1_RED, lw=2.5,\n"
    "         label='Fastest Lap Speed (km/h)')\n"
    "ax2.plot(champ_pts_s.index, champ_pts_s.values, color=F1_GOLD, lw=2,\n"
    "         linestyle='--', label='Champion Points')\n"
    "ax1.set_xlabel('Year')\n"
    "ax1.set_ylabel('Fastest Lap Speed (km/h)', color=F1_RED)\n"
    "ax2.set_ylabel('Champion Season Points', color=F1_GOLD)\n"
    "ax1.set_title('Fig 16 — Speed Evolution vs Championship Dominance')\n"
    "l1,lb1 = ax1.get_legend_handles_labels()\n"
    "l2,lb2 = ax2.get_legend_handles_labels()\n"
    "ax1.legend(l1+l2, lb1+lb2, loc='upper left')\n"
    "save_fig('16_speed_vs_dominance')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "# Fig 17: Home race advantage\n"
    "driver_nat = drivers[['driverId','nationality']].copy()\n"
    "race_ckt = (races[['raceId','year','circuitId']]\n"
    "            .merge(circuits[['circuitId','country']], on='circuitId')\n"
    "            .rename(columns={'country':'race_country'}))\n"
    "\n"
    "home_res = (results.merge(race_ckt, on='raceId')\n"
    "            .merge(driver_nat, on='driverId'))\n"
    "home_res['is_home'] = home_res['nationality'] == home_res['race_country']\n"
    "\n"
    "home_pts  = home_res.groupby('is_home')['points'].mean()\n"
    "home_wins = home_res.groupby('is_home').apply(\n"
    "    lambda x: (x['positionOrder']==1).mean()*100)\n"
    "\n"
    "fig, axes = plt.subplots(1, 2, figsize=(10, 5))\n"
    "fig.suptitle('Fig 17 — Home Race Advantage', color='#F5F5F5', fontsize=15)\n"
    "labels = ['Away Race','Home Race']\n"
    "axes[0].bar(labels, [home_pts.get(False,0), home_pts.get(True,0)],\n"
    "            color=[F1_SILVER, F1_GOLD])\n"
    "axes[0].set_title('Average Points Scored')\n"
    "axes[0].set_ylabel('Points')\n"
    "axes[1].bar(labels, [home_wins.get(False,0), home_wins.get(True,0)],\n"
    "            color=[F1_SILVER, F1_GOLD])\n"
    "axes[1].set_title('Race Win Rate (%)')\n"
    "axes[1].set_ylabel('Win %')\n"
    "save_fig('17_home_race_advantage')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "# Fig 18: Nationality dominance by decade\n"
    "decade_nat = (res_full.groupby(['year','nationality'])['points'].sum().reset_index())\n"
    "decade_nat['decade'] = (decade_nat['year'] // 10 * 10).astype(str) + 's'\n"
    "top_nats = res_full.groupby('nationality')['points'].sum().nlargest(8).index.tolist()\n"
    "dn_top = decade_nat[decade_nat['nationality'].isin(top_nats)]\n"
    "dpivot = dn_top.groupby(['decade','nationality'])['points'].sum().unstack(fill_value=0)\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(12, 6))\n"
    "dpivot.plot(kind='bar', stacked=True, ax=ax,\n"
    "            color=PALETTE[:len(dpivot.columns)], edgecolor='#1E1E1E', width=0.75)\n"
    "ax.set_title('Fig 18 — Driver Points by Nationality per Decade (Top 8 Nations)')\n"
    "ax.set_xlabel('Decade')\n"
    "ax.set_ylabel('Total Points')\n"
    "ax.legend(loc='upper left', fontsize=9)\n"
    "plt.xticks(rotation=45)\n"
    "save_fig('18_nationality_dominance_by_decade')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "# Fig 19: Constructor championships — same team sweeps?\n"
    "con_std_race = con_std.merge(races[['raceId','year']], on='raceId')\n"
    "last_race_py = (con_std_race.groupby('year')['raceId']\n"
    "                .max().reset_index(name='last_raceId'))\n"
    "con_champs = (con_std_race\n"
    "              .merge(last_race_py, left_on=['year','raceId'],\n"
    "                     right_on=['year','last_raceId'])\n"
    "              .query('position == 1')\n"
    "              .merge(constructors[['constructorId','name']], on='constructorId')\n"
    "              [['year','name']].rename(columns={'name':'con_champion'}))\n"
    "\n"
    "both = champions[['year','full_name']].merge(con_champs, on='year', how='inner')\n"
    "\n"
    "# Check if driver champion raced for constructor champion\n"
    "rc = (results.merge(races[['raceId','year']], on='raceId')\n"
    "      .merge(drivers[['driverId','full_name']], on='driverId')\n"
    "      .merge(constructors[['constructorId','name']].rename(\n"
    "          columns={'name':'con_name'}), on='constructorId')\n"
    "      [['year','full_name','con_name']].drop_duplicates())\n"
    "\n"
    "check = both.merge(rc, left_on=['year','full_name'], right_on=['year','full_name'], how='left')\n"
    "check['same_team'] = check['con_name'] == check['con_champion']\n"
    "same_rate = check.dropna(subset=['same_team'])['same_team'].mean() * 100\n"
    "print(f'Driver & Constructor champion from SAME team: {same_rate:.1f}% of seasons')\n"
    "\n"
    "con_title_counts = con_champs['con_champion'].value_counts().head(10)\n"
    "fig, ax = plt.subplots(figsize=(10, 5))\n"
    "ax.barh(con_title_counts.index[::-1], con_title_counts.values[::-1],\n"
    "        color=[PALETTE[i % len(PALETTE)] for i in range(len(con_title_counts))])\n"
    "ax.set_title('Fig 19 — Constructor Championship Wins')\n"
    "ax.set_xlabel('Titles')\n"
    "save_fig('19_constructor_championship_wins')\n"
    "plt.show()\n"
))
cells.append(new_code_cell(
    "# Fig 20: Sprint results — top scorers in new format\n"
    "sprint_merged = sprint.merge(races[['raceId','year']], on='raceId')\n"
    "sprint_pts = (sprint_merged.merge(drivers[['driverId','full_name']], on='driverId')\n"
    "              .groupby('full_name')['points'].sum()\n"
    "              .sort_values(ascending=False).head(10))\n"
    "\n"
    "fig, ax = plt.subplots(figsize=(10, 5))\n"
    "ax.barh(sprint_pts.index[::-1], sprint_pts.values[::-1],\n"
    "        color=[PALETTE[i % len(PALETTE)] for i in range(10)])\n"
    "ax.set_title('Fig 20 — Top 10 Drivers by Sprint Race Points')\n"
    "ax.set_xlabel('Sprint Points')\n"
    "save_fig('20_sprint_top_drivers')\n"
    "plt.show()\n"
))

# 3.11 Summary
cells.append(new_markdown_cell("### 3.11 EDA Summary — Key Findings"))
cells.append(new_code_cell(
    "figs = sorted([f for f in os.listdir(FIG_DIR) if f.endswith('.png')])\n"
    "print(f'=== {len(figs)} figures saved to outputs/figures/ ===')\n"
    "for f in figs:\n"
    "    print(f'  {f}')\n"
    "\n"
    "print()\n"
    "print('=== KEY EDA FINDINGS ===')\n"
    "print(f'  Circuits : {len(circuits)} tracks across {circuits[\"country\"].nunique()} countries')\n"
    "print(f'  Drivers  : {len(drivers)} drivers from {drivers[\"nationality\"].nunique()} nationalities')\n"
    "print(f'  Races    : {len(races)} events from {races[\"year\"].min()} to {races[\"year\"].max()}')\n"
    "print(f'  Results  : Grid-to-finish correlation = {corr:.2f}')\n"
    "print(f'  Quali    : Pole-to-win rate = {pole_win_rate.mean():.1f}%')\n"
    "print(f'  Teams    : Driver+Constructor sweep rate = {same_rate:.1f}% of seasons')\n"
    "print(f'  DNF rate : {dnf_by_year.iloc[0][\"dnf_pct\"]:.1f}% in 1950s vs '\n"
    "      f'{dnf_by_year.iloc[-1][\"dnf_pct\"]:.1f}% in recent years')\n"
))

# ── Write notebook ────────────────────────────────────────────────────────────
nb = new_notebook(cells=cells)
nb['metadata'] = {
    'kernelspec': {
        'display_name': 'Python 3',
        'language': 'python',
        'name': 'python3'
    },
    'language_info': {
        'name': 'python',
        'version': '3.x'
    }
}

out_path = r'D:\NTI-DataAnalysis\final_project\notebooks\F1_Preprocessing_and_EDA.ipynb'
with open(out_path, 'w', encoding='utf-8') as f:
    nbformat.write(nb, f)
print(f'Notebook written -> {out_path}')
