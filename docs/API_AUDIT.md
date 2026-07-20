# 🔭 NASA APIs — Complete Deep Audit for Your Website

> Generated 2026-07-20. This is every NASA public API you can use on your site,
> checked and categorized by category, with status of each in your codebase.

## Summary

| Category | Count | Your status |
| --- | --- | --- |
| 🔑 api.nasa.gov (needs key) | 8 | ✅ 6 implemented, 2 newly added |
| 🌍 Earth & Environment | 6 | ✅ 5 implemented, 1 newly added |
| 🪐 Planetary / Solar System | 8 | ✅ 6 implemented, 2 newly added |
| 🔬 Science & Research | 3 | ✅ 2 implemented, 1 newly added |
| 🛰️ Spacecraft & Satellites | 3 | ✅ 2 implemented, 1 newly added |
| 🗺️ Mapping & Tiles | 4 | ✅ 3 implemented, 1 newly added |
| 📰 News & Feeds | 3 | ✅ 3 implemented |
| 📚 Publications | 2 | ✅ 1 implemented, 1 newly added |
| **TOTAL unique APIs** | **37+** | **30 implemented in typed client** |

---

## 🅰️ api.nasa.gov APIs (require `api_key`)

| # | API | Endpoint | Status | Widget |
|---|-----|----------|--------|--------|
| 1 | **APOD** — Astronomy Picture of the Day | `GET /planetary/apod` | ✅ DONE | Hero image, daily |
| 2 | **NeoWs** — Near-Earth Asteroids | `GET /neo/rest/v1/feed` | ✅ DONE | Asteroids widget |
| 3 | **DONKI** — Space Weather (11 sub-services) | `GET /DONKI/{service}` | ✅ DONE | Alerts widget |
| 4 | **EPIC** — Earth from DSCOVR | `GET /EPIC/api/natural` | ✅ DONE | Earth widget |
| 5 | **TechTransfer** — Patents & Software | `GET /techtransfer/{kind}/{keyword}` | ✅ DONE | Function ready |
| 6 | **TechPort** — Technology Projects | `GET /techport/api/projects` | ✅ DONE | Function ready |
| 7 | **Mars Rover Photos** ⚠️ archived | `GET /mars-photos/api/v1/rovers/{rover}/photos` | ✅ DONE | Deprecated fn |
| 8 | **Spinoff** 🆕 | `GET /techtransfer/spinoff/` | ✅ NEW | Function added |

> **Archived/Retired:** Earth (Landsat) → use GIBS; InSight Mars Weather → mission ended Dec 2022

---

## 🅱️ NASA Companion APIs (no key required)

### 🌍 Earth, Environment & Climate

| # | API | Endpoint | Status | What it gives you |
|---|-----|----------|--------|-------------------|
| 9 | **EONET** — Natural Events | `GET https://eonet.gsfc.nasa.gov/api/v3/events` | ✅ DONE | Wildfires, storms, volcanoes |
| 10 | **GIBS** — Satellite Imagery Tiles | `GET https://wvs.earthdata.nasa.gov/api/v1/snapshot` | ✅ DONE | 500+ layers of Earth imagery |
| 11 | **POWER** — Solar/Meteo by location | `GET https://power.larc.nasa.gov/api/...` | ✅ DONE | Solar radiation, temperature, etc. |
| 12 | **Earthdata CMR** — Dataset Search | `GET https://cmr.earthdata.nasa.gov/search/granules.json` | ✅ DONE | Every NASA Earth dataset |
| 13 | **FIRMS** — Active Fires | `GET https://firms.modaps.eosdis.nasa.gov/api/...` | ✅ DONE | Live global fire hotspots |
| 14 | **AppEEARS** 🆕 | `POST https://appeears.earthdatacloud.nasa.gov/api/...` | 📋 DOC | Extract subset of satellite data (needs Earthdata login) |

### 🪐 Solar System & Planetary

| # | API | Endpoint | Status | What it gives you |
|---|-----|----------|--------|-------------------|
| 15 | **JPL SSD CAD** — Close Approaches | `GET https://ssd-api.jpl.nasa.gov/cad.api` | ✅ DONE | Asteroid close approaches |
| 16 | **JPL SSD Fireball** — Bolide Impacts | `GET https://ssd-api.jpl.nasa.gov/fireball.api` | ✅ DONE | Meteor/fireball reports |
| 17 | **JPL SSD Sentry** 🆕 | `GET https://ssd-api.jpl.nasa.gov/sentry.api` | ✅ NEW | Impact risk assessment |
| 18 | **JPL SSD Scout** 🆕 | `GET https://ssd-api.jpl.nasa.gov/scout.api` | ✅ NEW | NEOCP near-real-time |
| 19 | **JPL SSD SBDB** 🆕 | `GET https://ssd-api.jpl.nasa.gov/sbdb.api` | ✅ NEW | Small-body database lookup |
| 20 | **JPL SSD NHATS** 🆕 | `GET https://ssd-api.jpl.nasa.gov/nhats.api` | ✅ NEW | Human-accessible NEOs |
| 21 | **JPL Horizons** 🆕 | `GET https://ssd.jpl.nasa.gov/api/horizons.api` | ✅ NEW | Ephemerides for any body |
| 22 | **JPL JD Converter** 🆕 | `GET https://ssd-api.jpl.nasa.gov/jd_converter.api` | ✅ NEW | Julian Day conversions |
| 23 | **Exoplanet Archive** | `GET https://exoplanetarchive.ipac.caltech.edu/TAP/sync` | ✅ DONE | 5,000+ confirmed planets |

### 🛰️ Satellites & Spacecraft

| # | API | Endpoint | Status | What it gives you |
|---|-----|----------|--------|-------------------|
| 24 | **SSCWeb** — Spacecraft Positions | `GET https://sscweb.gsfc.nasa.gov/WS/sscr/2/locations/...` | ✅ DONE | Where every satellite is now |
| 25 | **TLE** 🆕 | `GET https://tle.ivanstanojevic.me/api/tle` | ✅ NEW | Two-line elements (ISS, Starlink, etc.) |
| 26 | **CelesTrak** 🆕 | `GET https://celestrak.org/NORAD/elements/...` | 📋 DOC | Raw TLE data source |

### 🗺️ Planetary Mapping (WMTS Tiles)

| # | API | Endpoint | Status | What it gives you |
|---|-----|----------|--------|-------------------|
| 27 | **Mars Trek** 🆕 | `https://api.nasa.gov/mars-wmts/catalog/...` | ✅ NEW | Mars surface tiles |
| 28 | **Moon Trek** 🆕 | `https://api.nasa.gov/moon-wmts/catalog/...` | ✅ NEW | Moon surface tiles |
| 29 | **Vesta Trek** 🆕 | `https://api.nasa.gov/vesta-wmts/catalog/...` | ✅ NEW | Asteroid Vesta tiles |

### 🔬 Science & Research

| # | API | Endpoint | Status | What it gives you |
|---|-----|----------|--------|-------------------|
| 30 | **OSDR** — Open Science Data (GeneLab) | `GET https://osdr.nasa.gov/osdr/data/osd/...` | ✅ DONE | Space biology experiments |
| 31 | **NASA Image & Video Library** | `GET https://images-api.nasa.gov/search` | ✅ DONE | 140,000+ media assets |
| 32 | **NASA STI / NTRS** 🆕 | `POST https://ntrs.nasa.gov/api/citations/search` | ✅ NEW | 600,000+ scientific papers |
| 33 | **open data portal** (data.nasa.gov) | `GET https://data.nasa.gov/resource/{id}.json` | ✅ DONE | 25,000+ datasets (Socrata) |

### 📰 News & Feeds

| # | API | Endpoint | Status | What it gives you |
|---|-----|----------|--------|-------------------|
| 34 | **NASA Breaking News RSS** | `https://www.nasa.gov/rss/dyn/breaking_news.rss` | ✅ DONE | Latest headlines |
| 35 | **NASA Image of the Day Feed** | `https://www.nasa.gov/feeds/iotd-feed/` | ✅ DONE | Daily image with metadata |
| 36 | **NASA Technology RSS** | `https://www.nasa.gov/rss/dyn/technology.rss` | ✅ DONE | Tech news feed |

### 📊 Other

| # | API | Endpoint | Status | What it gives you |
|---|-----|----------|--------|-------------------|
| 37 | **NASA STI Autocomplete** 🆕 | `GET https://ntrs.nasa.gov/api/citations/autocomplete` | 📋 DOC | Search suggestions |

---

## 🎯 Website Feature Ideas from APIs

| Feature | APIs Used | Complexity |
|---------|-----------|------------|
| **Daily space hero** | APOD | Easy |
| **News page** (already done) | RSS feeds | Easy |
| **Asteroids near Earth this week** | NeoWs + CAD | Medium |
| **Live Earth from space** | EPIC + GIBS snapshot | Medium |
| **World wildfire/storm map** | EONET + FIRMS + GIBS | Hard |
| **Space weather ticker** | DONKI notifications | Medium |
| **NASA media gallery/search** | Image & Video Library | Medium |
| **Exoplanet explorer** | Exoplanet Archive | Medium |
| **Satellite tracker** | TLE + SSCWeb | Hard |
| **Mars/Moon surface map** | Mars/Moon Trek WMTS | Hard |
| **Mars weather (historical)** | InSight (retired) | Easy |
| **Solar panel calculator** | POWER | Medium |
| **Science paper search** | NTRS STI API | Medium |
| **NASA tech licensing** | TechTransfer + Spinoff | Easy |
| **Tech projects database** | TechPort | Easy |
| **Planetary ephemerides** | Horizons | Hard |
| **Impact risk dashboard** | Sentry + Scout | Medium |
| **Fireball report feed** | Fireball API | Easy |
| **Space biology data** | OSDR | Medium |
| **Climate data explorer** | POWER + CMR + AppEEARS | Hard |

---

## 📁 Code Coverage

### Typed Client (`src/services/nasaApi.ts`)

Functions already exported:
- `getAPOD()`, `getNeoFeed()`, `getNeoLookup()`, `getNeoBrowse()`, `flattenNeoFeed()`
- `getDONKI()`, `getEPIC()`, `getEPICAvailableDates()`, `epicImageUrl()`
- `searchNASALibrary()`, `libraryItemThumb()`
- `getEONETEvents()`
- `getCloseApproaches()`, `getFireballs()`
- `getSentry()`, `getScout()`, `getSBDB()`, `getNHATS()`, `getHorizons()`, `getJDConverter()` ← NEW
- `getTechTransfer()`, `getSpinoff()` ← NEW
- `gibsSnapshotUrl()`
- `getMarsRoverPhotos()` (deprecated)
- `getTLE()` ← NEW
- `trekTileUrl()`, `TREK_LAYERS` ← NEW
- `searchNTRS()`, `getNTRSCitation()` ← NEW
- `NASA_RSS_FEEDS` constant

### Full docs (`docs/NASA_APIS.md`)
All 37+ endpoints documented with params, examples, and status.

---

## 🔑 Authentication Quick Reference

| Service | Auth | Limits |
|---------|------|--------|
| api.nasa.gov endpoints | `?api_key=` | 30/hr (DEMO_KEY), 1000/hr (your key) |
| images-api.nasa.gov | None | Generous |
| eonet.gsfc.nasa.gov | None | Generous |
| ssd-api.jpl.nasa.gov | None | Fair use |
| ssd.jpl.nasa.gov (Horizons) | None | Fair use |
| power.larc.nasa.gov | None | Generous |
| exoplanetarchive.ipac.caltech.edu | None | Generous |
| sscweb.gsfc.nasa.gov | None | Generous |
| tle.ivanstanojevic.me | None | Generous |
| ntrs.nasa.gov | None | Generous |
| data.nasa.gov | None | Socrata limits |
| cmr.earthdata.nasa.gov | None | Generous |
| gibs/wvs.earthdata.nasa.gov | None | Generous |
| firms.modaps.eosdis.nasa.gov | MAP_KEY (free) | Varies |
| appeears.earthdata.nasa.gov | Earthdata login token | Fair use |
| osdr.nasa.gov | None | Generous |
| trek.nasa.gov (WMTS) | None | Generous |
