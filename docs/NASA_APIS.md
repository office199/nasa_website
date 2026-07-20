# NASA Public APIs — Complete Reference

Everything you can use from NASA's official open-data ecosystem on your own website.
All endpoints are free and (unless noted) CORS-enabled, so they can be called directly
from browser JavaScript.

## Authentication & Rate Limits

| Key | Limit | How to get |
| --- | --- | --- |
| `DEMO_KEY` | 30 req/IP/hour, 50 req/IP/day | Built-in, for testing only |
| Your own key | 1,000 req/hour | Free signup at <https://api.nasa.gov> |

Pass the key as a query param: `?api_key=YOUR_KEY`.
Every response includes `X-RateLimit-Limit` / `X-RateLimit-Remaining` headers.

> ⚠️ **Archived services (per the official api.nasa.gov notice):**
> - **Earth imagery API** — archived → replaced by **Earthdata GIBS** (see below).
> - **Mars Rover Photos API** — archived (unmaintained; may stop working).
> - **InSight Mars Weather** — retired (InSight mission ended Dec 2022).

---

## A. api.nasa.gov APIs (base: `https://api.nasa.gov`, needs `api_key`)

### 1. APOD — Astronomy Picture of the Day
`GET /planetary/apod`

| Param | Type | Description |
| --- | --- | --- |
| `date` | YYYY-MM-DD | Picture for a specific date (default: today) |
| `start_date` / `end_date` | YYYY-MM-DD | Date range (mutually exclusive with `date`) |
| `count` | int | N random pictures |
| `thumbs` | bool | Return video thumbnail URL |

Example: `https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY`

### 2. Asteroids NeoWs — Near Earth Object Web Service
| Endpoint | Purpose |
| --- | --- |
| `GET /neo/rest/v1/feed?start_date=&end_date=` | Asteroids by closest-approach date (max 7-day window) |
| `GET /neo/rest/v1/neo/{asteroid_id}` | Lookup one asteroid by JPL SPK-ID |
| `GET /neo/rest/v1/neo/browse` | Page through the whole dataset |

Returns diameter estimates, miss distance, velocity, and `is_potentially_hazardous_asteroid`.

### 3. DONKI — Space Weather Database (Notifications, Knowledge, Information)
All under `GET /DONKI/{service}` with `startDate`/`endDate` (default: last 30 days; notifications: last 7):

| Service | Data |
| --- | --- |
| `CME` | Coronal Mass Ejections |
| `CMEAnalysis` | CME analysis runs (speed, half-angle, catalog) |
| `GST` | Geomagnetic storms |
| `IPS` | Interplanetary shocks (`location`, `catalog` params) |
| `FLR` | Solar flares |
| `SEP` | Solar energetic particle events |
| `MPC` | Magnetopause crossings |
| `RBE` | Radiation belt enhancements |
| `HSS` | High speed streams |
| `WSAEnlilSimulations` | WSA+ENLIL heliospheric simulations |
| `notifications` | Human-readable alerts (`type=all\|FLR\|SEP\|CME\|IPS\|MPC\|GST\|RBE\|report`) |

Example: `https://api.nasa.gov/DONKI/FLR?startDate=2026-07-01&endDate=2026-07-20&api_key=DEMO_KEY`

### 4. EPIC — Earth Polychromatic Imaging Camera (full-disc Earth photos from DSCOVR)
| Endpoint | Purpose |
| --- | --- |
| `GET /EPIC/api/natural` | Latest natural-color images (array) |
| `GET /EPIC/api/enhanced` | Latest enhanced-color images |
| `GET /EPIC/api/natural/date/YYYY-MM-DD` | Images for a date |
| `GET /EPIC/api/natural/all` | List of available dates |
| `GET /EPIC/api/natural/available` | Available dates |

Build the image binary URL yourself:
`https://api.nasa.gov/EPIC/archive/natural/{YYYY}/{MM}/{DD}/png/{image_name}.png?api_key=KEY`

### 5. Mars Rover Photos ⚠️ archived
`GET /mars-photos/api/v1/rovers/{rover}/photos?sol={n}&camera={cam}&page={n}`
(`earth_date=YYYY-MM-DD` also supported; rovers: `curiosity`, `opportunity`, `spirit`, `perseverance`).
Also: `GET /mars-photos/api/v1/manifests/{rover}` for mission manifests.

### 6. Earth (Landsat) ⚠️ archived → use GIBS (section B.5)

### 7. TechTransfer — NASA patents & software you can license
| Endpoint | Purpose |
| --- | --- |
| `GET /techtransfer/patent/?{keyword}` | Patent portfolio |
| `GET /techtransfer/patent_issued/?{keyword}` | Issued patents |
| `GET /techtransfer/software/?{keyword}` | Software releases |

### 8. TechPort — NASA technology project portfolio
`GET https://api.nasa.gov/techport/api/projects?updatedSince=YYYY-MM-DD&api_key=KEY`
`GET https://api.nasa.gov/techport/api/projects/{id}?api_key=KEY`

---

## B. Companion NASA APIs (no api key needed)

### 1. NASA Image & Video Library — everything on images.nasa.gov
`GET https://images-api.nasa.gov/search?q={query}&media_type=image,video,audio&page=1&page_size=100&year_start=1920&year_end=2026&center=JPL`
Metadata JSON per asset: `GET https://images-api.nasa.gov/asset/{nasa_id}`

### 2. EONET — Earth Observatory Natural Event Tracker (wildfires, storms, volcanoes, ice)
| Endpoint | Purpose |
| --- | --- |
| `GET https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=20` | Current natural events w/ coordinates |
| `GET https://eonet.gsfc.nasa.gov/api/v3/events/{id}` | One event + full geometry track |
| `GET https://eonet.gsfc.nasa.gov/api/v3/categories` | Category list |

### 3. Exoplanet Archive (TAP SQL)
`GET https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+pl_name,disc_year+from+ps+where+disc_year>=2024&format=json`
Tables: `ps` (Planetary Systems), `pscomppars` (composite parameters), `keplernames`…
Docs: <https://exoplanetarchive.ipac.caltech.edu/docs/TAP/usingTAP.html>

### 4. JPL SSD/CNEOS — Solar System Dynamics (base: `https://ssd-api.jpl.nasa.gov`)
| Endpoint | Data |
| --- | --- |
| `/cad.api` | Asteroid/comet **close approaches** (`date-min`, `date-max`, `dist-max`, `body`, `limit`, `sort`) |
| `/fireball.api` | Fireball/bolide atmospheric impacts from US Gov sensors |
| `/sentry.api` | NEO Earth-impact **risk assessment** |
| `/nhats.api` | Human-accessible NEOs |
| `/scout.api` | Near-real-time NEO confirmation results |
| `/sbdb.api?sstr={name}` | Small-Body Database lookup (orbits, physical params) |
| `https://ssd.jpl.nasa.gov/api/horizons.api` | **Horizons** ephemerides for planets/moons |
Docs: <https://ssd-api.jpl.nasa.gov/>

### 5. GIBS — Global Imagery Browse Services (satellite map tiles; replaces the old Earth API)
- WMTS tiles: `https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/{layer}/default/{YYYY-MM-DD}/{tileMatrixSet}/{z}/{y}/{x}.jpg`
- One-shot world snapshot: `GET https://wvs.earthdata.nasa.gov/api/v1/snapshot?REQUEST=GetSnapshot&LAYERS=VIIRS_SNPP_CorrectedReflectance_TrueColor&CRS=EPSG:4326&TIME=2026-07-19&BBOX=-90,-180,90,180&FORMAT=image/jpeg&WIDTH=1920&HEIGHT=1080`
- Layer catalog: `https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/1.0.0/WMTSCapabilities.xml`
(500+ layers: true color, fires, sea ice, night lights…)

### 6. POWER — Prediction Of Worldwide Energy Resources (solar/meteorology by lat-lon)
`GET https://power.larc.nasa.gov/api/temporal/daily/point?parameters=ALLSKY_SFC_SW_DWN,T2M&community=RE&longitude=-95&latitude=30&start=20260101&end=20260131&format=JSON`

### 7. Earthdata CMR — Common Metadata Repository (search every NASA Earth dataset)
`GET https://cmr.earthdata.nasa.gov/search/granules.json?short_name=MODIS_Terra&page_size=10`

### 8. Satellite Situation Center (SSCWeb) — spacecraft positions
REST/JSON: `https://sscweb.gsfc.nasa.gov/WS/sscr/2/locations/{satellite}/{timeRange}/{coordinateSystem}`
Docs: <https://sscweb.gsfc.nasa.gov/WebServices/REST/json/>

### 9. OSDR — Open Science Data Repository (space biology, formerly GeneLab)
| Endpoint | Purpose |
| --- | --- |
| `GET https://osdr.nasa.gov/osdr/data/osd/files/{id}` | Study data files (e.g. `87`, or `137.1,86-87`) |
| `GET https://osdr.nasa.gov/osdr/data/osd/meta/{id}` | Study metadata |
| `GET https://osdr.nasa.gov/geode-py/ws/api/studies` | Search all studies |

### 10. nasa.gov news feeds (no key, what this repo already uses)
| Feed | URL |
| --- | --- |
| Breaking news RSS | `https://www.nasa.gov/rss/dyn/breaking_news.rss` |
| Image of the Day | `https://www.nasa.gov/feeds/iotd-feed/` |
| All releases JSON (Drupal) | `https://www.nasa.gov/wp-json/` via site search APIs |

### 11. Open Data Portal (data.nasa.gov, Socrata)
`GET https://data.nasa.gov/resource/{dataset_id}.json` — 25,000+ datasets.

### 12. FIRMS — Fire Information for Resource Management (active fires CSV/JSON, free MAP_KEY)
`https://firms.modaps.eosdis.nasa.gov/api/area/csv/{MAP_KEY}/VIIRS_SNPP_NRT/world/1`

---

## Quick map: API → website feature

| Feature on your site | Use |
| --- | --- |
| Daily space photo hero | APOD |
| News page | nasa.gov RSS (already implemented) |
| "Asteroids near Earth this week" widget | NeoWs feed or CNEOS CAD |
| Live Earth-from-space section | EPIC |
| World satellite imagery backgrounds | GIBS snapshot |
| Wildfire/storm map | EONET (+ GIBS fires layer) |
| Space weather ticker | DONKI notifications + FLR/GST |
| Media gallery/search | NASA Image & Video Library |
| Exoplanet database page | Exoplanet Archive TAP |
| Launch/mission research | TechPort, OSDR |

### 13. TLE — Two-Line Element sets (satellite tracking)
`GET https://tle.ivanstanojevic.me/api/tle?search={name}`
`GET https://tle.ivanstanojevic.me/api/tle/{satellite_number}`

Lists orbital parameters for all earth-orbiting objects. Updated daily from CelesTrak.
No key required. CORS-enabled. Useful for satellite-tracking pages.

### 14. Vesta / Moon / Mars Trek WMTS — Planetary map tiles
WMTS tiles for high-res imagery of Mars, Moon, and asteroid Vesta.
- Mars: `https://api.nasa.gov/mars-wmts/catalog/{layer}/1.0.0/default/default028mm/{z}/{y}/{x}.jpg`
- Moon: `https://api.nasa.gov/moon-wmts/catalog/{layer}/...`
- Vesta: `https://api.nasa.gov/vesta-wmts/catalog/{layer}/...`

Consumable by Leaflet, OpenLayers, ArcGIS, QGIS. No key required.
Browseable at <https://trek.nasa.gov/>.

### 15. NASA STI / NTRS — Scientific & Technical Information
`POST https://ntrs.nasa.gov/api/citations/search` (JSON body)
`GET https://ntrs.nasa.gov/api/citations/{id}`
`GET https://ntrs.nasa.gov/api/citations/{id}/downloads`

600,000+ NASA publications: research reports, conference papers, journal articles,
patents, images, videos. Free, no key required. CORS-enabled.
Docs: <https://sti.nasa.gov/docs/STI_Open_API_Documentation_20210426.pdf>

### 16. NASA Spinoff — Technologies that came to Earth from space
`GET https://api.nasa.gov/techtransfer/spinoff/?{keyword}`

Database of NASA technologies that have been commercialized for everyday use.
Requires api_key. Part of TechTransfer.

---

A ready-to-use typed client for the most useful of these lives in
`src/services/nasaApi.ts`, and a live demo page at the `/explore` route.
