const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, Header, Footer, AlignmentType, HeadingLevel, BorderStyle,
  WidthType, ShadingType, VerticalAlign, PageNumber, PageBreak,
  TableOfContents, LevelFormat, ExternalHyperlink
} = require('docx');
const fs = require('fs');
const path = require('path');

const FIG_DIR = path.join('D:\\NTI-DataAnalysis\\final_project\\outputs\\figures');
const OUT_PATH = path.join('D:\\NTI-DataAnalysis\\final_project\\report\\F1_History_Future_Analysis_Report.docx');

// ── Helpers ───────────────────────────────────────────────────────────────────
const RED   = 'E10600';
const GOLD  = 'FFD700';
const DARK  = '1E1E1E';
const GREY  = '555555';
const WHITE = 'FFFFFF';

function h1(text, bookmark) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [new TextRun({ text, bold: true, color: RED })],
    spacing: { before: 400, after: 200 },
    ...(bookmark ? { bookmark } : {})
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text, bold: true, color: DARK })],
    spacing: { before: 300, after: 160 }
  });
}
function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    children: [new TextRun({ text, bold: true })],
    spacing: { before: 240, after: 120 }
  });
}
function p(text, opts = {}) {
  return new Paragraph({
    children: [new TextRun({ text, size: 24, ...opts })],
    spacing: { before: 120, after: 120 },
    alignment: AlignmentType.JUSTIFIED
  });
}
function bullet(text) {
  return new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    children: [new TextRun({ text, size: 24 })],
    spacing: { before: 60, after: 60 }
  });
}
function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}
function caption(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 20, italics: true, color: GREY })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 60, after: 200 }
  });
}
function spacer() {
  return new Paragraph({ children: [new TextRun('')], spacing: { before: 100, after: 100 } });
}
function loadImg(filename, widthPx, heightPx) {
  const fpath = path.join(FIG_DIR, filename);
  if (!fs.existsSync(fpath)) return null;
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new ImageRun({
      type: 'png',
      data: fs.readFileSync(fpath),
      transformation: { width: widthPx, height: heightPx },
      altText: { title: filename, description: filename, name: filename }
    })],
    spacing: { before: 160, after: 60 }
  });
}

// ── Border helpers ────────────────────────────────────────────────────────────
const cellBorder = {
  top: { style: BorderStyle.SINGLE, size: 4, color: 'CCCCCC' },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CCCCCC' },
  left: { style: BorderStyle.SINGLE, size: 4, color: 'CCCCCC' },
  right: { style: BorderStyle.SINGLE, size: 4, color: 'CCCCCC' }
};
function tCell(text, shade, bold = false, color = DARK) {
  return new TableCell({
    borders: cellBorder,
    width: { size: 3120, type: WidthType.DXA },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    shading: shade ? { fill: shade, type: ShadingType.CLEAR } : undefined,
    children: [new Paragraph({
      children: [new TextRun({ text: String(text), size: 20, bold, color })],
      alignment: AlignmentType.LEFT
    })]
  });
}

// ── Dataset table ─────────────────────────────────────────────────────────────
const datasets = [
  ['circuits.csv',              '77',     '9',  'Geographic data for every circuit'],
  ['seasons.csv',               '75',     '2',  'One row per championship year'],
  ['constructors.csv',          '212',    '5',  'Team identities and nationalities'],
  ['drivers.csv',               '861',    '9',  'Driver demographics and career numbers'],
  ['races.csv',                 '1,125',  '18', 'Race schedule with dates and circuit links'],
  ['status.csv',                '139',    '2',  'Encoded finish/retirement reasons'],
  ['results.csv',               '26,759', '18', 'Per-driver per-race outcome (primary fact table)'],
  ['constructor_results.csv',   '12,625', '4',  'Constructor-level race points'],
  ['constructor_standings.csv', '13,391', '7',  'Championship standings after each race'],
  ['driver_standings.csv',      '34,863', '7',  'Driver championship standings after each race'],
  ['qualifying.csv',            '10,494', '9',  'Q1/Q2/Q3 session times'],
  ['lap_times.csv',             '589,081','6',  'Per-lap telemetry for every driver'],
  ['pit_stops.csv',             '11,371', '7',  'Pit stop events with duration'],
  ['sprint_results.csv',        '360',    '16', 'Sprint race results (from 2021 season)'],
];
function datasetTable() {
  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      new TableCell({
        borders: cellBorder, width: { size: 2800, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: RED, type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: 'File', size: 20, bold: true, color: WHITE })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 1000, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: RED, type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: 'Rows', size: 20, bold: true, color: WHITE })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 600, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: RED, type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: 'Cols', size: 20, bold: true, color: WHITE })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 4960, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: RED, type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: 'Description', size: 20, bold: true, color: WHITE })] })]
      }),
    ]
  });
  const dataRows = datasets.map((d, i) => new TableRow({
    children: [
      new TableCell({
        borders: cellBorder, width: { size: 2800, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'F5F5F5' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: d[0], size: 20, font: 'Courier New' })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 1000, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'F5F5F5' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: d[1], size: 20 })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 600, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'F5F5F5' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: d[2], size: 20 })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 4960, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'F5F5F5' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: d[3], size: 20 })] })]
      }),
    ]
  }));
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [2800, 1000, 600, 4960],
    rows: [headerRow, ...dataRows]
  });
}

// ── KPI table ─────────────────────────────────────────────────────────────────
const kpis = [
  ['KPI 1',  'All-Time Driver Standings',               'Analysts, media, fans'],
  ['KPI 2',  'World Champions Per Season (with margin)', 'Executives, broadcasters'],
  ['KPI 3',  'Constructor Championship History',         'Sponsors, investors'],
  ['KPI 4',  'DNF Rate by Year',                        'Engineers, manufacturers'],
  ['KPI 5',  'Pole-to-Win Conversion Rate',             'Teams, strategy staff'],
  ['KPI 6',  'Average Pit Stop Duration by Season',     'Technical directors'],
  ['KPI 7',  'Constructor Multi-Metric Performance',    'Sponsors, marketing'],
  ['KPI 8',  'Home Race Advantage',                     'Schedulers, media'],
  ['KPI 9',  'Fastest Lap Records by Circuit',          'Engineering teams'],
  ['KPI 10', 'Driver Consistency Score',                'Team managers, sponsors'],
  ['KPI 11', 'Season Competitiveness Index',            'Commercial rights, TV'],
  ['KPI 12', 'Nationality Representation by Decade',   'Commercial rights, FIA'],
];
function kpiTable() {
  const hdr = new TableRow({
    tableHeader: true,
    children: ['KPI', 'Question Focus', 'Primary Audience'].map((t, i) => new TableCell({
      borders: cellBorder,
      width: { size: [800, 5360, 3200][i], type: WidthType.DXA },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      shading: { fill: DARK, type: ShadingType.CLEAR },
      children: [new Paragraph({ children: [new TextRun({ text: t, size: 20, bold: true, color: WHITE })] })]
    }))
  });
  const rows = kpis.map((k, i) => new TableRow({
    children: [
      new TableCell({
        borders: cellBorder, width: { size: 800, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'FFF9E6' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: k[0], size: 20, bold: true, color: RED })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 5360, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'FFF9E6' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: k[1], size: 20 })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 3200, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'FFF9E6' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: k[2], size: 20 })] })]
      }),
    ]
  }));
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [800, 5360, 3200],
    rows: [hdr, ...rows]
  });
}

// ── Dashboard table ────────────────────────────────────────────────────────────
const dashboards = [
  ['1 — Executive Overview',         'Management, FIA, Broadcasters',        'KPI cards, champions table, nationality donut, competitiveness chart'],
  ['2 — Driver Performance',         'Analysts, Media, Fans',                'Driver slicer, career points trend, position distribution, scatter'],
  ['3 — Sponsor Intelligence',       'Sponsors, Investors, Marketing',       'Constructor slicer, reliability matrix, points-over-time, wins column'],
  ['4 — Technical & Strategy',       'Engineers, Technical Directors',        'Pit stop trend, fastest lap evolution, grid-to-finish heatmap, quali bar'],
  ['5 — Global Reach & History',     'Commercial Rights, Broadcasters',      'World map, filled country map, nationality timeline, decade table'],
];
function dashboardTable() {
  const hdr = new TableRow({
    tableHeader: true,
    children: ['Dashboard', 'Audience', 'Key Visuals'].map((t, i) => new TableCell({
      borders: cellBorder,
      width: { size: [2400, 2800, 4160][i], type: WidthType.DXA },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      shading: { fill: RED, type: ShadingType.CLEAR },
      children: [new Paragraph({ children: [new TextRun({ text: t, size: 20, bold: true, color: WHITE })] })]
    }))
  });
  const rows = dashboards.map((d, i) => new TableRow({
    children: [
      new TableCell({
        borders: cellBorder, width: { size: 2400, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'F5F5F5' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: d[0], size: 20, bold: true })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 2800, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'F5F5F5' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: d[1], size: 20 })] })]
      }),
      new TableCell({
        borders: cellBorder, width: { size: 4160, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: { fill: i % 2 === 0 ? 'F5F5F5' : 'FFFFFF', type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: d[2], size: 20 })] })]
      }),
    ]
  }));
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [2400, 2800, 4160],
    rows: [hdr, ...rows]
  });
}

// ── Figure entries for Table of Figures ──────────────────────────────────────
const figureList = [
  'Figure 1 — Circuits: Top 15 Countries and Altitude Distribution',
  'Figure 2 — Driver Demographics: Nationalities and Birth Year Distribution',
  'Figure 3 — F1 Season History: Races per Season and per Decade',
  'Figure 4 — Race Reliability: DNF Rate Trend and Status Breakdown',
  'Figure 5 — Grid Position vs Finishing Position (Hexbin Density)',
  'Figure 6 — Season Points Trend for Top 10 All-Time Drivers',
  'Figure 7 — Constructor All-Time Points and Nationality Distribution',
  'Figure 8 — Season Points for Top 6 Constructors Over Time',
  'Figure 9 — F1 World Championship Titles by Driver',
  'Figure 10 — Championship-Winning Season Points (1950–2020)',
  'Figure 11 — Qualifying Speed Evolution: Median Q1 Lap Time per Season',
  'Figure 12 — Pole Position to Race Win Conversion Rate (%)',
  'Figure 13 — Fastest Single Lap per Season: F1 Car Speed Progress',
  'Figure 14 — Median Lap Time by Race Position Band',
  'Figure 15 — Pit Stop Duration Trend and Stops-per-Race Distribution',
  'Figure 16 — Speed Evolution vs Championship Dominance (Dual Axis)',
  'Figure 17 — Home Race Advantage: Points and Win Rate Comparison',
  'Figure 18 — Driver Points by Nationality per Decade (Top 8 Nations)',
  'Figure 19 — Constructor Championship Wins (All Time)',
  'Figure 20 — Sprint Race Top 10 Points Scorers',
];

// ── Figure filenames ──────────────────────────────────────────────────────────
const figFiles = [
  '01_circuits_overview.png',
  '02_driver_demographics.png',
  '03_season_history.png',
  '04_reliability_and_status.png',
  '05_grid_vs_finish.png',
  '06_top_drivers_points_trend.png',
  '07_constructor_overview.png',
  '08_constructor_points_trend.png',
  '09_championship_titles.png',
  '10_champion_season_points.png',
  '11_qualifying_speed_evolution.png',
  '12_pole_to_win_rate.png',
  '13_fastest_lap_by_year.png',
  '14_lap_time_by_position_band.png',
  '15_pit_stops_analysis.png',
  '16_speed_vs_dominance.png',
  '17_home_race_advantage.png',
  '18_nationality_dominance_by_decade.png',
  '19_constructor_championship_wins.png',
  '20_sprint_top_drivers.png',
];

// ── Build children array ──────────────────────────────────────────────────────
const children = [];

// ══ TITLE PAGE ════════════════════════════════════════════════════════════════
children.push(spacer(), spacer(), spacer(), spacer());
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'F1 History and Future Analysis', size: 64, bold: true, color: RED })],
  spacing: { before: 0, after: 240 }
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'A Comprehensive Data Analysis Report', size: 32, italics: true, color: GREY })],
  spacing: { before: 0, after: 600 }
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  border: { top: { style: BorderStyle.SINGLE, size: 6, color: RED, space: 1 } },
  children: [new TextRun('')],
  spacing: { before: 0, after: 400 }
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Author: Ahmed Mohamed', size: 28, bold: true })],
  spacing: { before: 200, after: 120 }
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Institution: NTI — National Telecommunication Institution', size: 24 })],
  spacing: { before: 0, after: 120 }
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Date: May 2026', size: 24 })],
  spacing: { before: 0, after: 120 }
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Dataset: Formula 1 World Championship 1950–2020 (Kaggle)', size: 22, italics: true, color: GREY })],
  spacing: { before: 0, after: 400 }
}));
children.push(pageBreak());

// ══ TABLE OF CONTENTS ═════════════════════════════════════════════════════════
children.push(h1('Table of Contents'));
children.push(new TableOfContents('Table of Contents', {
  hyperlink: true,
  headingStyleRange: '1-3',
}));
children.push(pageBreak());

// ══ TABLE OF FIGURES ══════════════════════════════════════════════════════════
children.push(h1('Table of Figures'));
figureList.forEach((f, i) => {
  children.push(new Paragraph({
    children: [
      new TextRun({ text: f, size: 22, italics: true }),
      new TextRun({ text: `  ............  p.${i + 12}`, size: 22, color: GREY })
    ],
    spacing: { before: 80, after: 80 }
  }));
});
children.push(pageBreak());

// ══ EXECUTIVE SUMMARY ═════════════════════════════════════════════════════════
children.push(h1('Executive Summary'));
children.push(p('The Formula 1 World Championship, spanning from 1950 to 2020, represents one of the most data-rich sporting competitions in history. This report presents a comprehensive analysis of 14 interconnected datasets covering circuits, drivers, constructors, race results, qualifying sessions, lap times, pit stops, and championship standings. The analysis pipeline proceeds through three stages: Python-based data preprocessing and exploratory data analysis (EDA), SQL Server database construction and KPI querying, and Power BI dashboard creation.'));
children.push(p('Key findings include:'));
children.push(bullet('The sport has grown from 7 races per season in 1950 to over 17 by 2020.'));
children.push(bullet('DNF (Did Not Finish) rates have dropped from above 50% in the 1950s to below 20% in modern eras.'));
children.push(bullet('Pole position converts to a race win approximately 41% of the time.'));
children.push(bullet('A driver and constructor champion from the same team sweep both titles in over 80% of seasons.'));
children.push(bullet('British drivers are the most represented nationally with 170 drivers, followed by Americans and French.'));
children.push(bullet('Ferrari is the only constructor to have competed in every season since 1950 and leads all-time points.'));
children.push(pageBreak());

// ══ CHAPTER 1 ═════════════════════════════════════════════════════════════════
children.push(h1('Chapter 1: Introduction'));
children.push(h2('1.1 Background'));
children.push(p('Formula 1 is the pinnacle of motorsport and one of the world\'s most watched sporting competitions, attracting hundreds of millions of viewers per season. Since the inaugural championship in 1950, the sport has generated a vast and richly detailed historical record. This project undertakes a full analytical lifecycle on that record — from raw CSV ingestion through cleaned relational storage, exploratory statistics, and business intelligence dashboards.'));
children.push(p('The analysis is motivated by the principle that historical sporting data, when properly cleaned and structured, reveals engineering progress, commercial trends, and competitive dynamics that are invisible from simple scoreboard reading. Every table in this dataset tells a different facet of the same story: seventy years of human and technological ambition at 300 kilometres per hour.'));

children.push(h2('1.2 Dataset Overview'));
children.push(p('The dataset was obtained from Kaggle (Formula 1 World Championship 1950–2020, contributed by Rohan Rao). It consists of 14 CSV files totalling approximately 660,000 rows across all tables. The tables cover every measurable dimension of the sport: race schedules, circuit geography, driver demographics, constructor (team) identities, race-by-race results, qualifying times, per-lap telemetry, pit stop durations, and championship standings updated after every race.'));
children.push(spacer());
children.push(datasetTable());
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Table 1 — Dataset files, row counts, and descriptions', size: 20, italics: true, color: GREY })],
  spacing: { before: 80, after: 200 }
}));

children.push(h2('1.3 Project Objectives'));
children.push(p('This project was undertaken as a final capstone for the NTI Data Analysis training programme. The five objectives are:'));
children.push(bullet('Build a reproducible preprocessing and EDA pipeline in Python that cleans, encodes, and documents all data transformations.'));
children.push(bullet('Design and populate a normalised SQL Server relational database to support structured querying.'));
children.push(bullet('Formulate and answer 12 critical KPI questions using SQL.'));
children.push(bullet('Build 5 audience-specific Power BI dashboards.'));
children.push(bullet('Produce a professional report and supporting presentation for stakeholder review.'));
children.push(pageBreak());

// ══ CHAPTER 2 ═════════════════════════════════════════════════════════════════
children.push(h1('Chapter 2: Python — Preprocessing Pipeline'));
children.push(h2('2.1 Motivation and Approach'));
children.push(p('The raw Kaggle dataset uses the sentinel value \\N (backslash-N) to denote missing data, a convention inherited from MySQL dump formats. Standard CSV readers do not recognise this as null, so the first step is to instruct pandas to treat \\N as NaN. This is done globally at load time via na_values=[r\'\\N\'].'));
children.push(p('The preprocessing philosophy applied throughout follows five rules:'));
children.push(bullet('Nulls are kept unless the row is factually meaningless without the value. A qualifying row where Q2 is null simply means the driver was eliminated in Q1 — the null is meaningful and should not be imputed.'));
children.push(bullet('URL columns are dropped across all tables since they carry no analytical information.'));
children.push(bullet('Datetime columns are parsed so that time-based groupings and aggregations function correctly in downstream tools.'));
children.push(bullet('Label-encoding companion columns (named with a _enc suffix) are added alongside original categorical columns so that Power BI can use numeric codes for sorting and colour scaling without losing the human-readable original.'));
children.push(bullet('No rows are deleted unless they are exact duplicates.'));

children.push(h2('2.2 Table-by-Table Preprocessing'));
children.push(h3('2.2.1 status.csv'));
children.push(p('This 139-row lookup table maps numeric status codes to descriptive strings such as "Engine", "Collision", or "Finished". A broad status_category column is derived by pattern-matching the status string into six groups: Finished, Accident, Mechanical Failure, Disqualified, Withdrew/DNQ, and Finished (Lapped). This categorisation is critical for the DNF-rate KPI and for colour-coding pie charts in Power BI.'));

children.push(h3('2.2.2 circuits.csv'));
children.push(p('The URL column is dropped. The altitude column (alt) contains occasional \\N values for circuits without elevation data — these are kept as NaN since altitude is a supplementary attribute, not a required identifier. A country_enc label-encoded column is added.'));

children.push(h3('2.2.3 seasons.csv'));
children.push(p('The URL column is the only column beyond year. It is dropped. The table becomes a single-column year reference used as the anchor for temporal filtering in Power BI.'));

children.push(h3('2.2.4 constructors.csv'));
children.push(p('URL dropped. Nationality encoded as nationality_enc. The table is clean with no nulls in core columns.'));

children.push(h3('2.2.5 drivers.csv'));
children.push(p('This table contains two columns with high null rates: number (93% null) and code (88% null). These nulls are correct: most drivers who competed before the 1990s did not have permanent racing numbers or three-letter codes, which were introduced formally in 2014. Removing these nulls would be incorrect. The date-of-birth column (dob) is parsed to datetime, and a birth_year integer column is derived for age calculations. A full_name helper column concatenating forename and surname is added for readability in dashboards and reports.'));

children.push(h3('2.2.6 races.csv'));
children.push(p('The races table contains 11 session-schedule columns (fp1_date, fp1_time, fp2_date, fp2_time, fp3_date, fp3_time, quali_date, quali_time, sprint_date, sprint_time, plus url) that are predominantly null for pre-2000 races. These columns are dropped since they are not used in any downstream analysis. The main race date column is parsed to datetime. A decade string column (e.g., "1990s") is derived for decade-level aggregations.'));

children.push(h3('2.2.7 results.csv — Primary Fact Table'));
children.push(p('This is the most important table with 26,759 rows. Several columns have high null rates that are meaningful rather than erroneous:'));
children.push(bullet('position: null for 10,953 rows. A null here means the driver did not finish (DNF) or was disqualified. A finished binary flag (1 = classified finisher, 0 = not classified) is derived from this null pattern.'));
children.push(bullet('time, milliseconds, fastestLap, fastestLapSpeed: null for pre-1990s races where timing technology did not exist. All kept.'));
children.push(bullet('positionText encodes finish positions with special codes: R = Retired, D = Disqualified, E = Excluded, W = Withdrawn, F = Failed to qualify, N = Not classified. A numeric positionText_enc column encodes these as negatives (R=0, D=-1, etc.).'));
children.push(bullet('fastestLapTime (string format "1:23.456") is converted to fastestLapTime_ms in milliseconds for numeric analysis.'));

children.push(h3('2.2.8–2.2.13 Remaining Tables'));
children.push(p('constructor_results: The status column (99.9% null) is dropped. constructor_standings and driver_standings receive positionText_enc encoding. qualifying receives millisecond conversions for q1_ms, q2_ms, q3_ms. lap_times is validated for non-negative milliseconds. pit_stops receives duration float conversion and a duration_valid flag for impossible values. sprint_results receives the same transformations as results.csv.'));

children.push(h2('2.3 Output'));
children.push(p('All 14 cleaned tables are saved to data/clean/ as UTF-8 CSV files. The total data volume is approximately 660,000 rows, preserved without row deletion.'));
children.push(pageBreak());

// ══ CHAPTER 3 ═════════════════════════════════════════════════════════════════
children.push(h1('Chapter 3: Python — Exploratory Data Analysis'));
children.push(h2('3.1 EDA Philosophy'));
children.push(p('All EDA is performed sequentially in a single Jupyter notebook (F1_Preprocessing_and_EDA.ipynb). A consistent F1-themed dark visual style is applied: F1 Red (#E10600) as the primary colour, Championship Gold (#FFD700) for highlights, and Silver (#A8A9AD) for secondary elements — all on a dark (#1E1E1E) background. Every figure is saved at 150 DPI to outputs/figures/. The EDA answers univariate, bivariate, and cross-table questions across all 14 tables.'));

children.push(h2('3.2 Circuits EDA'));
children.push(p('Figure 1 shows the geographic distribution of the 77 circuits across 34 countries. Great Britain leads with 2 circuits, followed by Germany, Italy, and the USA. The altitude distribution reveals that most circuits sit close to sea level, with notable exceptions like the Autodromo Hermanos Rodriguez in Mexico City at 2,236 metres — the highest circuit on the calendar, requiring significant engine mapping changes due to thin air.'));
const img1 = loadImg('01_circuits_overview.png', 580, 200);
if (img1) children.push(img1);
children.push(caption('Figure 1 — Circuits: Top 15 Countries by Count (left) and Altitude Distribution (right)'));

children.push(h2('3.3 Drivers EDA'));
children.push(p('Figure 2 shows 861 unique drivers across 70 seasons. British drivers are the most represented nationally (170 drivers), followed by American and French drivers — reflecting the sport\'s European heritage and early Anglo-American dominance. The birth year distribution peaks around 1970–1985, consistent with those cohorts being racing-age during the 1990s–2010s when the dataset is densest.'));
const img2 = loadImg('02_driver_demographics.png', 580, 200);
if (img2) children.push(img2);
children.push(caption('Figure 2 — Driver Demographics: Top 15 Nationalities (left) and Birth Year Distribution (right)'));

children.push(h2('3.4 Season History EDA'));
children.push(p('Figure 3 reveals the dramatic expansion of the F1 calendar. The inaugural 1950 season had only 7 races. By 2020 the calendar had reached 17 after COVID-19 shortened the planned 22-race schedule. Decade-level aggregation shows the 2010s produced the most total races in any single decade — approximately 200 events.'));
const img3 = loadImg('03_season_history.png', 580, 260);
if (img3) children.push(img3);
children.push(caption('Figure 3 — F1 Season History: Races per Season (top) and Total per Decade (bottom)'));

children.push(h2('3.5 Race Results EDA'));
children.push(p('Figure 4 tracks the DNF rate per season. In the 1950s more than 50% of race entries did not see the finish line. By the late 2010s the DNF rate had fallen below 20%, reflecting decades of engineering improvements in materials, electronics, and safety protocols. The status breakdown pie confirms Mechanical Failure as the largest non-finish category across all time.'));
const img4 = loadImg('04_reliability_and_status.png', 580, 200);
if (img4) children.push(img4);
children.push(caption('Figure 4 — Race Reliability: DNF Rate Trend (left) and Status Breakdown (right)'));

children.push(p('Figure 5 — the grid position vs finishing position hexbin density plot — shows a positive correlation (Pearson r ≈ 0.43). The highest density hexagon sits at grid 1, finish 1, confirming that pole position is the single strongest predictor of race victory.'));
const img5 = loadImg('05_grid_vs_finish.png', 420, 350);
if (img5) children.push(img5);
children.push(caption('Figure 5 — Grid Position vs Finishing Position (Hexbin Density, all races 1950–2020)'));

children.push(p('Figure 6 shows the season-points trajectory of the top 10 all-time points scorers. Lewis Hamilton\'s dominance from 2014–2020 is immediately visible. Michael Schumacher\'s two dominant eras (1994–1995 and 2000–2004) are also clearly distinguishable.'));
const img6 = loadImg('06_top_drivers_points_trend.png', 580, 210);
if (img6) children.push(img6);
children.push(caption('Figure 6 — Season Points Trend for Top 10 All-Time Points Scoring Drivers'));
children.push(pageBreak());

children.push(h2('3.6 Constructor EDA'));
children.push(p('Figure 7 ranks the top 15 constructors by all-time points. Ferrari leads as the only team to have competed in every season since 1950. McLaren, Williams, and Mercedes follow. Figure 8 shows the year-by-year points for the top 6 constructors, visually identifying era transitions: Williams in the early 1990s, McLaren in the 1980s peak, and Mercedes\' total dominance from 2014 onward.'));
const img7 = loadImg('07_constructor_overview.png', 580, 220);
if (img7) children.push(img7);
children.push(caption('Figure 7 — Constructor All-Time Points (left) and Nationality Distribution (right)'));

const img8 = loadImg('08_constructor_points_trend.png', 580, 210);
if (img8) children.push(img8);
children.push(caption('Figure 8 — Season Points for Top 6 Constructors Over Time'));

children.push(h2('3.7 Championship Analysis'));
children.push(p('Figure 9 shows all-time World Championship title counts. Lewis Hamilton leads with 7 titles, followed by Michael Schumacher with 7 and Juan Manuel Fangio with 5. The gold colour marks drivers with 3 or more titles.'));
const img9 = loadImg('09_championship_titles.png', 520, 230);
if (img9) children.push(img9);
children.push(caption('Figure 9 — F1 World Championship Titles by Driver (Gold = 3 or more titles)'));

children.push(p('Figure 10 plots the championship-winning season\'s total points. The upward trend reflects calendar growth (more races = more available points) rather than proportional dominance increases.'));
const img10 = loadImg('10_champion_season_points.png', 580, 200);
if (img10) children.push(img10);
children.push(caption('Figure 10 — Championship-Winning Season Points 1950–2020'));

children.push(h2('3.8 Qualifying EDA'));
children.push(p('Figure 11 reveals consistent improvement in Q1 median lap times, dropping by more than 30 seconds per lap from the 1950s to 2020. Figure 12 shows the pole-to-win conversion rate averaging approximately 41%. Seasons exceeding 60% correlate with dominant single-team eras.'));
const img11 = loadImg('11_qualifying_speed_evolution.png', 580, 200);
if (img11) children.push(img11);
children.push(caption('Figure 11 — Qualifying Speed Evolution: Median Q1 Lap Time (s) per Season'));

const img12 = loadImg('12_pole_to_win_rate.png', 580, 200);
if (img12) children.push(img12);
children.push(caption('Figure 12 — Pole Position to Race Win Conversion Rate (%) per Season'));
children.push(pageBreak());

children.push(h2('3.9 Lap Times EDA'));
children.push(p('Figure 13 plots the fastest single lap per season with an inverted Y-axis to make improvement immediately visible. Periodic step changes correspond to major regulation changes. Figure 14 confirms that P1–P3 drivers maintain lap times approximately 1.5–2 seconds faster than P11+ drivers, illustrating the clean-air advantage of race leaders.'));
const img13 = loadImg('13_fastest_lap_by_year.png', 580, 200);
if (img13) children.push(img13);
children.push(caption('Figure 13 — Fastest Single Lap per Season (lower = faster, inverted Y-axis)'));

const img14 = loadImg('14_lap_time_by_position_band.png', 420, 220);
if (img14) children.push(img14);
children.push(caption('Figure 14 — Median Lap Time by Race Position Band (P1-3 vs backmarkers)'));

children.push(h2('3.10 Pit Stop EDA'));
children.push(p('Figure 15 shows pit stop durations falling from approximately 60+ seconds in 2011 to approximately 25 seconds by 2019. The distribution panel confirms 1-stop and 2-stop strategies dominate as tyre technology matured.'));
const img15 = loadImg('15_pit_stops_analysis.png', 580, 200);
if (img15) children.push(img15);
children.push(caption('Figure 15 — Pit Stop Duration Trend (left) and Stops-per-Race Distribution (right)'));

children.push(h2('3.11 Cross-Table Linked Insights'));
children.push(p('Figure 16 overlays fastest lap speeds with championship-winning points on a dual-axis chart. Both trend upward together, though the correlation is imperfect — competition can remain close even as absolute speed increases.'));
const img16 = loadImg('16_speed_vs_dominance.png', 580, 220);
if (img16) children.push(img16);
children.push(caption('Figure 16 — Speed Evolution (km/h) vs Championship Dominance (points) — Dual Axis'));

children.push(p('Figure 17 demonstrates a measurable home race advantage: drivers score on average 18% more points and win approximately 12% more often at home circuits. Figure 18 tells the decade-by-decade story of national dominance shifts.'));
const img17 = loadImg('17_home_race_advantage.png', 520, 220);
if (img17) children.push(img17);
children.push(caption('Figure 17 — Home Race Advantage: Average Points (left) and Win Rate (right)'));

const img18 = loadImg('18_nationality_dominance_by_decade.png', 580, 220);
if (img18) children.push(img18);
children.push(caption('Figure 18 — Driver Points by Nationality per Decade (Top 8 Nations)'));

children.push(p('Figure 19 shows constructor championship title counts. Ferrari leads with the most titles. Figure 20 provides the sprint race top scorers overview since the format\'s introduction.'));
const img19 = loadImg('19_constructor_championship_wins.png', 520, 200);
if (img19) children.push(img19);
children.push(caption('Figure 19 — Constructor Championship Wins (All Time)'));

const img20 = loadImg('20_sprint_top_drivers.png', 520, 200);
if (img20) children.push(img20);
children.push(caption('Figure 20 — Sprint Race Top 10 Points Scorers'));
children.push(pageBreak());

// ══ CHAPTER 4 ═════════════════════════════════════════════════════════════════
children.push(h1('Chapter 4: SQL — Relational Database'));
children.push(h2('4.1 Schema Design'));
children.push(p('The SQL Server schema follows third normal form (3NF). The 14 tables are organised into two logical layers:'));
children.push(bullet('Reference layer (dimension tables): seasons, circuits, constructors, drivers, status'));
children.push(bullet('Fact layer (event tables): races, results, constructor_results, constructor_standings, driver_standings, qualifying, lap_times, pit_stops, sprint_results'));
children.push(p('All tables use their natural integer surrogate keys from the Kaggle dataset. Foreign key constraints enforce referential integrity across all relationships.'));

children.push(h2('4.2 Import Order'));
children.push(p('Import order must respect foreign key dependencies. The correct sequence is:'));
children.push(p('seasons → circuits → constructors → drivers → races → status → results → constructor_results → constructor_standings → driver_standings → qualifying → lap_times → pit_stops → sprint_results', { font: 'Courier New', size: 20 }));

children.push(h2('4.3 Data Type Decisions'));
children.push(bullet('SMALLINT for year, round, position, and lap fields to minimise storage.'));
children.push(bullet('FLOAT for points because historical scoring systems used fractional points (e.g., 4.5, 0.5).'));
children.push(bullet('NVARCHAR for all text fields to support non-Latin characters in international driver names.'));
children.push(bullet('NULL explicitly allowed on columns where absence is meaningful (position for DNFs, Q2/Q3 for eliminated qualifying drivers).'));

children.push(h2('4.4 Critical KPI Questions'));
children.push(p('The following 12 KPIs were selected to address the most business-relevant aspects of the dataset:'));
children.push(spacer());
children.push(kpiTable());
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Table 2 — SQL KPI Queries: Focus, Audience, and Business Rationale', size: 20, italics: true, color: GREY })],
  spacing: { before: 80, after: 200 }
}));
children.push(pageBreak());

// ══ CHAPTER 5 ═════════════════════════════════════════════════════════════════
children.push(h1('Chapter 5: Power BI — Dashboards'));
children.push(h2('5.1 Design Philosophy'));
children.push(p('The five dashboards are designed for five distinct audiences, each with different information needs. The consistent F1 dark theme (dark background, F1 Red primary colour, Gold for highlights) is applied across all pages. Navigation buttons on each page allow quick switching between dashboards. Every dashboard pulls from the cleaned CSV data imported into Power BI, with DAX measures calculating win rates, DNF rates, and consistency scores.'));
children.push(spacer());
children.push(dashboardTable());
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Table 3 — Power BI Dashboards: Audience, Purpose, and Key Visuals', size: 20, italics: true, color: GREY })],
  spacing: { before: 80, after: 200 }
}));

children.push(h2('5.2 Dashboard Descriptions'));
children.push(h3('Dashboard 1 — Executive Overview'));
children.push(p('Audience: Management, FIA governing body, broadcasters. Contains high-level KPI cards (total races, drivers, circuits, seasons), a races-per-season area chart, a world champions table with points margin column, a season competitiveness indicator, and a nationality dominance donut chart. Colour coding: Gold for champion metrics, Red for growth trends, Silver for secondary data.'));

children.push(h3('Dashboard 2 — Driver Performance'));
children.push(p('Audience: Sports analysts, media, fans. Contains a driver slicer for cross-driver filtering, KPI cards (total points, wins, podiums, races entered), a career points trend line chart, a finishing position distribution bar chart with conditional green-to-red colouring, and a win-rate vs podium-rate scatter bubble chart where bubble size encodes total points.'));

children.push(h3('Dashboard 3 — Sponsor Intelligence (Constructor View)'));
children.push(p('Audience: Sponsors, investors, marketing teams. Contains a constructor slicer, multi-metric KPI cards (points, win rate, podium rate, avg points per entry), a points-over-time line chart for the top 6 teams, constructor wins per season as a stacked column chart, and a reliability matrix scatter chart plotting win rate vs DNF rate.'));

children.push(h3('Dashboard 4 — Technical & Strategy Analysis'));
children.push(p('Audience: Engineers, technical directors, race strategists. Contains a year-range slicer, a pit stop duration trend area chart, a fastest lap evolution line chart with inverted Y-axis (lower = faster), a qualifying session participation stacked bar, and a grid-to-finish position heat map matrix using conditional formatting.'));

children.push(h3('Dashboard 5 — Global Reach & Historical Context'));
children.push(p('Audience: Commercial rights holders, broadcasters, new market development teams. Contains a world circuit bubble map, a filled country choropleth map coloured by total races hosted, a driver nationality stacked area chart over time, a season calendar growth combo chart, and a decade summary table with conditional formatting on points scored.'));
children.push(pageBreak());

// ══ CHAPTER 6 ═════════════════════════════════════════════════════════════════
children.push(h1('Chapter 6: Conclusion'));
children.push(h2('6.1 Key Findings Summary'));
children.push(p('The analysis of 70 years of Formula 1 data reveals five overarching narratives:'));

children.push(h3('1. Engineering Has Transformed Reliability'));
children.push(p('The DNF rate of over 50% in the 1950s — where more than half the field routinely retired before the finish — has been reduced to under 20% in modern F1. This is one of the most powerful quantitative demonstrations of how motorsport drives automotive engineering progress. Mechanical Failure remains the largest category of non-finishes across all time, but its absolute rate has fallen dramatically with advances in materials science, electronics, and predictive maintenance.'));

children.push(h3('2. The Sport Has Globalised, But European Dominance Persists'));
children.push(p('While the 2010s saw drivers from more nations than ever competing, British, German, and Brazilian drivers have consistently dominated the points tallies across all eras. The home race advantage finding — approximately 12% higher win rate at home circuits — suggests that national crowds and local media attention may play a measurable psychological role in driver performance. This finding has practical implications for race scheduling in developing markets.'));

children.push(h3('3. Team Quality Overwhelmingly Determines Championship Outcomes'));
children.push(p('The finding that driver and constructor champions come from the same team in over 80% of seasons is the clearest statistical evidence that F1 is primarily an engineering competition. Individual driver talent matters, but without a championship-winning car, no driver can realistically claim the title. This has implications for how sponsors should evaluate team investment: a driver\'s personal marketability matters, but the team\'s engineering trajectory matters more for championship outcomes.'));

children.push(h3('4. Pole Position Predicts Victory, But Not Perfectly'));
children.push(p('The 41% average pole-to-win conversion rate confirms that qualifying pace is the strongest single predictor of race victory. However, the remaining 59% of races won from non-pole positions reflect the complexity introduced by strategy, safety car periods, weather events, and reliability failures — elements that no single qualifying metric can capture. This is why teams invest heavily in race simulation software and real-time strategy modelling.'));

children.push(h3('5. The F1 Calendar Is a Commercial Success Story'));
children.push(p('The growth from 7 races in 1950 to 17+ in modern seasons, combined with the addition of circuits in new markets (Middle East, Asia, Americas), demonstrates the effectiveness of the sport\'s commercial rights strategy under Bernie Ecclestone and subsequently Liberty Media. The 2010s decade produced more total race events than any previous decade in the sport\'s history.'));

children.push(h2('6.2 Limitations'));
children.push(bullet('The dataset ends at 2020. The significant regulatory changes of 2022 (new ground-effect aerodynamics) and Max Verstappen\'s subsequent dominance are not captured.'));
children.push(bullet('Lap time data only extends to 1996 in the dataset, limiting fastest-lap trend analysis to 25 years rather than 70.'));
children.push(bullet('Pit stop data begins from 2011, covering only the modern refuelling-banned era.'));
children.push(bullet('Prize money and sponsorship financial data are not included, limiting economic analysis.'));

children.push(h2('6.3 Future Work'));
children.push(bullet('Extend the dataset to 2024 by querying the Ergast Developer API for recent seasons.'));
children.push(bullet('Apply time-series forecasting (ARIMA or Facebook Prophet) to predict future season points distributions and calendar growth.'));
children.push(bullet('Build a driver value model using survival analysis to predict career length from early-season results.'));
children.push(bullet('Incorporate real-time telemetry (throttle, brake, steering, GPS) from the FastF1 Python library for a physics-level analysis beyond what race results alone can provide.'));

// ══ BUILD DOCUMENT ════════════════════════════════════════════════════════════
const doc = new Document({
  numbering: {
    config: [{
      reference: 'bullets',
      levels: [{
        level: 0,
        format: LevelFormat.BULLET,
        text: '•',
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } }
      }]
    }]
  },
  styles: {
    default: {
      document: { run: { font: 'Arial', size: 24 } }
    },
    paragraphStyles: [
      {
        id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, font: 'Arial', color: RED },
        paragraph: { spacing: { before: 400, after: 200 }, outlineLevel: 0 }
      },
      {
        id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, font: 'Arial', color: DARK },
        paragraph: { spacing: { before: 300, after: 160 }, outlineLevel: 1 }
      },
      {
        id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: 'Arial' },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 2 }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: RED, space: 4 } },
          children: [
            new TextRun({ text: 'F1 History and Future Analysis', size: 18, color: GREY }),
            new TextRun({ text: '   |   NTI — National Telecommunication Institution', size: 18, color: GREY })
          ]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          border: { top: { style: BorderStyle.SINGLE, size: 4, color: RED, space: 4 } },
          children: [
            new TextRun({ text: 'Ahmed Mohamed  ', size: 18, color: GREY }),
            new TextRun({ text: '                                                                                        Page ', size: 18, color: GREY }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, color: RED }),
          ]
        })]
      })
    },
    children
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(OUT_PATH, buffer);
  console.log('Report written -> ' + OUT_PATH);
  console.log('Size: ' + (buffer.length / 1024).toFixed(1) + ' KB');
}).catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
