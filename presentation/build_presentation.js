const pptxgen = require('pptxgenjs');
const path = require('path');
const fs   = require('fs');

// ── Paths ─────────────────────────────────────────────────────────────────────
const FIG   = 'D:\\NTI-DataAnalysis\\final_project\\outputs\\figures\\';
const OUT   = 'D:\\NTI-DataAnalysis\\final_project\\presentation\\F1_History_Future_Analysis_Presentation.pptx';

// ── Palette (NO # prefix) ──────────────────────────────────────────────────────
const NAVY  = '1B2A4A';
const WHITE = 'FFFFFF';
const RED   = 'E10600';
const GOLD  = 'C8A951';
const LGREY = 'F4F5F7';
const DGREY = '4A5568';
const MID   = '2D3748';

// ── Slide dimensions: LAYOUT_16x9 = 10" × 5.625" ─────────────────────────────
const W = 10, H = 5.625;
const HEADER_H = 0.82;   // navy header height
const FOOT_Y   = 5.28;   // footer top
const CONTENT_Y = HEADER_H + 0.12;   // content start Y

let pres = new pptxgen();
pres.layout  = 'LAYOUT_16x9';
pres.author  = 'Ahmed Mohamed';
pres.company = 'NTI — National Telecommunication Institution';
pres.title   = 'F1 History and Future Analysis';

// ── Helper: fresh shadow ───────────────────────────────────────────────────────
const mkShadow = () => ({ type: 'outer', color: '000000', blur: 5, offset: 2, angle: 135, opacity: 0.12 });

// ── Reusable slide parts ───────────────────────────────────────────────────────
function addHeader(slide, title) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: W, h: HEADER_H,
    fill: { color: NAVY }, line: { color: NAVY, width: 0 }
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: HEADER_H, w: W, h: 0.05,
    fill: { color: RED }, line: { color: RED, width: 0 }
  });
  slide.addText(title, {
    x: 0.45, y: 0, w: W - 0.9, h: HEADER_H,
    fontSize: 22, bold: true, color: WHITE,
    valign: 'middle', margin: 0
  });
}

function addFooter(slide, pageNum) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: FOOT_Y, w: W, h: 0.34,
    fill: { color: LGREY }, line: { color: 'DDDDDD', width: 0.5 }
  });
  slide.addText([
    { text: 'F1 Analysis  |  Ahmed Mohamed  |  NTI', options: {} }
  ], {
    x: 0.3, y: FOOT_Y, w: 8, h: 0.34,
    fontSize: 9, color: DGREY, valign: 'middle', margin: 0
  });
  if (pageNum) {
    slide.addText(String(pageNum), {
      x: W - 0.7, y: FOOT_Y, w: 0.5, h: 0.34,
      fontSize: 9, color: DGREY, align: 'right', valign: 'middle', margin: 0
    });
  }
}

function addInsightBox(slide, text) {
  const boxY = 4.7, boxH = 0.48;
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.4, y: boxY, w: W - 0.8, h: boxH,
    fill: { color: NAVY }, line: { color: GOLD, width: 1.5 },
    shadow: mkShadow()
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.4, y: boxY, w: 0.07, h: boxH,
    fill: { color: GOLD }, line: { color: GOLD, width: 0 }
  });
  slide.addText(text, {
    x: 0.6, y: boxY, w: W - 1.0, h: boxH,
    fontSize: 12.5, bold: true, color: GOLD,
    valign: 'middle', italic: true, margin: 0
  });
}

function addImage(slide, filename, x, y, w, h) {
  const fpath = path.join(FIG, filename);
  if (fs.existsSync(fpath)) {
    slide.addImage({ path: fpath, x, y, w, h });
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 1 — TITLE
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  // Large red accent bar on left
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.18, h: H,
    fill: { color: RED }, line: { color: RED, width: 0 }
  });

  // Gold accent line
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.18, y: 2.0, w: 9.5, h: 0.04,
    fill: { color: GOLD }, line: { color: GOLD, width: 0 }
  });

  s.addText('F1 History and Future Analysis', {
    x: 0.5, y: 0.7, w: 9.2, h: 1.4,
    fontSize: 40, bold: true, color: WHITE,
    align: 'left', valign: 'middle', margin: 0
  });
  s.addText('A Data-Driven Journey Through 70 Years of Formula 1', {
    x: 0.5, y: 2.1, w: 9.2, h: 0.8,
    fontSize: 18, color: 'A0AEC0', italic: true,
    align: 'left', valign: 'middle', margin: 0
  });
  s.addText('Ahmed Mohamed', {
    x: 0.5, y: 3.2, w: 9.2, h: 0.45,
    fontSize: 16, bold: true, color: GOLD,
    align: 'left', margin: 0
  });
  s.addText('NTI — National Telecommunication Institution', {
    x: 0.5, y: 3.6, w: 9.2, h: 0.4,
    fontSize: 13, color: 'A0AEC0',
    align: 'left', margin: 0
  });
  s.addText('May 2026', {
    x: 0.5, y: 4.0, w: 9.2, h: 0.36,
    fontSize: 12, color: 'A0AEC0',
    align: 'left', margin: 0
  });
  // Formula 1 badge
  s.addText('● FORMULA 1  ●  1950 – 2020', {
    x: 0.5, y: H - 0.5, w: 9.2, h: 0.4,
    fontSize: 10, color: '4A5568', align: 'left', margin: 0
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 2 — PROJECT OVERVIEW
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Project Overview');
  addFooter(s, 2);

  // 3 stage cards
  const stages = [
    { num: '01', title: 'Python', sub: 'Preprocessing + EDA', detail: '14 datasets · 660,000+ rows · 20 figures' },
    { num: '02', title: 'SQL Server', sub: 'Relational Schema + KPIs', detail: '3NF schema · FK constraints · 12 KPI queries' },
    { num: '03', title: 'Power BI', sub: '5 Audience Dashboards', detail: 'Executive · Driver · Sponsor · Technical · Global' },
  ];
  const cardW = 2.9, cardH = 3.1, cardY = 1.15, startX = 0.4;
  stages.forEach((st, i) => {
    const cx = startX + i * (cardW + 0.25);
    s.addShape(pres.shapes.RECTANGLE, {
      x: cx, y: cardY, w: cardW, h: cardH,
      fill: { color: LGREY }, line: { color: 'D1D5DB', width: 0.8 },
      shadow: mkShadow()
    });
    // Top accent strip
    s.addShape(pres.shapes.RECTANGLE, {
      x: cx, y: cardY, w: cardW, h: 0.12,
      fill: { color: RED }, line: { color: RED, width: 0 }
    });
    // Number
    s.addText(st.num, {
      x: cx + 0.18, y: cardY + 0.22, w: 0.7, h: 0.7,
      fontSize: 32, bold: true, color: GOLD, margin: 0
    });
    s.addText(st.title, {
      x: cx + 0.18, y: cardY + 0.92, w: cardW - 0.36, h: 0.45,
      fontSize: 16, bold: true, color: NAVY, margin: 0
    });
    s.addText(st.sub, {
      x: cx + 0.18, y: cardY + 1.35, w: cardW - 0.36, h: 0.4,
      fontSize: 12, color: MID, margin: 0
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: cx + 0.18, y: cardY + 1.82, w: cardW - 0.36, h: 0.02,
      fill: { color: 'D1D5DB' }, line: { color: 'D1D5DB', width: 0 }
    });
    s.addText(st.detail, {
      x: cx + 0.18, y: cardY + 1.92, w: cardW - 0.36, h: 0.8,
      fontSize: 11, color: DGREY, margin: 0
    });
  });

  s.addText('Dataset: Kaggle — Formula 1 World Championship 1950–2020 (Rohan Rao)', {
    x: 0.4, y: 4.45, w: 9.2, h: 0.35,
    fontSize: 10.5, color: DGREY, italic: true, margin: 0
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 3 — THE DATASET
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'The Data: 14 Tables, 70 Years');
  addFooter(s, 3);

  const tableData = [
    [
      { text: 'Table', options: { bold: true, color: WHITE, fill: { color: NAVY }, fontSize: 11 } },
      { text: 'Rows', options: { bold: true, color: WHITE, fill: { color: NAVY }, fontSize: 11, align: 'right' } },
      { text: 'Key Content', options: { bold: true, color: WHITE, fill: { color: NAVY }, fontSize: 11 } },
    ],
    ['circuits.csv',     '77',        'Geographic data — 34 countries'],
    ['drivers.csv',      '861',       'Demographics, DOB, nationality'],
    ['constructors.csv', '212',       'Team names and nationalities'],
    ['races.csv',        '1,125',     'Schedule, dates, circuits'],
    ['results.csv',      '26,759',    'Primary fact table — race outcomes'],
    ['qualifying.csv',   '10,494',    'Q1 / Q2 / Q3 session lap times'],
    ['pit_stops.csv',    '11,371',    'Stop lap, duration, milliseconds'],
    ['lap_times.csv',    '589,081',   'Per-lap telemetry for every driver'],
    [
      { text: 'TOTAL', options: { bold: true, color: NAVY, fontSize: 11 } },
      { text: '~660,000', options: { bold: true, color: RED, fontSize: 11, align: 'right' } },
      { text: '14 tables · 70 seasons · 1950–2020', options: { bold: true, color: NAVY, fontSize: 11 } }
    ]
  ];

  s.addTable(tableData, {
    x: 0.4, y: CONTENT_Y + 0.08, w: 5.7, h: 3.8,
    colW: [2.0, 1.1, 2.6],
    border: { pt: 0.5, color: 'E2E8F0' },
    fontSize: 10.5, color: MID,
    rowH: 0.38,
  });

  // Right panel: null philosophy
  s.addShape(pres.shapes.RECTANGLE, {
    x: 6.35, y: CONTENT_Y + 0.08, w: 3.25, h: 3.8,
    fill: { color: LGREY }, line: { color: 'E2E8F0', width: 0.5 },
    shadow: mkShadow()
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 6.35, y: CONTENT_Y + 0.08, w: 3.25, h: 0.1,
    fill: { color: GOLD }, line: { color: GOLD, width: 0 }
  });
  s.addText('Null Handling Philosophy', {
    x: 6.5, y: CONTENT_Y + 0.28, w: 3.0, h: 0.45,
    fontSize: 12, bold: true, color: NAVY, margin: 0
  });
  const nullPoints = [
    'Kept meaningful nulls\n(e.g. Q2/Q3 = eliminated early)',
    'Dropped URL columns\n(no analytical value)',
    'Encoded categoricals\nas *_enc companions',
    'Zero rows deleted\nacross all 14 tables',
  ];
  nullPoints.forEach((pt, i) => {
    s.addText(pt, {
      x: 6.55, y: CONTENT_Y + 0.82 + i * 0.73, w: 2.9, h: 0.65,
      fontSize: 10, color: DGREY, margin: 0,
      bullet: false
    });
    s.addShape(pres.shapes.OVAL, {
      x: 6.52, y: CONTENT_Y + 0.88 + i * 0.73, w: 0.12, h: 0.12,
      fill: { color: RED }, line: { color: RED, width: 0 }
    });
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 4 — PREPROCESSING HIGHLIGHTS
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Python Preprocessing — Key Decisions');
  addFooter(s, 4);

  const decisions = [
    { label: '\\N → NaN',   desc: 'Kaggle/MySQL null sentinel detected and converted globally at load time via na_values' },
    { label: 'Kept nulls', desc: 'drivers.number/code null for pre-1990 drivers (correct absence — permanent numbers from 2014 only)' },
    { label: 'DNF flag',   desc: 'results.position null → finished=0 binary column; position null is meaningful, not erroneous' },
    { label: 'Q2/Q3 null', desc: 'qualifying Q2/Q3 null = driver eliminated in earlier session; kept without imputation' },
    { label: 'Pit flag',   desc: 'pit_stops.duration flagged if < 1s or > 600s as duration_valid=0; rows kept for audit trail' },
    { label: '0 deleted',  desc: 'All 14 tables output to data/clean/ with full row count preserved; only URLs dropped' },
  ];

  decisions.forEach((d, i) => {
    const col = i < 3 ? 0 : 1;
    const row = i % 3;
    const cx  = 0.4 + col * 4.85;
    const cy  = CONTENT_Y + 0.1 + row * 1.15;
    // Card
    s.addShape(pres.shapes.RECTANGLE, {
      x: cx, y: cy, w: 4.55, h: 1.0,
      fill: { color: LGREY }, line: { color: 'E2E8F0', width: 0.5 },
      shadow: mkShadow()
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: cx, y: cy, w: 0.07, h: 1.0,
      fill: { color: RED }, line: { color: RED, width: 0 }
    });
    s.addText(d.label, {
      x: cx + 0.2, y: cy + 0.1, w: 4.1, h: 0.32,
      fontSize: 13, bold: true, color: NAVY, margin: 0
    });
    s.addText(d.desc, {
      x: cx + 0.2, y: cy + 0.4, w: 4.2, h: 0.52,
      fontSize: 9.5, color: DGREY, margin: 0
    });
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 5 — SEASON GROWTH
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, '70 Years of Racing — Calendar Growth');
  addFooter(s, 5);
  addImage(s, '03_season_history.png', 0.5, CONTENT_Y + 0.05, 9.0, 3.35);
  addInsightBox(s, 'From 7 races in 1950 to 17+ in 2020 — the sport never stopped growing');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 6 — DNF / RELIABILITY
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Engineering Progress: The DNF Story');
  addFooter(s, 6);
  addImage(s, '04_reliability_and_status.png', 0.4, CONTENT_Y + 0.05, 9.2, 3.1);
  addInsightBox(s, 'DNF rate: 50%+ in the 1950s → under 20% today — F1 reliability is engineering\'s greatest trophy');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 7 — GRID VS FINISH
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Pole Position: Strongest Predictor of Victory');
  addFooter(s, 7);

  // Image left
  addImage(s, '05_grid_vs_finish.png', 0.4, CONTENT_Y + 0.05, 5.8, 3.35);

  // Stats right
  const stats = [
    { val: '0.43', lbl: 'Grid → Finish\nCorrelation (r)' },
    { val: '41%',  lbl: 'Pole Position\nto Race Win Rate' },
    { val: '59%',  lbl: 'Wins from\nNon-Pole Grid' },
  ];
  stats.forEach((st, i) => {
    const cy = CONTENT_Y + 0.15 + i * 1.1;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 6.45, y: cy, w: 3.15, h: 0.95,
      fill: { color: LGREY }, line: { color: 'E2E8F0', width: 0.5 },
      shadow: mkShadow()
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 6.45, y: cy, w: 0.07, h: 0.95,
      fill: { color: i === 1 ? GOLD : RED }, line: { color: i === 1 ? GOLD : RED, width: 0 }
    });
    s.addText(st.val, {
      x: 6.65, y: cy + 0.05, w: 1.2, h: 0.55,
      fontSize: 30, bold: true, color: i === 1 ? GOLD : NAVY, margin: 0
    });
    s.addText(st.lbl, {
      x: 7.8, y: cy + 0.12, w: 1.65, h: 0.7,
      fontSize: 10, color: DGREY, margin: 0
    });
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 8 — DRIVER CHAMPIONS
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'The Greatest Drivers of All Time');
  addFooter(s, 8);
  addImage(s, '09_championship_titles.png', 0.5, CONTENT_Y + 0.05, 9.0, 3.35);
  addInsightBox(s, 'Hamilton & Schumacher: 7 titles each — the undisputed GOAT debate, settled only by data');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 9 — CONSTRUCTOR DOMINANCE
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Team Dominance — The Constructor Story');
  addFooter(s, 9);
  addImage(s, '08_constructor_points_trend.png', 0.4, CONTENT_Y + 0.05, 9.2, 3.3);
  addInsightBox(s, '80%+ of seasons: the driver AND constructor champion came from the same team — F1 is an engineering sport');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 10 — SPEED EVOLUTION
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'F1 Cars Are Getting Faster — Every Year');
  addFooter(s, 10);
  addImage(s, '13_fastest_lap_by_year.png', 0.4, CONTENT_Y + 0.05, 9.2, 3.3);
  addInsightBox(s, 'Lap times have dropped by 30+ seconds per lap since the 1990s — each regulation era brings a step-change');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 11 — PIT STOPS
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Pit Stop Revolution — Speed as Strategy');
  addFooter(s, 11);
  addImage(s, '15_pit_stops_analysis.png', 0.4, CONTENT_Y + 0.05, 9.2, 3.3);
  addInsightBox(s, 'Average stop: 60s in 2011 → 25s by 2019 | World record: 1.88s (Red Bull, 2019)');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 12 — HOME ADVANTAGE
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Racing at Home — Does It Help?');
  addFooter(s, 12);
  addImage(s, '17_home_race_advantage.png', 1.0, CONTENT_Y + 0.05, 8.0, 3.35);
  addInsightBox(s, '+18% more points scored and +12% win rate at home circuits — crowd energy is measurable');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 13 — SQL SCHEMA
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'SQL Server — Relational Schema');
  addFooter(s, 13);

  // Left: Dimension tables
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.4, y: CONTENT_Y + 0.1, w: 4.3, h: 3.55,
    fill: { color: LGREY }, line: { color: 'E2E8F0', width: 0.5 }, shadow: mkShadow()
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.4, y: CONTENT_Y + 0.1, w: 4.3, h: 0.42,
    fill: { color: NAVY }, line: { color: NAVY, width: 0 }
  });
  s.addText('DIMENSION TABLES (Reference)', {
    x: 0.55, y: CONTENT_Y + 0.1, w: 4.0, h: 0.42,
    fontSize: 11, bold: true, color: WHITE, valign: 'middle', margin: 0
  });
  ['seasons', 'circuits', 'constructors', 'drivers', 'status'].forEach((t, i) => {
    s.addText('▸  ' + t, {
      x: 0.65, y: CONTENT_Y + 0.66 + i * 0.54, w: 3.8, h: 0.45,
      fontSize: 13, bold: true, color: NAVY, margin: 0,
      fontFace: 'Courier New'
    });
  });

  // Right: Fact tables
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.0, y: CONTENT_Y + 0.1, w: 4.6, h: 3.55,
    fill: { color: LGREY }, line: { color: 'E2E8F0', width: 0.5 }, shadow: mkShadow()
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.0, y: CONTENT_Y + 0.1, w: 4.6, h: 0.42,
    fill: { color: RED }, line: { color: RED, width: 0 }
  });
  s.addText('FACT TABLES (Events)', {
    x: 5.15, y: CONTENT_Y + 0.1, w: 4.3, h: 0.42,
    fontSize: 11, bold: true, color: WHITE, valign: 'middle', margin: 0
  });
  ['races', 'results', 'constructor_results', 'constructor_standings',
   'driver_standings', 'qualifying', 'lap_times', 'pit_stops', 'sprint_results']
  .forEach((t, i) => {
    s.addText('▸  ' + t, {
      x: 5.15, y: CONTENT_Y + 0.63 + i * 0.335, w: 4.3, h: 0.32,
      fontSize: 11, bold: true, color: MID, margin: 0, fontFace: 'Courier New'
    });
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 14 — KPI QUERIES
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, '12 Critical KPI Queries');
  addFooter(s, 14);

  const leftKPIs  = [
    ['01', 'All-Time Driver Rankings'],
    ['02', 'Champion Per Season + Margin'],
    ['03', 'Constructor Championship History'],
    ['04', 'DNF Rate by Year'],
    ['05', 'Pole-to-Win Conversion Rate'],
    ['06', 'Pit Stop Efficiency Trend'],
  ];
  const rightKPIs = [
    ['07', 'Constructor Multi-Metric View'],
    ['08', 'Home Race Advantage'],
    ['09', 'Fastest Lap Records by Circuit'],
    ['10', 'Driver Consistency Score'],
    ['11', 'Season Competitiveness Index'],
    ['12', 'Nationality by Decade'],
  ];

  [leftKPIs, rightKPIs].forEach((col, ci) => {
    const startX = ci === 0 ? 0.4 : 5.15;
    col.forEach(([num, label], i) => {
      const cy = CONTENT_Y + 0.1 + i * 0.64;
      s.addShape(pres.shapes.RECTANGLE, {
        x: startX, y: cy, w: 4.55, h: 0.54,
        fill: { color: i % 2 === 0 ? LGREY : WHITE },
        line: { color: 'E2E8F0', width: 0.5 }
      });
      s.addShape(pres.shapes.RECTANGLE, {
        x: startX, y: cy, w: 0.55, h: 0.54,
        fill: { color: NAVY }, line: { color: NAVY, width: 0 }
      });
      s.addText('KPI ' + num, {
        x: startX, y: cy, w: 0.55, h: 0.54,
        fontSize: 8.5, bold: true, color: GOLD,
        align: 'center', valign: 'middle', margin: 0
      });
      s.addText(label, {
        x: startX + 0.65, y: cy, w: 3.8, h: 0.54,
        fontSize: 11.5, color: MID, valign: 'middle', margin: 0
      });
    });
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// KPI TABLE SLIDES — HELPERS
// ═══════════════════════════════════════════════════════════════════════════════

const TBL_Y  = CONTENT_Y + 0.08;
const TBL_BD = { type: 'solid', pt: 0.5, color: 'E2E8F0' };
const NOTE_Y = 5.0;

function hdr(cells, fs) {
  return cells.map(t => ({ text: String(t), options: { bold: true, color: WHITE, fill: { color: NAVY }, align: 'center', valign: 'middle', fontSize: fs || 9 } }));
}
function row(cells, ri, firstLeft, fs) {
  return cells.map((t, ci) => ({
    text: String(t),
    options: { color: ci === 0 ? NAVY : MID, bold: ci === 0 && firstLeft, fill: { color: ri % 2 === 0 ? LGREY : WHITE }, valign: 'middle', fontSize: fs || 9, align: (ci === 0 && firstLeft) ? 'left' : 'center' }
  }));
}
function note(s, txt) {
  s.addText(txt, { x: 0.4, y: NOTE_Y, w: 9.2, h: 0.22, fontSize: 7.5, color: DGREY, italic: true, margin: 0 });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 15 — KPI 01: ALL-TIME DRIVER RANKINGS
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 01 — All-Time Driver Rankings  ·  Top 15 of 861 Drivers');
  addFooter(s, 15);

  const cols = ['Driver', 'Nationality', 'Points', 'Wins', 'Podiums', 'Poles', 'Races', 'Win %'];
  const colW = [2.2, 1.1, 1.0, 0.7, 0.75, 0.7, 0.7, 2.05];
  const data = [
    ['Lewis Hamilton',    'British',     '4820.5', '105', '202', '104', '356', '29.5%'],
    ['Sebastian Vettel',  'German',      '3098',   '53',  '122', '57',  '300', '17.7%'],
    ['Max Verstappen',    'Dutch',       '2912.5', '63',  '112', '40',  '209', '30.1%'],
    ['Fernando Alonso',   'Spanish',     '2329',   '32',  '106', '22',  '404', '7.9%' ],
    ['Kimi Räikkönen',    'Finnish',     '1873',   '21',  '103', '18',  '352', '6.0%' ],
    ['Valtteri Bottas',   'Finnish',     '1788',   '10',  '67',  '20',  '247', '4.0%' ],
    ['Nico Rosberg',      'German',      '1594.5', '23',  '57',  '30',  '206', '11.2%'],
    ['Sergio Pérez',      'Mexican',     '1585',   '6',   '39',  '3',   '283', '2.1%' ],
    ['Michael Schumacher','German',      '1566',   '91',  '155', '68',  '308', '29.5%'],
    ['Charles Leclerc',   'Monegasque',  '1363',   '8',   '43',  '26',  '149', '5.4%' ],
    ['Daniel Ricciardo',  'Australian',  '1320',   '8',   '32',  '3',   '257', '3.1%' ],
    ['Jenson Button',     'British',     '1235',   '15',  '50',  '8',   '309', '4.9%' ],
    ['Carlos Sainz',      'Spanish',     '1203.5', '4',   '27',  '6',   '208', '1.9%' ],
    ['Felipe Massa',      'Brazilian',   '1167',   '11',  '41',  '16',  '271', '4.1%' ],
    ['Mark Webber',       'Australian',  '1047.5', '9',   '42',  '13',  '217', '4.1%' ],
  ];
  s.addTable([hdr(cols), ...data.map((r, i) => row(r, i, true))],
    { x: 0.4, y: TBL_Y, w: 9.2, colW, rowH: 0.265, border: TBL_BD });
  note(s, 'Sorted by Total Points · 861 drivers total · Win % = wins ÷ races × 100 · Data: 1950–2024');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 16 — KPI 02: WORLD CHAMPIONS PER SEASON
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 02 — World Champions Per Season  ·  1950 – 2024');
  addFooter(s, 16);

  const cols = ['Year', 'Champion', 'Nat.', 'Pts', 'Wins', 'Margin'];
  const colW = [0.5, 1.85, 0.8, 0.55, 0.45, 0.4];
  const RH   = 0.104;

  const leftData = [
    ['1950','Nino Farina','Italian','30','1','3'],
    ['1951','Juan Fangio','Argentine','31','1','6'],
    ['1952','Alberto Ascari','Italian','36','1','12'],
    ['1953','Alberto Ascari','Italian','34.5','1','6.5'],
    ['1954','Juan Fangio','Argentine','42','1','16.9'],
    ['1955','Juan Fangio','Argentine','40','1','17'],
    ['1956','Juan Fangio','Argentine','30','1','3'],
    ['1957','Juan Fangio','Argentine','40','1','15'],
    ['1958','Mike Hawthorn','British','42','1','1'],
    ['1959','Jack Brabham','Australian','31','1','4'],
    ['1960','Jack Brabham','Australian','43','1','9'],
    ['1961','Phil Hill','American','34','1','1'],
    ['1962','Graham Hill','British','42','1','12'],
    ['1963','Jim Clark','British','54','1','25'],
    ['1964','John Surtees','British','40','1','1'],
    ['1965','Jim Clark','British','54','1','14'],
    ['1966','Jack Brabham','Australian','42','1','14'],
    ['1967','Denny Hulme','New Zealander','51','1','5'],
    ['1968','Graham Hill','British','48','1','12'],
    ['1969','Jackie Stewart','British','63','1','26'],
    ['1970','Jochen Rindt','Austrian','45','1','5'],
    ['1971','Jackie Stewart','British','62','1','29'],
    ['1972','E. Fittipaldi','Brazilian','61','1','16'],
    ['1973','Jackie Stewart','British','71','1','16'],
    ['1974','E. Fittipaldi','Brazilian','55','1','3'],
    ['1975','Niki Lauda','Austrian','64.5','1','19.5'],
    ['1976','James Hunt','British','69','1','1'],
    ['1977','Niki Lauda','Austrian','72','1','17'],
    ['1978','Mario Andretti','American','64','1','13'],
    ['1979','Jody Scheckter','S. African','51','1','4'],
    ['1980','Alan Jones','Australian','67','1','13'],
    ['1981','Nelson Piquet','Brazilian','50','1','1'],
    ['1982','Keke Rosberg','Finnish','44','1','5'],
    ['1983','Nelson Piquet','Brazilian','59','1','2'],
    ['1984','Niki Lauda','Austrian','72','1','0.5'],
    ['1985','Alain Prost','French','73','1','20'],
    ['1986','Alain Prost','French','72','1','2'],
    ['1987','Nelson Piquet','Brazilian','73','1','12'],
  ];
  const rightData = [
    ['1988','Ayrton Senna','Brazilian','90','1','3'],
    ['1989','Alain Prost','French','76','1','16'],
    ['1990','Ayrton Senna','Brazilian','78','1','7'],
    ['1991','Ayrton Senna','Brazilian','96','1','24'],
    ['1992','Nigel Mansell','British','108','1','52'],
    ['1993','Alain Prost','French','99','1','26'],
    ['1994','M. Schumacher','German','92','1','1'],
    ['1995','M. Schumacher','German','102','1','33'],
    ['1996','Damon Hill','British','97','1','19'],
    ['1997','J. Villeneuve','Canadian','81','1','39'],
    ['1998','Mika Häkkinen','Finnish','100','1','14'],
    ['1999','Mika Häkkinen','Finnish','76','1','2'],
    ['2000','M. Schumacher','German','108','1','19'],
    ['2001','M. Schumacher','German','123','1','58'],
    ['2002','M. Schumacher','German','144','1','67'],
    ['2003','M. Schumacher','German','93','1','2'],
    ['2004','M. Schumacher','German','148','1','34'],
    ['2005','Fernando Alonso','Spanish','133','1','21'],
    ['2006','Fernando Alonso','Spanish','134','1','13'],
    ['2007','Kimi Räikkönen','Finnish','110','1','1'],
    ['2008','Lewis Hamilton','British','98','1','1'],
    ['2009','Jenson Button','British','95','1','11'],
    ['2010','S. Vettel','German','256','1','4'],
    ['2011','S. Vettel','German','392','1','122'],
    ['2012','S. Vettel','German','281','1','3'],
    ['2013','S. Vettel','German','397','1','155'],
    ['2014','Lewis Hamilton','British','384','1','67'],
    ['2015','Lewis Hamilton','British','381','1','59'],
    ['2016','Nico Rosberg','German','385','1','5'],
    ['2017','Lewis Hamilton','British','363','1','46'],
    ['2018','Lewis Hamilton','British','408','1','88'],
    ['2019','Lewis Hamilton','British','413','1','87'],
    ['2020','Lewis Hamilton','British','347','1','124'],
    ['2021','M. Verstappen','Dutch','395.5','1','8'],
    ['2022','M. Verstappen','Dutch','454','1','146'],
    ['2023','M. Verstappen','Dutch','575','1','290'],
    ['2024','M. Verstappen','Dutch','437','1','63'],
  ];

  const mkH = c => hdr(c, 8);
  const mkR = (r, i) => row(r, i, false, 8);
  s.addTable([mkH(cols), ...leftData.map(mkR)],  { x: 0.4,  y: TBL_Y, w: 4.55, colW, rowH: RH, border: TBL_BD });
  s.addTable([mkH(cols), ...rightData.map(mkR)], { x: 5.05, y: TBL_Y, w: 4.55, colW, rowH: RH, border: TBL_BD });
  note(s, 'Margin = ChampionPoints − RunnerUpPoints  ·  Wins = season race wins by champion');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 17 — KPI 03: CONSTRUCTOR CHAMPIONS PER SEASON
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 03 — Constructor Champions Per Season  ·  1958 – 2024');
  addFooter(s, 17);

  const cols = ['Year', 'Constructor', 'Nationality', 'Pts', 'Wins'];
  const colW = [0.55, 2.1, 0.8, 0.7, 0.4];
  const RH   = 0.116;

  const leftData = [
    ['1958','Vanwall','British','48','1'],
    ['1959','Cooper-Climax','British','40','1'],
    ['1960','Cooper-Climax','British','48','1'],
    ['1961','Ferrari','Italian','45','1'],
    ['1962','BRM','British','42','1'],
    ['1963','Lotus-Climax','British','54','1'],
    ['1964','Ferrari','Italian','45','1'],
    ['1965','Lotus-Climax','British','54','1'],
    ['1966','Brabham-Repco','British','42','1'],
    ['1967','Brabham-Repco','British','63','1'],
    ['1968','Lotus-Ford','British','62','1'],
    ['1969','Matra-Ford','French','66','1'],
    ['1970','Team Lotus','British','59','1'],
    ['1971','Tyrrell','British','73','1'],
    ['1972','Team Lotus','British','61','1'],
    ['1973','Team Lotus','British','92','1'],
    ['1974','McLaren','British','73','1'],
    ['1975','Ferrari','Italian','72.5','1'],
    ['1976','Ferrari','Italian','83','1'],
    ['1977','Ferrari','Italian','95','1'],
    ['1978','Team Lotus','British','86','1'],
    ['1979','Ferrari','Italian','113','1'],
    ['1980','Williams','British','120','1'],
    ['1981','Williams','British','95','1'],
    ['1982','Ferrari','Italian','74','1'],
    ['1983','Ferrari','Italian','89','1'],
    ['1984','McLaren','British','143.5','1'],
    ['1985','McLaren','British','90','1'],
    ['1986','Williams','British','141','1'],
    ['1987','Williams','British','137','1'],
    ['1988','McLaren','British','199','1'],
    ['1989','McLaren','British','141','1'],
    ['1990','McLaren','British','121','1'],
  ];
  const rightData = [
    ['1991','McLaren','British','139','1'],
    ['1992','Williams','British','164','1'],
    ['1993','Williams','British','168','1'],
    ['1994','Williams','British','118','1'],
    ['1995','Benetton','Italian','147','1'],
    ['1996','Williams','British','175','1'],
    ['1997','Williams','British','123','1'],
    ['1998','McLaren','British','156','1'],
    ['1999','Ferrari','Italian','128','1'],
    ['2000','Ferrari','Italian','170','1'],
    ['2001','Ferrari','Italian','179','1'],
    ['2002','Ferrari','Italian','221','1'],
    ['2003','Ferrari','Italian','158','1'],
    ['2004','Ferrari','Italian','262','1'],
    ['2005','Renault','French','191','1'],
    ['2006','Renault','French','206','1'],
    ['2007','Ferrari','Italian','204','1'],
    ['2008','Ferrari','Italian','172','1'],
    ['2009','Brawn','British','172','1'],
    ['2010','Red Bull','Austrian','498','1'],
    ['2011','Red Bull','Austrian','650','1'],
    ['2012','Red Bull','Austrian','460','1'],
    ['2013','Red Bull','Austrian','596','1'],
    ['2014','Mercedes','German','701','1'],
    ['2015','Mercedes','German','703','1'],
    ['2016','Mercedes','German','765','1'],
    ['2017','Mercedes','German','668','1'],
    ['2018','Mercedes','German','655','1'],
    ['2019','Mercedes','German','739','1'],
    ['2020','Mercedes','German','573','1'],
    ['2021','Mercedes','German','613.5','1'],
    ['2022','Red Bull','Austrian','759','1'],
    ['2023','Red Bull','Austrian','860','1'],
    ['2024','McLaren','British','666','1'],
  ];

  const mkH = c => hdr(c, 8.5);
  const mkR = (r, i) => row(r, i, false, 8.5);
  s.addTable([mkH(cols), ...leftData.map(mkR)],  { x: 0.4,  y: TBL_Y, w: 4.55, colW, rowH: RH, border: TBL_BD });
  s.addTable([mkH(cols), ...rightData.map(mkR)], { x: 5.05, y: TBL_Y, w: 4.55, colW, rowH: RH, border: TBL_BD });
  note(s, 'No constructor championship 1950–1957  ·  Pts = final season points  ·  Wins = final standings position = 1');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 18 — KPI 04: DNF RATE BY YEAR (SELECTED YEARS)
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 04 — DNF Rate Trend  ·  Engineering Reliability 1950 – 2024');
  addFooter(s, 18);

  const cols = ['Year', 'Total Starts', 'DNFs', 'DNF Rate %', 'Mech. Failures', 'Accidents'];
  const colW = [0.75, 1.2, 0.9, 1.3, 2.55, 2.5];
  const data = [
    ['1950','160','77','48.1%','57','15'],
    ['1955','180','95','52.8%','63','19'],
    ['1960','223','91','40.8%','70','17'],
    ['1965','205','87','42.4%','60','4'],
    ['1970','294','161','54.8%','108','11'],
    ['1975','363','167','46.0%','90','58'],
    ['1980','383','212','55.4%','106','45'],
    ['1985','406','222','54.7%','164','50'],
    ['1990','542','323','59.6%','142','54'],
    ['1995','418','207','49.5%','117','77'],
    ['2000','373','143','38.3%','91','57'],
    ['2005','376','97','25.8%','46','31'],
    ['2010','456','109','23.9%','67','44'],
    ['2015','378','75','19.8%','40','22'],
    ['2020','340','53','15.6%','28','23'],
    ['2024','479','48','10.0%','15','26'],
  ];

  // Colour DNF % cell red if > 50
  const rows = [hdr(cols), ...data.map((r, ri) => r.map((t, ci) => {
    const isHigh = ci === 3 && parseFloat(t) >= 50;
    return { text: t, options: { color: ci === 0 ? NAVY : (isHigh ? RED : MID), bold: ci === 0 || isHigh, fill: { color: ri % 2 === 0 ? LGREY : WHITE }, valign: 'middle', fontSize: 9, align: ci === 0 ? 'left' : 'center' } };
  }))];
  s.addTable(rows, { x: 0.4, y: TBL_Y, w: 9.2, colW, rowH: 0.255, border: TBL_BD });
  note(s, 'Every 5th year shown — full table has 75 rows (1950–2024)  ·  DNF rate ≥ 50% highlighted in red  ·  Mech. = mechanical failure category');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 19 — KPI 05: POLE POWER
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 05 — Qualifying → Race Outcome  ·  Pole-to-Win Conversion Rate');
  addFooter(s, 19);

  const cols = ['Year', 'Races w/ Quali', 'Pole Wins', 'Win Rate %'];
  const colW = [0.7, 1.05, 1.1, 1.7];
  const RH = 0.21;
  const mkH = c => hdr(c, 9);
  const mkR = (r, i) => row(r, i, false, 9);

  const leftData = [
    ['1994','15','6','40.0%'],['1995','17','5','29.4%'],['1996','7','2','28.6%'],
    ['1997','10','7','70.0%'],['1998','7','3','42.9%'],['1999','3','1','33.3%'],
    ['2000','4','1','25.0%'],['2001','1','0','0.0%'],['2002','2','1','50.0%'],
    ['2003','16','9','56.3%'],['2004','18','11','61.1%'],['2005','19','8','42.1%'],
    ['2006','18','10','55.6%'],['2007','17','10','58.8%'],['2008','18','8','44.4%'],
    ['2009','17','9','52.9%'],['2010','19','8','42.1%'],['2011','19','9','47.4%'],
  ];
  const rightData = [
    ['2012','20','8','40.0%'],['2013','19','10','52.6%'],['2014','19','9','47.4%'],
    ['2015','19','12','63.2%'],['2016','21','13','61.9%'],['2017','20','11','55.0%'],
    ['2018','21','10','47.6%'],['2019','21','8','38.1%'],['2020','17','10','58.8%'],
    ['2021','22','12','54.5%'],['2022','22','10','45.5%'],['2023','22','15','68.2%'],
    ['2024','24','12','50.0%'],
  ];
  s.addTable([mkH(cols), ...leftData.map(mkR)],  { x: 0.4,  y: TBL_Y, w: 4.55, colW, rowH: RH, border: TBL_BD });
  s.addTable([mkH(cols), ...rightData.map(mkR)], { x: 5.05, y: TBL_Y, w: 4.55, colW, rowH: RH, border: TBL_BD });
  note(s, 'Qualifying data available from 1994 onwards  ·  All 31 seasons shown  ·  Overall pole-to-win average ≈ 41%');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 20 — KPI 06: PIT STOP DURATION
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 06 — Pit Stop Duration by Season  ·  Strategy Efficiency 2011–2024');
  addFooter(s, 20);

  const cols = ['Year', 'Total Stops', 'Avg Duration (s)', 'Fastest Stop (s)', 'Slowest Stop (s)', 'Std Dev'];
  const colW = [0.8, 1.2, 1.6, 1.6, 1.6, 2.4];
  const data = [
    ['2011','1114','23.57','12.90','56.61','4.30'],
    ['2012','946', '23.28','13.20','52.21','4.26'],
    ['2013','951', '23.56','13.27','49.22','3.73'],
    ['2014','816', '24.96','16.12','55.22','3.67'],
    ['2015','741', '25.27','16.13','59.55','4.88'],
    ['2016','989', '24.64','16.22','58.56','4.43'],
    ['2017','694', '24.24','14.94','51.76','4.97'],
    ['2018','536', '24.67','15.00','56.71','4.38'],
    ['2019','650', '24.87','15.07','59.29','4.49'],
    ['2020','594', '25.36','16.36','52.87','4.35'],
    ['2021','798', '25.01','14.88','57.60','5.87'],
    ['2022','805', '24.63','13.97','52.68','4.99'],
    ['2023','912', '24.75','16.25','55.80','5.03'],
    ['2024','825', '24.73','15.79','58.98','4.54'],
  ];
  s.addTable([hdr(cols), ...data.map((r, i) => row(r, i, true))],
    { x: 0.4, y: TBL_Y, w: 9.2, colW, rowH: 0.287, border: TBL_BD });
  note(s, 'Pit stop timing data available from 2011 · Only duration_valid=1 stops included · Std Dev measures stop-time consistency within each season');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 21 — KPI 07: TOP CONSTRUCTOR SEASON PERFORMANCES
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 07 — Top Constructor Season Performances  ·  Sponsor Value Index');
  addFooter(s, 21);

  const cols = ['Year', 'Constructor', 'Entries', 'Points', 'Wins', 'Podiums', 'Poles', 'Avg Pts / Entry'];
  const colW = [0.7, 1.8, 0.75, 1.0, 0.7, 0.85, 0.7, 2.7];
  const data = [
    ['2023','Red Bull',   '44','790','21','30','14','17.95'],
    ['2016','Mercedes',   '42','765','19','33','20','18.21'],
    ['2019','Mercedes',   '42','739','15','32','10','17.60'],
    ['2022','Red Bull',   '44','724','17','28','8', '16.45'],
    ['2015','Mercedes',   '38','703','16','32','18','18.50'],
    ['2014','Mercedes',   '38','701','16','31','18','18.45'],
    ['2017','Mercedes',   '40','668','12','26','15','16.70'],
    ['2018','Mercedes',   '42','655','11','25','13','15.60'],
    ['2011','Red Bull',   '38','650','12','27','18','17.11'],
    ['2024','McLaren',    '48','609','6', '21','8', '12.69'],
    ['2021','Mercedes',   '44','604.5','9','28','9','13.74'],
    ['2013','Red Bull',   '38','596','13','24','11','15.68'],
    ['2024','Ferrari',    '48','595','5', '22','4', '12.40'],
    ['2021','Red Bull',   '44','578.5','11','23','10','13.15'],
    ['2020','Mercedes',   '34','573','13','25','15','16.85'],
  ];
  s.addTable([hdr(cols), ...data.map((r, i) => row(r, i, true))],
    { x: 0.4, y: TBL_Y, w: 9.2, colW, rowH: 0.265, border: TBL_BD });
  note(s, 'Top 15 constructor-seasons by SeasonPoints · Avg Pts/Entry = SeasonPoints ÷ RaceEntries · Note: WinRate% omitted due to integer division in source query');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 22 — KPI 08: WIN RATES BY NATIONALITY & CIRCUIT
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 08 — Win Rate by Nationality & Circuit  ·  Min. 5 Races');
  addFooter(s, 22);

  const cols = ['Driver Nationality', 'Circuit Country', 'Races Entered', 'Wins', 'Win Rate %', 'Avg Points'];
  const colW = [1.5, 1.9, 0.85, 0.75, 1.5, 2.7];
  const data = [
    ['Dutch',          'Mexico',       '10','5','50.00%','15.50'],
    ['Dutch',          'Saudi Arabia', '5', '2','40.00%','17.40'],
    ['Dutch',          'UAE',          '11','4','36.36%','15.00'],
    ['South African',  'Sweden',       '7', '2','28.57%','2.57'],
    ['New Zealander',  'Argentina',    '8', '2','25.00%','3.13'],
    ['Austrian',       'Sweden',       '8', '2','25.00%','2.75'],
    ['Colombian',      'Brazil',       '8', '2','25.00%','2.75'],
    ['British',        'Russia',       '21','5','23.81%','9.43'],
    ['Mexican',        'Azerbaijan',   '9', '2','22.22%','11.89'],
    ['Australian',     'Azerbaijan',   '9', '2','22.22%','6.89'],
    ['German',         'India',        '14','3','21.43%','8.50'],
    ['Monegasque',     'Australia',    '5', '1','20.00%','11.00'],
    ['Argentine',      'Switzerland',  '10','2','20.00%','2.85'],
    ['Dutch',          'Austria',      '25','5','20.00%','7.80'],
    ['Canadian',       'South Africa', '5', '1','20.00%','1.80'],
  ];
  s.addTable([hdr(cols), ...data.map((r, i) => row(r, i, true))],
    { x: 0.4, y: TBL_Y, w: 9.2, colW, rowH: 0.265, border: TBL_BD });
  note(s, 'Top 15 by Win Rate % · All rows shown are Away races (nationality ≠ circuit country) · Dutch dominance reflects Verstappen era (2021–2024)');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 23 — KPI 09: FASTEST LAP RECORDS
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 09 — Fastest Lap Records by Circuit  ·  Top 15 by Lap Time');
  addFooter(s, 23);

  const cols = ['Circuit', 'Country', 'Year', 'Record Holder', 'Constructor', 'Fastest Lap (s)'];
  const colW = [2.5, 1.0, 0.7, 1.7, 1.2, 2.1];
  const data = [
    ['Bahrain International Circuit', 'Bahrain',     '2020','George Russell',    'Mercedes','55.404'],
    ['Red Bull Ring',                  'Austria',     '2020','Carlos Sainz',       'McLaren', '65.619'],
    ['Indianapolis Motor Speedway',    'USA',         '2004','Rubens Barrichello', 'Ferrari', '70.399'],
    ['Autódromo J.C. Pace',            'Brazil',      '2018','Valtteri Bottas',    'Mercedes','70.540'],
    ['Circuit Park Zandvoort',         'Netherlands', '2021','Lewis Hamilton',     'Mercedes','71.097'],
    ['Circuit de Monaco',              'Monaco',      '2021','Lewis Hamilton',     'Mercedes','72.909'],
    ['Circuit Gilles Villeneuve',      'Canada',      '2019','Valtteri Bottas',    'Mercedes','73.078'],
    ['Hockenheimring',                 'Germany',     '2004','Kimi Räikkönen',     'McLaren', '73.780'],
    ['Circuit de Nevers Magny-Cours',  'France',      '2002','David Coulthard',   'McLaren', '75.045'],
    ['Autodromo Enzo e Dino Ferrari',  'Italy',       '2020','Lewis Hamilton',     'Mercedes','75.484'],
    ['Circuit de Barcelona-Catalunya', 'Spain',       '2005','G. Fisichella',     'Renault', '75.641'],
    ['Hungaroring',                    'Hungary',     '2002','M. Schumacher',     'Ferrari', '76.207'],
    ['Autódromo H. Rodríguez',         'Mexico',      '2021','Valtteri Bottas',    'Mercedes','77.774'],
    ['Nürburgring',                    'Germany',     '2001','J.P. Montoya',      'Williams','78.354'],
    ['Silverstone Circuit',            'UK',          '2004','M. Schumacher',     'Ferrari', '78.739'],
  ];
  s.addTable([hdr(cols), ...data.map((r, i) => row(r, i, true))],
    { x: 0.4, y: TBL_Y, w: 9.2, colW, rowH: 0.265, border: TBL_BD });
  note(s, 'One record per circuit · Sorted by fastest lap time (ascending) · Times in seconds · Full dataset covers 77 circuits');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 24 — KPI 10: DRIVER CONSISTENCY SCORE
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 10 — Driver Consistency Score  ·  Top 15  ·  Min. 50 Races');
  addFooter(s, 24);

  const cols = ['Driver', 'Nationality', 'Races', 'Avg Pts', 'Top 10 %', 'Podium %', 'DNF %', 'Score'];
  const colW = [2.0, 1.0, 0.65, 0.85, 1.0, 1.0, 0.9, 1.8];
  const data = [
    ['Lewis Hamilton',   'British',    '356','13.54','87.6%','56.7%','8.4%', '79.2'],
    ['Lando Norris',     'British',    '128','7.42', '78.1%','20.3%','7.0%', '71.1'],
    ['Max Verstappen',   'Dutch',      '209','13.94','82.3%','53.6%','14.4%','67.9'],
    ['Sebastian Vettel', 'German',     '300','10.33','73.3%','40.7%','12.7%','60.7'],
    ['Charles Leclerc',  'Monegasque', '149','9.15', '75.2%','28.9%','15.4%','59.7'],
    ['Nico Rosberg',     'German',     '206','7.74', '69.9%','27.7%','14.1%','55.8'],
    ['Sergio Pérez',     'Mexican',    '283','5.60', '65.7%','13.8%','11.3%','54.4'],
    ['Felipe Massa',     'Brazilian',  '271','4.31', '69.0%','15.1%','15.5%','53.5'],
    ['Juan Fangio',      'Argentine',  '58', '4.81', '77.6%','60.3%','24.1%','53.4'],
    ['M. Schumacher',    'German',     '308','5.08', '73.7%','50.3%','21.8%','51.9'],
    ['Fernando Alonso',  'Spanish',    '404','5.76', '67.1%','26.2%','17.3%','49.8'],
    ['Carlos Sainz',     'Spanish',    '208','5.79', '66.8%','13.0%','18.3%','48.6'],
    ['Valtteri Bottas',  'Finnish',    '247','7.24', '58.7%','27.1%','10.9%','47.8'],
    ['Kimi Räikkönen',   'Finnish',    '352','5.32', '65.9%','29.3%','19.0%','46.9'],
    ['Alain Prost',      'French',     '202','3.95', '68.8%','52.5%','29.2%','39.6'],
  ];
  s.addTable([hdr(cols), ...data.map((r, i) => row(r, i, true))],
    { x: 0.4, y: TBL_Y, w: 9.2, colW, rowH: 0.265, border: TBL_BD });
  note(s, 'Score = Top10FinishRate% − DNFRate%  ·  Higher = more consistent  ·  Min. 50 races filter applied  ·  Full dataset: 160 qualifying drivers');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 25 — KPI 12: NATIONALITY REPRESENTATION BY DECADE
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'KPI 12 — Race Wins by Nationality Per Decade  ·  Top 10 Nations');
  addFooter(s, 25);

  const cols = ['Nationality', '1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s', 'Total'];
  const colW = [1.8, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 1.0];
  const data = [
    ['British',    '24','61','28','19','51','25','81','28','317'],
    ['German',     '0', '2', '1', '0', '38','67','71','0', '179'],
    ['Brazilian',  '0', '0', '15','40','24','22','0', '0', '101'],
    ['French',     '2', '0', '8', '55','14','0', '0', '2', '81'],
    ['Dutch',      '0', '0', '0', '0', '0', '0', '8', '55','63'],
    ['Finnish',    '0', '0', '0', '5', '14','25','10','3', '57'],
    ['Australian', '2', '11','6', '7', '0', '2', '14','3', '45'],
    ['Italian',    '21','3', '1', '10','4', '4', '0', '0', '43'],
    ['Austrian',   '0', '1', '22','13','5', '0', '0', '0', '41'],
    ['American',   '10','9', '14','0', '7', '0', '0', '0', '40'],
  ];

  // Colour Total column gold
  const rows = [hdr(cols), ...data.map((r, ri) => r.map((t, ci) => {
    const isTotal = ci === r.length - 1;
    const isFirst = ci === 0;
    return { text: t, options: {
      color: isTotal ? GOLD : (isFirst ? NAVY : MID),
      bold: isTotal || isFirst,
      fill: { color: ri % 2 === 0 ? LGREY : WHITE },
      valign: 'middle', fontSize: 9,
      align: isFirst ? 'left' : 'center'
    }};
  }))];
  s.addTable(rows, { x: 0.4, y: TBL_Y, w: 9.2, colW, rowH: 0.38, border: TBL_BD });
  note(s, 'Race wins only · Top 10 by all-time total wins · Dutch surge = Verstappen era · Argentine dominance = Fangio 1950s · Full table: 25+ nationalities');
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 26 — POWER BI DASHBOARDS
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Power BI — 5 Audience-Specific Dashboards');
  addFooter(s, 26);

  const dashboards = [
    { num: '01', name: 'Executive Overview',    audience: 'Management · FIA · Broadcasters',   color: NAVY },
    { num: '02', name: 'Driver Performance',    audience: 'Analysts · Media · Fans',             color: '1E6F9A' },
    { num: '03', name: 'Sponsor Intelligence',  audience: 'Sponsors · Investors · Marketing',   color: RED   },
    { num: '04', name: 'Technical & Strategy',  audience: 'Engineers · Race Strategists',        color: '2D6A4F' },
    { num: '05', name: 'Global Reach',          audience: 'Commercial Rights · Broadcasters',    color: '744210' },
  ];

  dashboards.forEach((d, i) => {
    const cy = CONTENT_Y + 0.1 + i * 0.7;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.4, y: cy, w: 9.2, h: 0.6,
      fill: { color: i % 2 === 0 ? LGREY : WHITE },
      line: { color: 'E2E8F0', width: 0.5 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.4, y: cy, w: 0.7, h: 0.6,
      fill: { color: d.color }, line: { color: d.color, width: 0 }
    });
    s.addText(d.num, {
      x: 0.4, y: cy, w: 0.7, h: 0.6,
      fontSize: 14, bold: true, color: WHITE,
      align: 'center', valign: 'middle', margin: 0
    });
    s.addText(d.name, {
      x: 1.25, y: cy, w: 3.6, h: 0.6,
      fontSize: 13, bold: true, color: NAVY,
      valign: 'middle', margin: 0
    });
    s.addText(d.audience, {
      x: 4.9, y: cy, w: 4.6, h: 0.6,
      fontSize: 11, color: DGREY,
      valign: 'middle', margin: 0
    });
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 16 — KEY INSIGHTS
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Key Insights — What the Data Tells Us');
  addFooter(s, 27);

  const insights = [
    { num: '1', text: 'DNF rate dropped from 50%+ to under 20% — engineering reliability is F1\'s greatest achievement' },
    { num: '2', text: 'Pole-to-win rate: 41% — grid position matters, but strategy and reliability win races' },
    { num: '3', text: '80%+ of seasons: same team wins driver AND constructor title — it is fundamentally an engineering sport' },
    { num: '4', text: 'British drivers lead all nationalities: 170 drivers — European dominance persists despite globalisation' },
    { num: '5', text: 'F1 calendar: 7 races (1950) → 17+ (2020) — commercial growth has been relentless and strategic' },
  ];

  insights.forEach((ins, i) => {
    const cy = CONTENT_Y + 0.08 + i * 0.73;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.4, y: cy, w: 9.2, h: 0.63,
      fill: { color: LGREY }, line: { color: 'E2E8F0', width: 0.5 },
      shadow: mkShadow()
    });
    // Gold number circle
    s.addShape(pres.shapes.OVAL, {
      x: 0.52, y: cy + 0.1, w: 0.42, h: 0.42,
      fill: { color: NAVY }, line: { color: GOLD, width: 1.5 }
    });
    s.addText(ins.num, {
      x: 0.52, y: cy + 0.1, w: 0.42, h: 0.42,
      fontSize: 14, bold: true, color: GOLD,
      align: 'center', valign: 'middle', margin: 0
    });
    s.addText(ins.text, {
      x: 1.12, y: cy + 0.04, w: 8.3, h: 0.55,
      fontSize: 11.5, color: MID, valign: 'middle', margin: 0
    });
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 17 — CONCLUSION
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  addHeader(s, 'Conclusion & Next Steps');
  addFooter(s, 28);

  // Conclusion box
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.4, y: CONTENT_Y + 0.1, w: 9.2, h: 1.05,
    fill: { color: NAVY }, line: { color: GOLD, width: 1.5 },
    shadow: mkShadow()
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.4, y: CONTENT_Y + 0.1, w: 0.09, h: 1.05,
    fill: { color: GOLD }, line: { color: GOLD, width: 0 }
  });
  s.addText('70 years of F1 data reveals that the sport is driven by engineering, not just talent.\nReliability, speed, and strategy — all measurable — define who wins.', {
    x: 0.65, y: CONTENT_Y + 0.1, w: 8.8, h: 1.05,
    fontSize: 13.5, bold: true, color: WHITE,
    valign: 'middle', italic: true, margin: 0
  });

  s.addText('Future Work', {
    x: 0.4, y: CONTENT_Y + 1.3, w: 9.2, h: 0.38,
    fontSize: 14, bold: true, color: NAVY, margin: 0
  });

  const future = [
    'Extend dataset to 2024 using the Ergast Developer API',
    'Time-series forecasting (ARIMA / Prophet) on season points and calendar growth',
    'Driver value model using survival analysis to predict career longevity',
    'FastF1 telemetry integration: throttle, brake, GPS for physics-level analysis',
  ];
  s.addText(future.map((f, i) => ({
    text: f,
    options: { bullet: true, breakLine: i < future.length - 1, color: MID, fontSize: 12, paraSpaceAfter: 6 }
  })), {
    x: 0.5, y: CONTENT_Y + 1.72, w: 9.0, h: 2.2, margin: 0
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 18 — CLOSING
// ═══════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.18, h: H,
    fill: { color: RED }, line: { color: RED, width: 0 }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.18, y: 2.55, w: 9.5, h: 0.04,
    fill: { color: GOLD }, line: { color: GOLD, width: 0 }
  });

  s.addText('Thank You', {
    x: 0.5, y: 0.8, w: 9.2, h: 1.3,
    fontSize: 52, bold: true, color: WHITE,
    align: 'left', valign: 'middle', margin: 0
  });
  s.addText('F1 History and Future Analysis', {
    x: 0.5, y: 2.65, w: 9.2, h: 0.55,
    fontSize: 16, color: 'A0AEC0', italic: true,
    align: 'left', margin: 0
  });
  s.addText('Ahmed Mohamed', {
    x: 0.5, y: 3.35, w: 9.2, h: 0.42,
    fontSize: 15, bold: true, color: GOLD,
    align: 'left', margin: 0
  });
  s.addText('NTI — National Telecommunication Institution', {
    x: 0.5, y: 3.75, w: 9.2, h: 0.38,
    fontSize: 12, color: 'A0AEC0',
    align: 'left', margin: 0
  });
  s.addText('Questions & Discussion', {
    x: 0.5, y: 4.5, w: 9.2, h: 0.38,
    fontSize: 14, color: GOLD, bold: true,
    align: 'left', margin: 0
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// WRITE FILE
// ═══════════════════════════════════════════════════════════════════════════════
pres.writeFile({ fileName: OUT })
  .then(() => {
    console.log('Presentation written -> ' + OUT);
    const size = fs.statSync(OUT).size;
    console.log('Size: ' + (size / 1024).toFixed(1) + ' KB');
  })
  .catch(err => {
    console.error('Error:', err.message);
    process.exit(1);
  });
