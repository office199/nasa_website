/**
 * NASA Open APIs client
 * Catalog & docs: https://api.nasa.gov  (full reference in docs/NASA_APIS.md)
 *
 * Auth: every api.nasa.gov endpoint takes `api_key`.
 *  - DEMO_KEY works out of the box (30 req/hr, 50 req/day per IP)
 *  - Create `.env` with VITE_NASA_API_KEY=<your key> for 1,000 req/hr
 *    (free at https://api.nasa.gov)
 */

const NASA_BASE = 'https://api.nasa.gov';
const IMAGES_BASE = 'https://images-api.nasa.gov';
const EONET_BASE = 'https://eonet.gsfc.nasa.gov/api/v3';
const SSD_BASE = 'https://ssd-api.jpl.nasa.gov';
const TLE_BASE = 'https://tle.ivanstanojevic.me/api';
const NTRS_BASE = 'https://ntrs.nasa.gov/api';

export const NASA_API_KEY: string =
  (import.meta.env.VITE_NASA_API_KEY as string | undefined)?.trim() || 'DEMO_KEY';

/* ---------------------------------------------------------------- helpers */

type Params = Record<string, string | number | boolean | undefined>;

function qs(params: Params = {}): string {
  const search = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== '') search.set(k, String(v));
  }
  const s = search.toString();
  return s ? `?${s}` : '';
}

function withKey(params: Params = {}): string {
  return qs({ ...params, api_key: NASA_API_KEY });
}

async function apiFetch<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`NASA API error ${res.status} for ${url}: ${body.slice(0, 200)}`);
  }
  return (await res.json()) as T;
}

export function today(offsetDays = 0): string {
  return new Date(Date.now() + offsetDays * 86400000).toISOString().slice(0, 10);
}

/* ------------------------------------------------------------------- APOD */

export interface APOD {
  date: string;
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  service_version?: string;
  thumbnail_url?: string;
  copyright?: string;
}

/** Get the Astronomy Picture of the Day. A range or `count` returns an array. */
export function getAPOD(opts: {
  date?: string;
  startDate?: string;
  endDate?: string;
  count?: number;
  thumbs?: boolean;
} = {}): Promise<APOD | APOD[]> {
  return apiFetch(
    `${NASA_BASE}/planetary/apod${withKey({
      date: opts.date,
      start_date: opts.startDate,
      end_date: opts.endDate,
      count: opts.count,
      thumbs: opts.thumbs,
    })}`,
  );
}

/* ------------------------------------------------------------------ NeoWs */

export interface NeoCloseApproach {
  close_approach_date: string;
  close_approach_date_full: string;
  relative_velocity: { kilometers_per_second: string; kilometers_per_hour: string };
  miss_distance: { astronomical: string; lunar: string; kilometers: string; miles: string };
  orbiting_body: string;
}

export interface NearEarthObject {
  id: string;
  neo_reference_id: string;
  name: string;
  nasa_jpl_url: string;
  absolute_magnitude_h: number;
  estimated_diameter: {
    kilometers: { estimated_diameter_min: number; estimated_diameter_max: number };
  };
  is_potentially_hazardous_asteroid: boolean;
  close_approach_data: NeoCloseApproach[];
  is_sentry_object: boolean;
}

export interface NeoFeedResponse {
  element_count: number;
  near_earth_objects: Record<string, NearEarthObject[]>;
}

/** Asteroids with closest approach between two dates (max 7-day window). */
export function getNeoFeed(startDate: string, endDate?: string): Promise<NeoFeedResponse> {
  return apiFetch(
    `${NASA_BASE}/neo/rest/v1/feed${withKey({ start_date: startDate, end_date: endDate })}`,
  );
}

/** Flatten a NeoWs feed into a date-sorted list. */
export function flattenNeoFeed(feed: NeoFeedResponse): NearEarthObject[] {
  return Object.entries(feed.near_earth_objects)
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([, list]) => list);
}

export function getNeoLookup(asteroidId: string | number): Promise<NearEarthObject> {
  return apiFetch(`${NASA_BASE}/neo/rest/v1/neo/${asteroidId}${withKey()}`);
}

export function getNeoBrowse(page = 0): Promise<{
  page: { size: number; total_elements: number; number: number };
  near_earth_objects: NearEarthObject[];
}> {
  return apiFetch(`${NASA_BASE}/neo/rest/v1/neo/browse${withKey({ page })}`);
}

/* ------------------------------------------------------------------ DONKI */

export type DONKIEndpoint =
  | 'CME'
  | 'CMEAnalysis'
  | 'GST'
  | 'IPS'
  | 'FLR'
  | 'SEP'
  | 'MPC'
  | 'RBE'
  | 'HSS'
  | 'WSAEnlilSimulations'
  | 'notifications';

export interface DONKINotification {
  messageID: string;
  messageType: string;
  messageURL: string;
  messageIssueTime: string;
  messageBody: string;
}

/**
 * Space weather data. All services accept startDate/endDate (yyyy-MM-dd);
 * defaults are the last 30 days (7 for notifications).
 * `extra` accepts service-specific params, e.g. { location: 'Earth' } for IPS
 * or { type: 'FLR' } for notifications.
 */
export function getDONKI<T = unknown>(
  service: DONKIEndpoint,
  opts: { startDate?: string; endDate?: string; extra?: Params } = {},
): Promise<T> {
  return apiFetch(
    `${NASA_BASE}/DONKI/${service}${withKey({
      startDate: opts.startDate,
      endDate: opts.endDate,
      ...opts.extra,
    })}`,
  );
}

/* ------------------------------------------------------------------- EPIC */

export interface EPICImage {
  identifier: string;
  caption: string;
  image: string; // file base name, e.g. "epic_1b_20260719012345"
  version: string;
  centroid_coordinates: { lat: number; lon: number };
  date: string; // "YYYY-MM-DD HH:mm:ss"
}

/** Latest full-disc Earth photos (natural or enhanced color). */
export function getEPIC(
  collection: 'natural' | 'enhanced' = 'natural',
  date?: string,
): Promise<EPICImage[]> {
  const path = date ? `${collection}/date/${date}` : collection;
  return apiFetch(`${NASA_BASE}/EPIC/api/${path}${withKey()}`);
}

/** All dates for which EPIC imagery exists. */
export function getEPICAvailableDates(
  collection: 'natural' | 'enhanced' = 'natural',
): Promise<{ date: string }[]> {
  return apiFetch(`${NASA_BASE}/EPIC/api/${collection}/all${withKey()}`);
}

/** Build the download URL for one EPIC frame (png/jpg/thumbs). */
export function epicImageUrl(
  img: Pick<EPICImage, 'image' | 'date'>,
  opts: { collection?: 'natural' | 'enhanced'; format?: 'png' | 'jpg' } = {},
): string {
  const collection = opts.collection ?? 'natural';
  const format = opts.format ?? 'jpg';
  const [y, m, d] = img.date.slice(0, 10).split('-');
  return `${NASA_BASE}/EPIC/archive/${collection}/${y}/${m}/${d}/${format}/${img.image}.${format}${withKey()}`;
}

/* -------------------------------------------------- NASA Image/Video Lib */

export interface NASALibraryItem {
  href: string;
  data: {
    nasa_id: string;
    title: string;
    description?: string;
    date_created: string;
    media_type: 'image' | 'video' | 'audio';
    keywords?: string[];
    center?: string;
  }[];
  links?: { href: string; rel: string; render?: string }[];
}

export interface NASALibraryResponse {
  collection: {
    items: NASALibraryItem[];
    href: string;
    metadata: { total_hits: number };
  };
}

/** Search 140,000+ NASA photos, videos and audio (no key required). */
export function searchNASALibrary(
  query: string,
  opts: {
    mediaType?: 'image' | 'video' | 'audio';
    page?: number;
    pageSize?: number;
    yearStart?: number;
    yearEnd?: number;
    center?: string;
  } = {},
): Promise<NASALibraryResponse> {
  return apiFetch(
    `${IMAGES_BASE}/search${qs({
      q: query,
      media_type: opts.mediaType,
      page: opts.page,
      page_size: opts.pageSize,
      year_start: opts.yearStart,
      year_end: opts.yearEnd,
      center: opts.center,
    })}`,
  );
}

/** Convenience: preview/thumbnail link of a search result item. */
export function libraryItemThumb(item: NASALibraryItem): string | undefined {
  return item.links?.find((l) => l.rel === 'preview')?.href ?? item.links?.[0]?.href;
}

/* ------------------------------------------------------------------ EONET */

export interface EONETEvent {
  id: string;
  title: string;
  description?: string;
  link: string;
  closed: string | null;
  categories: { id: string | number; title: string }[];
  sources: { id: string; title: string; url: string }[];
  geometry: {
    magnitudeValue?: number;
    magnitudeUnit?: string;
    date: string;
    type: 'Point' | 'Polygon';
    coordinates: number[] | number[][] | number[][][];
  }[];
}

export interface EONETEventsResponse {
  title: string;
  link: string;
  events: EONETEvent[];
}

/** Natural events (wildfires, severe storms, volcanoes, sea/lake ice, ...). No key. */
export function getEONETEvents(
  opts: {
    status?: 'open' | 'closed' | 'all';
    limit?: number;
    days?: number;
    category?: string | number;
    start?: string;
    end?: string;
  } = {},
): Promise<EONETEventsResponse> {
  return apiFetch(
    `${EONET_BASE}/events${qs({
      status: opts.status ?? 'open',
      limit: opts.limit ?? 20,
      days: opts.days,
      category: opts.category,
      start: opts.start,
      end: opts.end,
    })}`,
  );
}

/* --------------------------------------- JPL SSD/CNEOS (no key required) */

export interface CloseApproachRow {
  des: string; // designation
  fullname: string;
  dist: string; // au
  dist_min: string;
  dist_max: string;
  v_rel: string; // km/s
  diameter?: string; // km
  h?: string;
  cd: string; // close-approach date-time (UTC)
}

/** Asteroid/comet close approaches (defaults: next 60 days within 0.05 au of Earth). */
export function getCloseApproaches(
  opts: {
    dateMin?: string;
    dateMax?: string;
    distMax?: string;
    body?: string;
    limit?: number;
    sort?: 'date' | 'dist' | 'size' | 'fullname';
    diameter?: boolean;
  } = {},
): Promise<{ count: string; fields: string[]; data: string[][] }> {
  return apiFetch(
    `${SSD_BASE}/cad.api${qs({
      'date-min': opts.dateMin ?? 'now',
      'date-max': opts.dateMax ?? '+60',
      'dist-max': opts.distMax ?? '0.05',
      body: opts.body ?? 'Earth',
      limit: opts.limit ?? 20,
      sort: opts.sort ?? 'date',
      diameter: opts.diameter ?? true,
    })}`,
  );
}

/** Fireball/bolide impact reports. */
export function getFireballs(
  limit = 20,
): Promise<{ count: string; fields: string[]; data: string[][] }> {
  return apiFetch(`${SSD_BASE}/fireball.api${qs({ limit, sort: '-date' })}`);
}

/** Sentry impact-risk assessment data. */
export function getSentry(): Promise<{
  count: string;
  fields: string[];
  sigmas: string[];
  data: string[][];
}> {
  return apiFetch(`${SSD_BASE}/sentry.api`);
}

/** NEOCP Scout data (near-real-time impact assessment for recent detections). */
export function getScout(): Promise<{
  count: string;
  fields: string[];
  data: string[][];
}> {
  return apiFetch(`${SSD_BASE}/scout.api`);
}

/**
 * Horizons ephemerides for planets, moons, asteroids, comets, spacecraft.
 * Returns text-based ephemeris table. Set format='json' for structured data.
 * Base URL: https://ssd.jpl.nasa.gov/api/horizons.api
 */
export function getHorizons(opts: {
  command?: string; // e.g. "499" for Mars, "301" for Moon, "C/2023 A3" for a comet
  center?: string; // e.g. "500@399" (Earth center) or "@sun"
  startTime?: string;
  stopTime?: string;
  stepSize?: string;
  makeEphem?: boolean;
  objData?: boolean;
  vecTable?: number;
} = {}): Promise<{
  result: string;
  signature?: { source: string; version: string };
}> {
  return apiFetch(
    `https://ssd.jpl.nasa.gov/api/horizons.api${qs({
      format: 'json',
      COMMAND: opts.command ?? '499',
      CENTER: opts.center ?? "500@10",
      'START_TIME': opts.startTime ?? "'2026-01-01'",
      'STOP_TIME': opts.stopTime ?? "'2026-12-31'",
      'STEP_SIZE': opts.stepSize ?? '30d',
      MAKE_EPHEM: opts.makeEphem ? 'YES' : 'NO',
      OBJ_DATA: opts.objData !== false ? 'YES' : 'NO',
    })}`,
  );
}

/** Small-Body Database lookup: orbital + physical data for an asteroid or comet. */
export function getSBDB(sstr: string): Promise<Record<string, unknown>> {
  return apiFetch(`${SSD_BASE}/sbdb.api${qs({ sstr })}`);
}

/** NHATS — Human-accessible NEOs (potential targets for crewed missions). */
export function getNHATS(): Promise<{
  count: string;
  fields: string[];
  data: string[][];
}> {
  return apiFetch(`${SSD_BASE}/nhats.api${qs({ body: 'Earth' })}`);
}

/** Julian Day date/time converter. */
export function getJDConverter(opts: {
  calType?: string;
  format?: string;
  cal?: string;
} = {}): Promise<Record<string, unknown>> {
  return apiFetch(`${SSD_BASE}/jd_converter.api${qs(opts)}`);
}

/* ------------------------------------------------------ TechTransfer */

export interface TechTransferItem {
  id: string;
  title: string;
  description?: string;
  [k: string]: unknown;
}

/** NASA patents & licensable software. */
export function getTechTransfer(
  kind: 'patent' | 'software' | 'patent_issued',
  keyword = 'engine',
): Promise<{ results: [string, ...unknown[]][] }> {
  return apiFetch(
    `${NASA_BASE}/techtransfer/${kind}/${encodeURIComponent(keyword)}${withKey()}`,
  );
}

/* ------------------------------------------------------------- GIBS */

/**
 * One-shot satellite layer snapshot (replaces the archived Earth imagery API).
 * Layers live at https://gibs.earthdata.nasa.gov — e.g.
 * VIIRS_SNPP_CorrectedReflectance_TrueColor, MODIS_Terra_Thermal_Anomalies_Night
 */
export function gibsSnapshotUrl(opts: {
  layers?: string;
  time?: string; // YYYY-MM-DD
  bbox?: string; // "minLat,minLon,maxLat,maxLon"
  width?: number;
  height?: number;
  format?: 'image/jpeg' | 'image/png';
  crs?: 'EPSG:4326' | 'EPSG:3857';
} = {}): string {
  const params = qs({
    REQUEST: 'GetSnapshot',
    LAYERS: opts.layers ?? 'VIIRS_SNPP_CorrectedReflectance_TrueColor',
    CRS: opts.crs ?? 'EPSG:4326',
    TIME: opts.time ?? today(-1), // yesterday: today's imagery isn't published yet
    BBOX: opts.bbox ?? '-90,-180,90,180',
    FORMAT: opts.format ?? 'image/jpeg',
    WIDTH: opts.width ?? 1920,
    HEIGHT: opts.height ?? 1080,
    ts: Date.now(),
  });
  return `https://wvs.earthdata.nasa.gov/api/v1/snapshot${params}`;
}

/* ----------------------------------------- Mars Rover Photos (archived) */

export interface MarsRoverPhoto {
  id: number;
  sol: number;
  camera: { id: number; name: string; rover_id: number; full_name: string };
  img_src: string;
  earth_date: string;
  rover: { id: number; name: string; landing_date: string; launch_date: string; status: string };
}

/**
 * @deprecated NASA has archived this API (see https://api.nasa.gov notice);
 * it may be removed at any time. Prefer the NASA Image & Video Library.
 */
export function getMarsRoverPhotos(
  rover: 'curiosity' | 'opportunity' | 'spirit' | 'perseverance',
  opts: { sol?: number; earthDate?: string; camera?: string; page?: number } = {},
): Promise<{ photos: MarsRoverPhoto[] }> {
  return apiFetch(
    `${NASA_BASE}/mars-photos/api/v1/rovers/${rover}/photos${withKey({
      sol: opts.sol,
      earth_date: opts.earthDate,
      camera: opts.camera,
      page: opts.page,
    })}`,
  );
}

/* ------------------------------------------------------------------ TLE */

export interface TLEEntry {
  id: string;
  name: string;
  intlDes: string;
  launchYear: string;
  launchNum: string;
  launchPiece: string;
  hasSgp4Props?: boolean;
  meanMotion: number;
  eccentricity: number;
  inclination: number;
  raOfAscNode: number;
  argOfPericenter: number;
  meanAnomaly: number;
  revAtEpoch: number;
  bstar: number;
  epoch: string;
  tleLine1: string;
  tleLine2: string;
}

/**
 * Two-Line Element set data for earth-orbiting objects (satellites, ISS, etc.).
 * Updated daily from CelesTrak. No key required.
 */
export function getTLE(
  opts: { search?: string; id?: number | string } = {},
): Promise<TLEEntry | TLEEntry[]> {
  if (opts.id !== undefined) {
    return apiFetch(`${TLE_BASE}/tle/${opts.id}`);
  }
  return apiFetch(`${TLE_BASE}/tle${qs({ search: opts.search })}`);
}

/* --------------------------------------------------------- Mars/Moon Trek WMTS */

export type TrekBody = 'mars' | 'moon' | 'vesta';

/**
 * Build a WMTS tile URL for Mars, Moon, or Vesta Trek imagery layers.
 * Use with Leaflet, OpenLayers, or any WMTS-capable map library.
 * Browse layers at https://trek.nasa.gov/
 */
export function trekTileUrl(opts: {
  body?: TrekBody;
  layer: string;
  z?: number;
  y?: number;
  x?: number;
  format?: 'jpg' | 'png';
} = { body: 'mars', layer: '', z: 0, y: 0, x: 0, format: 'jpg' }): string {
  const body = opts.body ?? 'mars';
  const z = opts.z ?? 0;
  const y = opts.y ?? 0;
  const x = opts.x ?? 0;
  const fmt = opts.format ?? 'jpg';
  return `https://api.nasa.gov/${body}-wmts/catalog/${opts.layer}/1.0.0/default/default028mm/${z}/${y}/${x}.${fmt}`;
}

/** Known popular Trek layers for quick use. */
export const TREK_LAYERS: Record<TrekBody, { name: string; id: string }[]> = {
  mars: [
    { name: 'THEMIS IR Day', id: 'Mars_MO_THEMIS-IR-Day_mosaic_global_100m_v12_clon0_ly' },
    { name: 'THEMIS IR Night', id: 'Mars_MO_THEMIS-IR-Night_mosaic_global_100m_v12_clon0_ly' },
    { name: 'Viking MDIM 2.1', id: 'Mars_VO_Viking_mdim21_color_mosaic_global_232m_clon0_ly' },
    { name: 'HRSC Color', id: 'Mars_MO_HRSC_color_mosaic_global_75m_v3_clon0_ly' },
  ],
  moon: [
    { name: 'LROC WAC Global', id: 'Moon_LM_LROC-WAC-GLOBAL_mosaic_global_100m_v2_clon0_ly' },
    { name: 'LOLA Slope', id: 'Moon_LM_LOLA_slope_global_118m_v2_clon0_ly' },
  ],
  vesta: [
    { name: 'HAMO global mosaic', id: 'Vesta_DA_HAMO_mosaic_global_60m_clon0_ly' },
  ],
};

/* ---------------------------------------------------- NASA STI / NTRS */

export interface NTRSCitation {
  id: string;
  title: string;
  authorAffiliation?: unknown;
  publication?: string;
  publicationDate?: string;
  abstract?: string;
  url?: string;
  pdfUrl?: string;
  center?: string;
  [k: string]: unknown;
}

/**
 * Search NASA's Scientific & Technical Information (STI) repository.
 * 600,000+ publications: reports, papers, patents, videos.
 * No key required. CORS-enabled.
 */
export function searchNTRS(query: {
  q?: string;
  author?: string;
  keyword?: string;
  center?: string;
  category?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ count: number; results: NTRSCitation[] }> {
  return fetch(`${NTRS_BASE}/citations/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: query.q ?? '',
      author: query.author,
      keyword: query.keyword,
      center: query.center,
      category: query.category,
      page: query.page ?? 0,
      size: query.pageSize ?? 25,
    }),
  })
    .then((r) => {
      if (!r.ok) throw new Error(`NTRS error ${r.status}`);
      return r.json();
    })
    .then((d) => ({ count: d.count ?? 0, results: d.results ?? [] }));
}

/** Get a single NTRS citation by ID. */
export function getNTRSCitation(id: string): Promise<NTRSCitation> {
  return apiFetch(`${NTRS_BASE}/citations/${id}`);
}

/* ------------------------------------------------------ TechTransfer Spinoff */

/** Search NASA Spinoff technologies (commercialized from space program). */
export function getSpinoff(keyword = 'water'): Promise<{ results: [string, ...unknown[]][] }> {
  return apiFetch(
    `${NASA_BASE}/techtransfer/spinoff/${encodeURIComponent(keyword)}${withKey()}`,
  );
}

/* ----------------------------------------------------------- RSS feeds */

/** All nasa.gov RSS/feed endpoints (see src/services/nasaFeed.ts for parsing). */
export const NASA_RSS_FEEDS = {
  breakingNews: 'https://www.nasa.gov/rss/dyn/breaking_news.rss',
  imageOfTheDay: 'https://www.nasa.gov/feeds/iotd-feed/',
  technology: 'https://www.nasa.gov/rss/dyn/technology.rss',
  aeronautics: 'https://www.nasa.gov/rss/dyn/aeronautics.rss',
} as const;
