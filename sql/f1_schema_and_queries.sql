/*
================================================================================
  F1 HISTORY & FUTURE ANALYSIS — SQL SERVER SCHEMA & KPI QUERIES
================================================================================
  Author      : Ahmed Mohamed
  Institution : NTI — National Telecommunication Institution
  Database    : SQL Server (tested on SQL Server Management Studio 22)
  Source data : Cleaned CSVs from Python preprocessing pipeline (data/clean/)

  HOW TO USE
  ----------
  1. Run SECTION 1 to create the database and all tables.
  2. Run SECTION 1.5 (BULK INSERT) to load all 14 CSVs in the correct order.
  3. Run SECTION 2 to add foreign-key relationships.
  4. Run SECTION 3 to verify integrity.
  5. Run SECTION 4 (KPI queries) as needed for analysis.

  NOTE: The BULK INSERT statements in Section 1.5 require the FIELDTERMINATOR
  and ROWTERMINATOR settings below. If your CSV uses Windows line endings (\r\n)
  the ROWTERMINATOR='0x0a' handles that correctly on SQL Server.

  Import order matters because of FK constraints:
    seasons → circuits → constructors → drivers → races
    → status → results → constructor_results → constructor_standings
    → driver_standings → qualifying → lap_times → pit_stops → sprint_results
================================================================================
*/

-- ============================================================================
-- SECTION 1 — DATABASE & TABLE CREATION
-- ============================================================================

USE master;
GO

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'F1Analysis')
    CREATE DATABASE F1Analysis;
GO

USE F1Analysis;
GO

-- ── seasons ──────────────────────────────────────────────────────────────────
CREATE TABLE seasons (
    year        SMALLINT        NOT NULL,
    CONSTRAINT PK_seasons PRIMARY KEY (year)
);
GO

-- ── circuits ─────────────────────────────────────────────────────────────────
CREATE TABLE circuits (
    circuitId   INT             NOT NULL,
    circuitRef  NVARCHAR(50)    NOT NULL,
    name        NVARCHAR(150)   NOT NULL,
    location    NVARCHAR(100)   NULL,
    country     NVARCHAR(100)   NULL,
    lat         FLOAT           NULL,
    lng         FLOAT           NULL,
    alt         FLOAT           NULL,     -- elevation in metres; NULL for unknown
    country_enc SMALLINT        NULL,
    CONSTRAINT PK_circuits PRIMARY KEY (circuitId)
);
GO

-- ── constructors ─────────────────────────────────────────────────────────────
CREATE TABLE constructors (
    constructorId   INT             NOT NULL,
    constructorRef  NVARCHAR(50)    NOT NULL,
    name            NVARCHAR(100)   NOT NULL,
    nationality     NVARCHAR(50)    NULL,
    nationality_enc SMALLINT        NULL,
    CONSTRAINT PK_constructors PRIMARY KEY (constructorId)
);
GO

-- ── drivers ──────────────────────────────────────────────────────────────────
CREATE TABLE drivers (
    driverId        INT             NOT NULL,
    driverRef       NVARCHAR(50)    NOT NULL,
    number          NVARCHAR(10)    NULL,   -- NULL for historical drivers (correct)
    code            NVARCHAR(5)     NULL,   -- NULL for historical drivers (correct)
    forename        NVARCHAR(100)   NOT NULL,
    surname         NVARCHAR(100)   NOT NULL,
    full_name       NVARCHAR(200)   NOT NULL,
    dob             DATE            NULL,
    birth_year      SMALLINT        NULL,
    nationality     NVARCHAR(50)    NULL,
    nationality_enc SMALLINT        NULL,
    CONSTRAINT PK_drivers PRIMARY KEY (driverId)
);
GO

-- ── status ───────────────────────────────────────────────────────────────────
CREATE TABLE status (
    statusId            INT             NOT NULL,
    status              NVARCHAR(100)   NOT NULL,
    status_category     NVARCHAR(50)    NULL,
    status_category_enc SMALLINT        NULL,
    CONSTRAINT PK_status PRIMARY KEY (statusId)
);
GO

-- ── races ────────────────────────────────────────────────────────────────────
CREATE TABLE races (
    raceId      INT             NOT NULL,
    year        SMALLINT        NOT NULL,
    round       TINYINT         NOT NULL,
    circuitId   INT             NOT NULL,
    name        NVARCHAR(150)   NOT NULL,
    date        DATE            NULL,
    time        TIME            NULL,   -- NULL for older races with no recorded start time
    decade      NVARCHAR(10)    NULL,
    CONSTRAINT PK_races PRIMARY KEY (raceId)
);
GO

-- ── results ──────────────────────────────────────────────────────────────────
CREATE TABLE results (
    resultId            INT             NOT NULL,
    raceId              INT             NOT NULL,
    driverId            INT             NOT NULL,
    constructorId       INT             NOT NULL,
    number              NVARCHAR(10)    NULL,
    grid                SMALLINT        NOT NULL,
    position            SMALLINT        NULL,   -- NULL = DNF / DSQ
    positionText        NVARCHAR(10)    NOT NULL,
    positionText_enc    SMALLINT        NULL,
    positionOrder       SMALLINT        NOT NULL,
    points              FLOAT           NOT NULL,
    laps                SMALLINT        NOT NULL,
    time                NVARCHAR(20)    NULL,
    milliseconds        BIGINT          NULL,
    fastestLap          SMALLINT        NULL,
    rank                SMALLINT        NULL,
    fastestLapTime      NVARCHAR(15)    NULL,
    fastestLapTime_ms   BIGINT          NULL,
    fastestLapSpeed     FLOAT           NULL,
    statusId            INT             NOT NULL,
    finished            TINYINT         NOT NULL DEFAULT 0,
    CONSTRAINT PK_results PRIMARY KEY (resultId)
);
GO

-- ── constructor_results ───────────────────────────────────────────────────────
CREATE TABLE constructor_results (
    constructorResultsId    INT     NOT NULL,
    raceId                  INT     NOT NULL,
    constructorId           INT     NOT NULL,
    points                  FLOAT   NOT NULL,
    CONSTRAINT PK_constructor_results PRIMARY KEY (constructorResultsId)
);
GO

-- ── constructor_standings ─────────────────────────────────────────────────────
CREATE TABLE constructor_standings (
    constructorStandingsId  INT             NOT NULL,
    raceId                  INT             NOT NULL,
    constructorId           INT             NOT NULL,
    points                  FLOAT           NOT NULL,
    position                SMALLINT        NULL,
    positionText            NVARCHAR(10)    NULL,
    positionText_enc        SMALLINT        NULL,
    wins                    SMALLINT        NOT NULL DEFAULT 0,
    CONSTRAINT PK_constructor_standings PRIMARY KEY (constructorStandingsId)
);
GO

-- ── driver_standings ─────────────────────────────────────────────────────────
CREATE TABLE driver_standings (
    driverStandingsId   INT             NOT NULL,
    raceId              INT             NOT NULL,
    driverId            INT             NOT NULL,
    points              FLOAT           NOT NULL,
    position            SMALLINT        NULL,
    positionText        NVARCHAR(10)    NULL,
    positionText_enc    SMALLINT        NULL,
    wins                SMALLINT        NOT NULL DEFAULT 0,
    CONSTRAINT PK_driver_standings PRIMARY KEY (driverStandingsId)
);
GO

-- ── qualifying ────────────────────────────────────────────────────────────────
CREATE TABLE qualifying (
    qualifyId   INT             NOT NULL,
    raceId      INT             NOT NULL,
    driverId    INT             NOT NULL,
    constructorId INT           NOT NULL,
    number      SMALLINT        NOT NULL,
    position    SMALLINT        NOT NULL,
    q1          NVARCHAR(15)    NULL,
    q1_ms       BIGINT          NULL,
    q2          NVARCHAR(15)    NULL,   -- NULL = eliminated in Q1
    q2_ms       BIGINT          NULL,
    q3          NVARCHAR(15)    NULL,   -- NULL = eliminated in Q1 or Q2
    q3_ms       BIGINT          NULL,
    CONSTRAINT PK_qualifying PRIMARY KEY (qualifyId)
);
GO

-- ── lap_times ─────────────────────────────────────────────────────────────────
CREATE TABLE lap_times (
    raceId          INT         NOT NULL,
    driverId        INT         NOT NULL,
    lap             SMALLINT    NOT NULL,
    position        SMALLINT    NOT NULL,
    time            NVARCHAR(15) NOT NULL,
    milliseconds    INT         NOT NULL,
    CONSTRAINT PK_lap_times PRIMARY KEY (raceId, driverId, lap)
);
GO

-- ── pit_stops ─────────────────────────────────────────────────────────────────
CREATE TABLE pit_stops (
    raceId          INT         NOT NULL,
    driverId        INT         NOT NULL,
    stop            TINYINT     NOT NULL,
    lap             SMALLINT    NOT NULL,
    time            NVARCHAR(10) NOT NULL,
    duration        FLOAT       NULL,
    milliseconds    INT         NOT NULL,
    duration_valid  TINYINT     NOT NULL DEFAULT 1,
    CONSTRAINT PK_pit_stops PRIMARY KEY (raceId, driverId, stop)
);
GO

-- ── sprint_results ───────────────────────────────────────────────────────────
CREATE TABLE sprint_results (
    resultId            INT             NOT NULL,
    raceId              INT             NOT NULL,
    driverId            INT             NOT NULL,
    constructorId       INT             NOT NULL,
    number              NVARCHAR(10)    NULL,
    grid                SMALLINT        NOT NULL,
    position            SMALLINT        NULL,
    positionText        NVARCHAR(10)    NOT NULL,
    positionText_enc    SMALLINT        NULL,
    positionOrder       SMALLINT        NOT NULL,
    points              FLOAT           NOT NULL,
    laps                SMALLINT        NOT NULL,
    time                NVARCHAR(20)    NULL,
    milliseconds        BIGINT          NULL,
    fastestLap          SMALLINT        NULL,
    fastestLapTime      NVARCHAR(15)    NULL,
    fastestLapTime_ms   BIGINT          NULL,
    statusId            INT             NOT NULL,
    finished            TINYINT         NOT NULL DEFAULT 0,
    CONSTRAINT PK_sprint_results PRIMARY KEY (resultId)
);
GO

-- ============================================================================
-- SECTION 1.5 — BULK INSERT DATA (run after Section 1, before Section 2)
-- ============================================================================
-- Update the path prefix below to match where your project lives.
-- Run each statement individually or highlight all and execute.
-- Import order matters because of FK constraints.

USE F1Analysis;
GO

-- ── 1. seasons ───────────────────────────────────────────────────────────────
BULK INSERT seasons
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\seasons.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 2. circuits ──────────────────────────────────────────────────────────────
BULK INSERT circuits
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\circuits.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 3. constructors ──────────────────────────────────────────────────────────
BULK INSERT constructors
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\constructors.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 4. drivers ───────────────────────────────────────────────────────────────
BULK INSERT drivers
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\drivers.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 5. races ─────────────────────────────────────────────────────────────────
BULK INSERT races
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\races.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 6. status ────────────────────────────────────────────────────────────────
BULK INSERT status
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\status.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 7. results ───────────────────────────────────────────────────────────────
BULK INSERT results
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\results.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 8. constructor_results ───────────────────────────────────────────────────
BULK INSERT constructor_results
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\constructor_results.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 9. constructor_standings ─────────────────────────────────────────────────
BULK INSERT constructor_standings
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\constructor_standings.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 10. driver_standings ─────────────────────────────────────────────────────
BULK INSERT driver_standings
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\driver_standings.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 11. qualifying ───────────────────────────────────────────────────────────
BULK INSERT qualifying
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\qualifying.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 12. lap_times ────────────────────────────────────────────────────────────
BULK INSERT lap_times
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\lap_times.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 13. pit_stops ────────────────────────────────────────────────────────────
BULK INSERT pit_stops
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\pit_stops.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ── 14. sprint_results ───────────────────────────────────────────────────────
BULK INSERT sprint_results
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\sprint_results.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

-- ============================================================================
-- SECTION 1.6 — FIX FOR FAILED TABLES (drivers, results, qualifying, sprint_results)
-- ============================================================================
-- Run this section ONLY if Section 1.5 reported errors for these 4 tables.
-- Root causes:
--   (1) pandas writes NaN as empty string — BULK INSERT can't cast "" to INT/DATE/BIGINT
--   (2) CSV column order differs from SQL table column order for some tables
-- Fix: load into all-NVARCHAR staging tables first, then INSERT with TRY_CAST + NULLIF.

USE F1Analysis;
GO

-- ── drivers ──────────────────────────────────────────────────────────────────
-- CSV order: driverId,driverRef,number,code,forename,surname,dob,nationality,birth_year,full_name,nationality_enc
-- SQL order: driverId,driverRef,number,code,forename,surname,full_name,dob,birth_year,nationality,nationality_enc

CREATE TABLE ##stg_drivers (
    driverId        NVARCHAR(20), driverRef       NVARCHAR(100),
    number          NVARCHAR(20), code            NVARCHAR(20),
    forename        NVARCHAR(200), surname        NVARCHAR(200),
    dob             NVARCHAR(30), nationality     NVARCHAR(100),
    birth_year      NVARCHAR(10), full_name       NVARCHAR(400),
    nationality_enc NVARCHAR(10)
);
GO

BULK INSERT ##stg_drivers
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\drivers.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

INSERT INTO drivers (driverId, driverRef, number, code, forename, surname, full_name, dob, birth_year, nationality, nationality_enc)
SELECT
    TRY_CAST(driverId AS INT),
    driverRef,
    NULLIF(number, ''),
    NULLIF(code, ''),
    forename,
    surname,
    full_name,
    TRY_CAST(NULLIF(dob, '') AS DATE),
    TRY_CAST(NULLIF(birth_year, '') AS SMALLINT),
    NULLIF(nationality, ''),
    TRY_CAST(NULLIF(nationality_enc, '') AS SMALLINT)
FROM ##stg_drivers;
GO

DROP TABLE ##stg_drivers;
GO

-- ── results ───────────────────────────────────────────────────────────────────
-- CSV order: resultId,raceId,driverId,constructorId,number,grid,position,
--            positionText,positionOrder,points,laps,time,milliseconds,fastestLap,
--            rank,fastestLapTime,fastestLapSpeed,statusId,finished,positionText_enc,fastestLapTime_ms
-- SQL order: ...,positionText_enc (col 9),positionOrder (col 10),...,fastestLapTime_ms (col 18),fastestLapSpeed (col 19),...

CREATE TABLE ##stg_results (
    resultId          NVARCHAR(20), raceId           NVARCHAR(20),
    driverId          NVARCHAR(20), constructorId    NVARCHAR(20),
    number            NVARCHAR(20), grid             NVARCHAR(10),
    position          NVARCHAR(10), positionText     NVARCHAR(20),
    positionOrder     NVARCHAR(10), points           NVARCHAR(20),
    laps              NVARCHAR(10), time             NVARCHAR(30),
    milliseconds      NVARCHAR(20), fastestLap       NVARCHAR(10),
    rank              NVARCHAR(10), fastestLapTime   NVARCHAR(30),
    fastestLapSpeed   NVARCHAR(20), statusId         NVARCHAR(10),
    finished          NVARCHAR(5),  positionText_enc NVARCHAR(10),
    fastestLapTime_ms NVARCHAR(20)
);
GO

BULK INSERT ##stg_results
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\results.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

INSERT INTO results (resultId, raceId, driverId, constructorId, number, grid, position,
    positionText, positionText_enc, positionOrder, points, laps, time, milliseconds,
    fastestLap, rank, fastestLapTime, fastestLapTime_ms, fastestLapSpeed, statusId, finished)
SELECT
    TRY_CAST(resultId AS INT),
    TRY_CAST(raceId AS INT),
    TRY_CAST(driverId AS INT),
    TRY_CAST(constructorId AS INT),
    NULLIF(number, ''),
    TRY_CAST(grid AS SMALLINT),
    TRY_CAST(NULLIF(position, '') AS SMALLINT),
    positionText,
    TRY_CAST(NULLIF(positionText_enc, '') AS SMALLINT),
    TRY_CAST(positionOrder AS SMALLINT),
    TRY_CAST(points AS FLOAT),
    TRY_CAST(laps AS SMALLINT),
    NULLIF(time, ''),
    TRY_CAST(NULLIF(milliseconds, '') AS BIGINT),
    TRY_CAST(NULLIF(fastestLap, '') AS SMALLINT),
    TRY_CAST(NULLIF(rank, '') AS SMALLINT),
    NULLIF(fastestLapTime, ''),
    TRY_CAST(NULLIF(fastestLapTime_ms, '') AS BIGINT),
    TRY_CAST(NULLIF(fastestLapSpeed, '') AS FLOAT),
    TRY_CAST(statusId AS INT),
    TRY_CAST(finished AS TINYINT)
FROM ##stg_results;
GO

DROP TABLE ##stg_results;
GO

-- ── qualifying ────────────────────────────────────────────────────────────────
-- CSV order: qualifyId,raceId,driverId,constructorId,number,position,q1,q2,q3,q1_ms,q2_ms,q3_ms
-- SQL order: qualifyId,raceId,driverId,constructorId,number,position,q1,q1_ms,q2,q2_ms,q3,q3_ms

CREATE TABLE ##stg_qualifying (
    qualifyId     NVARCHAR(20), raceId        NVARCHAR(20),
    driverId      NVARCHAR(20), constructorId NVARCHAR(20),
    number        NVARCHAR(10), position      NVARCHAR(10),
    q1            NVARCHAR(20), q2            NVARCHAR(20),
    q3            NVARCHAR(20), q1_ms         NVARCHAR(20),
    q2_ms         NVARCHAR(20), q3_ms         NVARCHAR(20)
);
GO

BULK INSERT ##stg_qualifying
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\qualifying.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

INSERT INTO qualifying (qualifyId, raceId, driverId, constructorId, number, position, q1, q1_ms, q2, q2_ms, q3, q3_ms)
SELECT
    TRY_CAST(qualifyId AS INT),
    TRY_CAST(raceId AS INT),
    TRY_CAST(driverId AS INT),
    TRY_CAST(constructorId AS INT),
    TRY_CAST(number AS SMALLINT),
    TRY_CAST(position AS SMALLINT),
    NULLIF(q1, ''),
    TRY_CAST(NULLIF(q1_ms, '') AS BIGINT),
    NULLIF(q2, ''),
    TRY_CAST(NULLIF(q2_ms, '') AS BIGINT),
    NULLIF(q3, ''),
    TRY_CAST(NULLIF(q3_ms, '') AS BIGINT)
FROM ##stg_qualifying;
GO

DROP TABLE ##stg_qualifying;
GO

-- ── sprint_results ────────────────────────────────────────────────────────────
-- CSV order: resultId,raceId,driverId,constructorId,number,grid,position,
--            positionText,positionOrder,points,laps,time,milliseconds,fastestLap,
--            fastestLapTime,statusId,finished,positionText_enc,fastestLapTime_ms
-- SQL order: ...,positionText_enc (col 9),positionOrder (col 10),...,fastestLapTime_ms (col 17),...

CREATE TABLE ##stg_sprint (
    resultId          NVARCHAR(20), raceId           NVARCHAR(20),
    driverId          NVARCHAR(20), constructorId    NVARCHAR(20),
    number            NVARCHAR(20), grid             NVARCHAR(10),
    position          NVARCHAR(10), positionText     NVARCHAR(20),
    positionOrder     NVARCHAR(10), points           NVARCHAR(20),
    laps              NVARCHAR(10), time             NVARCHAR(30),
    milliseconds      NVARCHAR(20), fastestLap       NVARCHAR(10),
    fastestLapTime    NVARCHAR(30), statusId         NVARCHAR(10),
    finished          NVARCHAR(5),  positionText_enc NVARCHAR(10),
    fastestLapTime_ms NVARCHAR(20)
);
GO

BULK INSERT ##stg_sprint
FROM 'D:\NTI-DataAnalysis\final_project\data\clean\sprint_results.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', TABLOCK);
GO

INSERT INTO sprint_results (resultId, raceId, driverId, constructorId, number, grid, position,
    positionText, positionText_enc, positionOrder, points, laps, time, milliseconds,
    fastestLap, fastestLapTime, fastestLapTime_ms, statusId, finished)
SELECT
    TRY_CAST(resultId AS INT),
    TRY_CAST(raceId AS INT),
    TRY_CAST(driverId AS INT),
    TRY_CAST(constructorId AS INT),
    NULLIF(number, ''),
    TRY_CAST(grid AS SMALLINT),
    TRY_CAST(NULLIF(position, '') AS SMALLINT),
    positionText,
    TRY_CAST(NULLIF(positionText_enc, '') AS SMALLINT),
    TRY_CAST(positionOrder AS SMALLINT),
    TRY_CAST(points AS FLOAT),
    TRY_CAST(laps AS SMALLINT),
    NULLIF(time, ''),
    TRY_CAST(NULLIF(milliseconds, '') AS BIGINT),
    TRY_CAST(NULLIF(fastestLap, '') AS SMALLINT),
    NULLIF(fastestLapTime, ''),
    TRY_CAST(NULLIF(fastestLapTime_ms, '') AS BIGINT),
    TRY_CAST(statusId AS INT),
    TRY_CAST(finished AS TINYINT)
FROM ##stg_sprint;
GO

DROP TABLE ##stg_sprint;
GO

-- ============================================================================
-- SECTION 2 — FOREIGN KEY RELATIONSHIPS
-- ============================================================================
-- Diagram:
--   seasons ──────────────────────────────────> races
--   circuits ─────────────────────────────────> races
--   constructors ─────────────────────────────> results, constructor_results,
--                                               constructor_standings, qualifying, sprint_results
--   drivers ──────────────────────────────────> results, driver_standings, qualifying,
--                                               lap_times, pit_stops, sprint_results
--   status ───────────────────────────────────> results, sprint_results
--   races ────────────────────────────────────> results, constructor_results,
--                                               constructor_standings, driver_standings,
--                                               qualifying, lap_times, pit_stops, sprint_results

-- Each constraint is guarded individually — safe to re-run if already applied.

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_races_seasons')
    ALTER TABLE races ADD CONSTRAINT FK_races_seasons FOREIGN KEY (year) REFERENCES seasons (year);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_races_circuits')
    ALTER TABLE races ADD CONSTRAINT FK_races_circuits FOREIGN KEY (circuitId) REFERENCES circuits (circuitId);
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_results_races')
    ALTER TABLE results ADD CONSTRAINT FK_results_races FOREIGN KEY (raceId) REFERENCES races (raceId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_results_drivers')
    ALTER TABLE results ADD CONSTRAINT FK_results_drivers FOREIGN KEY (driverId) REFERENCES drivers (driverId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_results_constructors')
    ALTER TABLE results ADD CONSTRAINT FK_results_constructors FOREIGN KEY (constructorId) REFERENCES constructors (constructorId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_results_status')
    ALTER TABLE results ADD CONSTRAINT FK_results_status FOREIGN KEY (statusId) REFERENCES status (statusId);
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_conres_races')
    ALTER TABLE constructor_results ADD CONSTRAINT FK_conres_races FOREIGN KEY (raceId) REFERENCES races (raceId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_conres_constructors')
    ALTER TABLE constructor_results ADD CONSTRAINT FK_conres_constructors FOREIGN KEY (constructorId) REFERENCES constructors (constructorId);
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_constd_races')
    ALTER TABLE constructor_standings ADD CONSTRAINT FK_constd_races FOREIGN KEY (raceId) REFERENCES races (raceId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_constd_constructors')
    ALTER TABLE constructor_standings ADD CONSTRAINT FK_constd_constructors FOREIGN KEY (constructorId) REFERENCES constructors (constructorId);
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_drvstd_races')
    ALTER TABLE driver_standings ADD CONSTRAINT FK_drvstd_races FOREIGN KEY (raceId) REFERENCES races (raceId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_drvstd_drivers')
    ALTER TABLE driver_standings ADD CONSTRAINT FK_drvstd_drivers FOREIGN KEY (driverId) REFERENCES drivers (driverId);
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_quali_races')
    ALTER TABLE qualifying ADD CONSTRAINT FK_quali_races FOREIGN KEY (raceId) REFERENCES races (raceId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_quali_drivers')
    ALTER TABLE qualifying ADD CONSTRAINT FK_quali_drivers FOREIGN KEY (driverId) REFERENCES drivers (driverId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_quali_constructors')
    ALTER TABLE qualifying ADD CONSTRAINT FK_quali_constructors FOREIGN KEY (constructorId) REFERENCES constructors (constructorId);
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_laps_races')
    ALTER TABLE lap_times ADD CONSTRAINT FK_laps_races FOREIGN KEY (raceId) REFERENCES races (raceId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_laps_drivers')
    ALTER TABLE lap_times ADD CONSTRAINT FK_laps_drivers FOREIGN KEY (driverId) REFERENCES drivers (driverId);
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_pits_races')
    ALTER TABLE pit_stops ADD CONSTRAINT FK_pits_races FOREIGN KEY (raceId) REFERENCES races (raceId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_pits_drivers')
    ALTER TABLE pit_stops ADD CONSTRAINT FK_pits_drivers FOREIGN KEY (driverId) REFERENCES drivers (driverId);
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_sprint_races')
    ALTER TABLE sprint_results ADD CONSTRAINT FK_sprint_races FOREIGN KEY (raceId) REFERENCES races (raceId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_sprint_drivers')
    ALTER TABLE sprint_results ADD CONSTRAINT FK_sprint_drivers FOREIGN KEY (driverId) REFERENCES drivers (driverId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_sprint_constructors')
    ALTER TABLE sprint_results ADD CONSTRAINT FK_sprint_constructors FOREIGN KEY (constructorId) REFERENCES constructors (constructorId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_sprint_status')
    ALTER TABLE sprint_results ADD CONSTRAINT FK_sprint_status FOREIGN KEY (statusId) REFERENCES status (statusId);
GO

-- ============================================================================
-- SECTION 3 — DATA INTEGRITY VERIFICATION
-- ============================================================================
-- Run after importing all CSVs to confirm row counts and FK health.

SELECT 'seasons'              AS tbl, COUNT(*) AS rows FROM seasons
UNION ALL SELECT 'circuits',              COUNT(*) FROM circuits
UNION ALL SELECT 'constructors',          COUNT(*) FROM constructors
UNION ALL SELECT 'drivers',               COUNT(*) FROM drivers
UNION ALL SELECT 'status',                COUNT(*) FROM status
UNION ALL SELECT 'races',                 COUNT(*) FROM races
UNION ALL SELECT 'results',               COUNT(*) FROM results
UNION ALL SELECT 'constructor_results',   COUNT(*) FROM constructor_results
UNION ALL SELECT 'constructor_standings', COUNT(*) FROM constructor_standings
UNION ALL SELECT 'driver_standings',      COUNT(*) FROM driver_standings
UNION ALL SELECT 'qualifying',            COUNT(*) FROM qualifying
UNION ALL SELECT 'lap_times',             COUNT(*) FROM lap_times
UNION ALL SELECT 'pit_stops',             COUNT(*) FROM pit_stops
UNION ALL SELECT 'sprint_results',        COUNT(*) FROM sprint_results;
GO

-- ============================================================================
-- SECTION 4 — KPI QUERIES
-- ============================================================================
-- Each query is named, motivated, and ready for use in PowerBI or reports.
-- ============================================================================

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 1: All-Time Driver Championship Standings
-- Why: Core leaderboard KPI. Who are the greatest F1 drivers of all time?
-- Audience: Analysts, fans, media
-- ─────────────────────────────────────────────────────────────────────────────
SELECT
    d.full_name                                         AS Driver,
    d.nationality                                       AS Nationality,
    SUM(r.points)                                       AS TotalPoints,
    COUNT(CASE WHEN r.positionOrder = 1 THEN 1 END)     AS TotalWins,
    COUNT(CASE WHEN r.positionOrder <= 3 THEN 1 END)    AS Podiums,
    COUNT(CASE WHEN r.grid = 1 THEN 1 END)              AS PolePositions,
    COUNT(r.resultId)                                   AS RacesEntered,
    ROUND(AVG(CAST(r.points AS FLOAT)), 2)              AS AvgPointsPerRace,
    ROUND(COUNT(CASE WHEN r.positionOrder = 1 THEN 1 END) * 100.0
          / NULLIF(COUNT(r.resultId), 0), 1)            AS WinRatePct
FROM results r
JOIN drivers d ON r.driverId = d.driverId
GROUP BY d.driverId, d.full_name, d.nationality
ORDER BY TotalPoints DESC;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 2: World Champions Per Season
-- Why: Historical record of who won each year and by what margin.
-- Audience: Executives, historians, broadcast media
-- ─────────────────────────────────────────────────────────────────────────────
WITH last_race AS (
    SELECT r.year, MAX(ds.raceId) AS last_raceId
    FROM driver_standings ds
    JOIN races r ON ds.raceId = r.raceId
    GROUP BY r.year
),
season_champion AS (
    SELECT r.year,
           d.full_name                  AS Champion,
           d.nationality                AS Nationality,
           ds.points                    AS ChampionPoints,
           ds.wins                      AS ChampionWins
    FROM driver_standings ds
    JOIN last_race lr ON ds.raceId = lr.last_raceId
    JOIN races r      ON ds.raceId = r.raceId
    JOIN drivers d    ON ds.driverId = d.driverId
    WHERE ds.position = 1
),
runner_up AS (
    SELECT r.year,
           ds.points AS RunnerUpPoints
    FROM driver_standings ds
    JOIN last_race lr ON ds.raceId = lr.last_raceId
    JOIN races r      ON ds.raceId = r.raceId
    WHERE ds.position = 2
)
SELECT
    sc.year,
    sc.Champion,
    sc.Nationality,
    sc.ChampionPoints,
    sc.ChampionWins,
    ru.RunnerUpPoints,
    sc.ChampionPoints - ru.RunnerUpPoints   AS PointsMargin
FROM season_champion sc
LEFT JOIN runner_up ru ON sc.year = ru.year
ORDER BY sc.year;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 3: Constructor Championship History & Dominance
-- Why: Teams compete for prize money and sponsorship based on championship ranking.
-- Audience: Sponsors, team executives, investors
-- ─────────────────────────────────────────────────────────────────────────────
WITH last_race_con AS (
    SELECT r.year, MAX(cs.raceId) AS last_raceId
    FROM constructor_standings cs
    JOIN races r ON cs.raceId = r.raceId
    GROUP BY r.year
)
SELECT
    r.year,
    c.name                  AS Constructor,
    c.nationality           AS ConNationality,
    cs.points               AS SeasonPoints,
    cs.wins                 AS SeasonWins,
    cs.position             AS FinalPosition
FROM constructor_standings cs
JOIN last_race_con lrc ON cs.raceId = lrc.last_raceId
JOIN races r           ON cs.raceId = r.raceId
JOIN constructors c    ON cs.constructorId = c.constructorId
ORDER BY r.year, cs.position;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 4: DNF (Did Not Finish) Rate by Year — Reliability Trend
-- Why: Measures how F1 engineering reliability has improved over 70 years.
--      Key for technical teams and manufacturers.
-- ─────────────────────────────────────────────────────────────────────────────
SELECT
    ra.year,
    COUNT(r.resultId)                                           AS TotalStarts,
    SUM(1 - r.finished)                                        AS DNFs,
    ROUND(SUM(1 - r.finished) * 100.0 / COUNT(r.resultId), 1) AS DNFRatePct,
    SUM(CASE WHEN s.status_category = 'Mechanical Failure'
             THEN 1 ELSE 0 END)                                AS MechFailures,
    SUM(CASE WHEN s.status_category = 'Accident'
             THEN 1 ELSE 0 END)                                AS Accidents
FROM results r
JOIN races  ra ON r.raceId   = ra.raceId
JOIN status s  ON r.statusId = s.statusId
GROUP BY ra.year
ORDER BY ra.year;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 5: Qualifying → Race Outcome Conversion (Pole Power)
-- Why: Quantifies how much pole position still determines the winner.
--      Key for team strategy departments.
-- ─────────────────────────────────────────────────────────────────────────────
SELECT
    ra.year,
    COUNT(q.qualifyId)                                          AS RacesWithQuali,
    SUM(CASE WHEN q.driverId = r.driverId THEN 1 ELSE 0 END)   AS PoleWins,
    ROUND(SUM(CASE WHEN q.driverId = r.driverId THEN 1.0 ELSE 0 END)
          / COUNT(q.qualifyId) * 100, 1)                        AS PoleWinRatePct
FROM qualifying q
JOIN results  r  ON q.raceId = r.raceId AND r.positionOrder = 1
JOIN races    ra ON q.raceId = ra.raceId
WHERE q.position = 1
GROUP BY ra.year
ORDER BY ra.year;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 6: Average Pit Stop Duration by Season (Strategy Efficiency)
-- Why: Teams spend millions optimising pit stop speed. This tracks the industry
--      benchmark and each team's improvement over time.
-- Audience: Technical directors, sponsors
-- ─────────────────────────────────────────────────────────────────────────────
SELECT
    ra.year,
    COUNT(ps.raceId)                    AS TotalPitStops,
    ROUND(AVG(ps.duration), 2)          AS AvgDurationSec,
    ROUND(MIN(ps.duration), 2)          AS FastestStop,
    ROUND(MAX(ps.duration), 2)          AS SlowestStop,
    ROUND(STDEV(ps.duration), 2)        AS StdDevDuration
FROM pit_stops ps
JOIN races ra ON ps.raceId = ra.raceId
WHERE ps.duration_valid = 1
GROUP BY ra.year
ORDER BY ra.year;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 7: Top Constructor Performance per Season (Sponsor Value Index)
-- Why: Sponsors evaluate teams by visibility (race entries), wins, podiums, and
--      points. This query provides that multi-metric view per season.
-- Audience: Sponsors, marketing teams
-- ─────────────────────────────────────────────────────────────────────────────
SELECT
    ra.year,
    c.name                                                  AS Constructor,
    COUNT(r.resultId)                                       AS RaceEntries,
    SUM(r.points)                                           AS SeasonPoints,
    COUNT(CASE WHEN r.positionOrder = 1 THEN 1 END)         AS Wins,
    COUNT(CASE WHEN r.positionOrder <= 3 THEN 1 END)        AS Podiums,
    COUNT(CASE WHEN r.grid = 1 THEN 1 END)                  AS Poles,
    ROUND(SUM(r.points) / NULLIF(COUNT(r.resultId), 0), 2) AS AvgPtsPerEntry,
    ROUND(COUNT(CASE WHEN r.positionOrder = 1 THEN 1.0 END)
          / NULLIF(COUNT(r.resultId), 0) * 100, 1)         AS WinRatePct
FROM results r
JOIN races        ra ON r.raceId        = ra.raceId
JOIN constructors c  ON r.constructorId = c.constructorId
GROUP BY ra.year, c.constructorId, c.name
ORDER BY ra.year, SeasonPoints DESC;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 8: Circuit Win Rate by Nationality (Home Advantage)
-- Why: Does racing in your home country give a statistical edge?
-- Audience: Analysts, media, broadcasters
-- ─────────────────────────────────────────────────────────────────────────────
SELECT
    d.nationality                                               AS DriverNationality,
    ci.country                                                  AS CircuitCountry,
    COUNT(r.resultId)                                          AS RacesEntered,
    SUM(CASE WHEN r.positionOrder = 1 THEN 1 ELSE 0 END)      AS Wins,
    ROUND(SUM(CASE WHEN r.positionOrder = 1 THEN 1.0 ELSE 0 END)
          / COUNT(r.resultId) * 100, 2)                        AS WinRatePct,
    ROUND(AVG(CAST(r.points AS FLOAT)), 2)                     AS AvgPoints,
    CASE WHEN d.nationality = ci.country THEN 'Home' ELSE 'Away' END AS RaceType
FROM results r
JOIN races        ra ON r.raceId   = ra.raceId
JOIN circuits     ci ON ra.circuitId = ci.circuitId
JOIN drivers      d  ON r.driverId = d.driverId
GROUP BY d.nationality, ci.country,
         CASE WHEN d.nationality = ci.country THEN 'Home' ELSE 'Away' END
HAVING COUNT(r.resultId) >= 5
ORDER BY RaceType, WinRatePct DESC;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 9: Fastest Lap Records by Circuit
-- Why: Tracks engineering performance benchmarks per venue.
--      Useful for race simulation and car setup.
-- Audience: Engineering teams, analysts
-- ─────────────────────────────────────────────────────────────────────────────
SELECT
    ci.name                             AS Circuit,
    ci.country                          AS Country,
    ra.year                             AS RecordYear,
    d.full_name                         AS RecordHolder,
    c.name                              AS Constructor,
    MIN(lt.milliseconds) / 1000.0       AS FastestLapSec,
    MIN(lt.milliseconds)                AS FastestLapMs
FROM lap_times lt
JOIN races        ra ON lt.raceId   = ra.raceId
JOIN circuits     ci ON ra.circuitId = ci.circuitId
JOIN drivers      d  ON lt.driverId = d.driverId
JOIN results      r  ON lt.raceId   = r.raceId AND lt.driverId = r.driverId
JOIN constructors c  ON r.constructorId = c.constructorId
WHERE lt.milliseconds = (
    SELECT MIN(lt2.milliseconds)
    FROM lap_times lt2
    JOIN races ra2 ON lt2.raceId = ra2.raceId
    WHERE ra2.circuitId = ra.circuitId
)
GROUP BY ci.name, ci.country, ra.year, d.full_name, c.name
ORDER BY FastestLapSec;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 10: Driver Consistency Score (podium rate, points consistency)
-- Why: A driver who consistently finishes in points is more valuable to sponsors
--      than one with erratic peaks. This score quantifies consistency.
-- Audience: Team managers, sponsors
-- ─────────────────────────────────────────────────────────────────────────────
SELECT
    d.full_name                                                         AS Driver,
    d.nationality,
    COUNT(r.resultId)                                                   AS Races,
    ROUND(AVG(CAST(r.points AS FLOAT)), 2)                             AS AvgPoints,
    ROUND(AVG(CAST(ISNULL(r.position, 25) AS FLOAT)), 1)               AS AvgFinishPos,
    COUNT(CASE WHEN r.positionOrder <= 10 THEN 1 END) * 100.0
        / COUNT(r.resultId)                                             AS Top10FinishPct,
    COUNT(CASE WHEN r.positionOrder <= 3 THEN 1 END) * 100.0
        / COUNT(r.resultId)                                             AS PodiumRatePct,
    COUNT(CASE WHEN r.finished = 0 THEN 1 END) * 100.0
        / COUNT(r.resultId)                                             AS DNFRatePct,
    -- Consistency score: high points, high finish rate, low DNF = good
    ROUND(
        (COUNT(CASE WHEN r.positionOrder <= 10 THEN 1 END) * 100.0 / COUNT(r.resultId))
        - (COUNT(CASE WHEN r.finished = 0 THEN 1 END) * 100.0 / COUNT(r.resultId))
    , 1)                                                                AS ConsistencyScore
FROM results r
JOIN drivers d ON r.driverId = d.driverId
GROUP BY d.driverId, d.full_name, d.nationality
HAVING COUNT(r.resultId) >= 50   -- minimum 50 races for meaningful stats
ORDER BY ConsistencyScore DESC;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 11: Season Competitiveness Index (points spread between 1st and 10th)
-- Why: Measures whether a season was a one-team domination or a close battle.
--      Key for broadcasting and commercial value of seasons.
-- Audience: Executives, broadcast partners
-- ─────────────────────────────────────────────────────────────────────────────
WITH season_pts AS (
    SELECT
        ra.year,
        ds.driverId,
        ds.points,
        ds.position
    FROM driver_standings ds
    JOIN races ra ON ds.raceId = ra.raceId
    WHERE ds.raceId IN (
        SELECT MAX(raceId) FROM driver_standings
        JOIN races ON driver_standings.raceId = races.raceId
        GROUP BY races.year
    )
)
SELECT
    year,
    MAX(CASE WHEN position = 1  THEN points END)  AS P1Points,
    MAX(CASE WHEN position = 2  THEN points END)  AS P2Points,
    MAX(CASE WHEN position = 5  THEN points END)  AS P5Points,
    MAX(CASE WHEN position = 10 THEN points END)  AS P10Points,
    MAX(CASE WHEN position = 1  THEN points END)
        - MAX(CASE WHEN position = 2  THEN points END)  AS TitleMargin,
    MAX(CASE WHEN position = 1  THEN points END)
        - MAX(CASE WHEN position = 10 THEN points END)  AS TopToMidSpread,
    CASE
        WHEN (MAX(CASE WHEN position = 1 THEN points END)
              - MAX(CASE WHEN position = 2 THEN points END)) <= 10
        THEN 'Very Close'
        WHEN (MAX(CASE WHEN position = 1 THEN points END)
              - MAX(CASE WHEN position = 2 THEN points END)) <= 30
        THEN 'Competitive'
        ELSE 'Dominant'
    END AS CompetitivenessLabel
FROM season_pts
GROUP BY year
ORDER BY year;
GO

-- ─────────────────────────────────────────────────────────────────────────────
-- KPI 12: Nationality Representation Over Decades
-- Why: Tracks the globalisation of F1 as a sport. Important for new market
--      development and broadcast rights negotiations.
-- Audience: Commercial rights holders, FIA, executives
-- ─────────────────────────────────────────────────────────────────────────────
SELECT
    ra.decade,
    d.nationality,
    COUNT(DISTINCT d.driverId)                          AS UniqueDrivers,
    COUNT(r.resultId)                                   AS RaceEntries,
    SUM(r.points)                                       AS TotalPoints,
    COUNT(CASE WHEN r.positionOrder = 1 THEN 1 END)     AS Wins
FROM results r
JOIN races   ra ON r.raceId   = ra.raceId
JOIN drivers d  ON r.driverId = d.driverId
GROUP BY ra.decade, d.nationality
ORDER BY ra.decade, TotalPoints DESC;
GO
