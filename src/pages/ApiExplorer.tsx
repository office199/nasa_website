import { useEffect, useState } from 'react';
import {
  getAPOD, APOD,
  getNeoFeed, flattenNeoFeed, NearEarthObject, today,
  getEPIC, epicImageUrl, EPICImage,
  getDONKI, DONKINotification,
  getFireballs,
  getSentry,
  getTLE, TLEEntry,
  gibsSnapshotUrl,
  NASA_API_KEY,
} from '../services/nasaApi';

/* Small data-fetching hook with independent loading/error states per widget. */
function useNASA<T>(fn: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let alive = true;
    fn()
      .then((d) => alive && setData(d))
      .catch((e) => alive && setError(e instanceof Error ? e.message : String(e)))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { data, error, loading };
}

function num(n: string | number): string {
  return Number(n).toLocaleString('en-US', { maximumFractionDigits: 1 });
}

function ApodCard() {
  const { data, error, loading } = useNASA(() => getAPOD() as Promise<APOD>);
  return (
    <article className="api-card api-card-wide">
      <div className="api-card-head">
        <h3>APOD — Astronomy Picture of the Day</h3>
        <code>GET /planetary/apod</code>
      </div>
      {loading && <p className="api-note">Loading…</p>}
      {error && <p className="api-error">⚠ {error}</p>}
      {data && (
        <>
          {data.media_type === 'video' ? (
            <iframe className="api-media" src={data.url} title={data.title} allowFullScreen />
          ) : (
            <img className="api-media" src={data.hdurl ?? data.url} alt={data.title} loading="lazy" />
          )}
          <div className="api-card-body">
            <span className="api-pill">{data.date}</span>
            <h4>{data.title}</h4>
            <p>{data.explanation}</p>
            {data.copyright && <p className="api-note">© {data.copyright}</p>}
          </div>
        </>
      )}
    </article>
  );
}

function EpicCard() {
  const { data, error, loading } = useNASA(() => getEPIC('natural'));
  const img: EPICImage | undefined = data?.[0];
  return (
    <article className="api-card">
      <div className="api-card-head">
        <h3>EPIC — Earth Right Now</h3>
        <code>GET /EPIC/api/natural</code>
      </div>
      {loading && <p className="api-note">Loading…</p>}
      {error && <p className="api-error">⚠ {error}</p>}
      {img && (
        <>
          <img className="api-media" src={epicImageUrl(img)} alt={img.caption} loading="lazy" />
          <div className="api-card-body">
            <span className="api-pill">{img.date.slice(0, 16)} UTC</span>
            <p>{img.caption}</p>
            <p className="api-note">
              Centered {img.centroid_coordinates.lat.toFixed(1)}°, {img.centroid_coordinates.lon.toFixed(1)}°
            </p>
          </div>
        </>
      )}
    </article>
  );
}

function NeoCard() {
  const { data, error, loading } = useNASA(() =>
    getNeoFeed(today(), today(7)).then((f) => flattenNeoFeed(f).slice(0, 7)),
  );
  return (
    <article className="api-card">
      <div className="api-card-head">
        <h3>NeoWs — Asteroids This Week</h3>
        <code>GET /neo/rest/v1/feed</code>
      </div>
      {loading && <p className="api-note">Loading…</p>}
      {error && <p className="api-error">⚠ {error}</p>}
      {data && (
        <ul className="api-list">
          {data.map((neo: NearEarthObject) => {
            const ca = neo.close_approach_data[0];
            const dMin = neo.estimated_diameter.kilometers.estimated_diameter_min;
            const dMax = neo.estimated_diameter.kilometers.estimated_diameter_max;
            return (
              <li key={neo.id}>
                <div>
                  <strong>{neo.name}</strong>
                  <span className="api-note">
                    {ca?.close_approach_date} · miss {num(ca?.miss_distance.kilometers ?? 0)} km ·{' '}
                    {num(ca?.relative_velocity.kilometers_per_second ?? 0)} km/s · ⌀{' '}
                    {((dMin + dMax) / 2).toFixed(2)} km
                  </span>
                </div>
                {neo.is_potentially_hazardous_asteroid && (
                  <span className="api-pill danger">hazardous</span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}

function DonkiCard() {
  const { data, error, loading } = useNASA(() =>
    getDONKI<DONKINotification[]>('notifications', {
      startDate: today(-7),
      endDate: today(),
      extra: { type: 'all' },
    }).then((n) => n.slice(0, 6)),
  );
  return (
    <article className="api-card">
      <div className="api-card-head">
        <h3>DONKI — Space Weather Alerts</h3>
        <code>GET /DONKI/notifications</code>
      </div>
      {loading && <p className="api-note">Loading…</p>}
      {error && <p className="api-error">⚠ {error}</p>}
      {data && data.length === 0 && <p className="api-note">No alerts in the last 7 days. ☀️</p>}
      {data && (
        <ul className="api-list">
          {data.map((n) => (
            <li key={n.messageID}>
              <div>
                <strong>{n.messageType}</strong>
                <span className="api-note">{n.messageIssueTime.replace('Z', ' UTC')}</span>
              </div>
              <a className="api-pill link" href={n.messageURL} target="_blank" rel="noreferrer">
                report ↗
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function FireballsCard() {
  const { data, error, loading } = useNASA(() => getFireballs(10));
  return (
    <article className="api-card">
      <div className="api-card-head">
        <h3>JPL Fireballs — Meteor Impacts</h3>
        <code>GET /fireball.api</code>
      </div>
      {loading && <p className="api-note">Loading…</p>}
      {error && <p className="api-error">⚠ {error}</p>}
      {data && (
        <ul className="api-list">
          {data.data.map((row, i) => (
            <li key={i}>
              <div>
                <strong>{row[0]}</strong>
                <span className="api-note">
                  lat {Number(row[1]).toFixed(1)}°, lon {Number(row[2]).toFixed(1)}° · alt {Number(row[3]).toFixed(1)} km · energy {Number(row[4]).toFixed(1)} kT
                </span>
              </div>
              <span className="api-pill">{row[0]?.slice(0, 10)}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function SentryCard() {
  const { data, error, loading } = useNASA(() => getSentry().then((d) => d.data.slice(0, 8)));
  return (
    <article className="api-card">
      <div className="api-card-head">
        <h3>Sentry — Impact Risk Objects</h3>
        <code>GET /sentry.api</code>
      </div>
      {loading && <p className="api-note">Loading…</p>}
      {error && <p className="api-error">⚠ {error}</p>}
      {data && data.length === 0 && <p className="api-note">No impact-risk objects currently tracked. 🌍</p>}
      {data && (
        <ul className="api-list">
          {data.map((row, i) => (
            <li key={i}>
              <div>
                <strong>{row[0]}</strong>
                <span className="api-note">
                  ips {row[4]} · Palermo {row[7]} · ⌀ {row[8]} km
                </span>
              </div>
              <span className="api-pill danger">risk: {row[5]}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function TLECard() {
  const { data, error, loading } = useNASA(() =>
    getTLE({ search: 'ISS' }).then((d) => (Array.isArray(d) ? d.slice(0, 1) : [d])),
  );
  const iss: TLEEntry | undefined = data?.[0];
  return (
    <article className="api-card">
      <div className="api-card-head">
        <h3>TLE — Satellite Tracking</h3>
        <code>GET /api/tle?search=ISS</code>
      </div>
      {loading && <p className="api-note">Loading…</p>}
      {error && <p className="api-error">⚠ {error}</p>}
      {iss && (
        <div className="api-card-body">
          <span className="api-pill">ISS (ZARYA)</span>
          <h4 style={{ marginTop: '0.5rem' }}>Orbital Elements</h4>
          <p>
            Inclination: {iss.inclination.toFixed(2)}° · Eccentricity: {iss.eccentricity.toFixed(6)}<br />
            Mean Motion: {iss.meanMotion.toFixed(8)} rev/day<br />
            Epoch: {iss.epoch}
          </p>
          <p className="api-note" style={{ fontSize: '0.7rem', wordBreak: 'break-all' }}>
            {iss.tleLine1}<br />{iss.tleLine2}
          </p>
        </div>
      )}
    </article>
  );
}

function GibbsCard() {
  return (
    <article className="api-card api-card-wide">
      <div className="api-card-head">
        <h3>GIBS — Earth Satellite Snapshot</h3>
        <code>GET wvs.earthdata.nasa.gov/api/v1/snapshot</code>
      </div>
      <img
        className="api-media"
        src={gibsSnapshotUrl({ width: 1200, height: 600 })}
        alt="Yesterday's global satellite view from NASA GIBS"
        loading="lazy"
      />
      <div className="api-card-body">
        <span className="api-pill">VIIRS True Color</span>
        <p>Yesterday's global satellite composite — one of 500+ layers available via GIBS.</p>
      </div>
    </article>
  );
}

export default function ApiExplorer() {
  return (
    <>
      <header className="page-header">
        <h1>NASA API Explorer</h1>
        <p>
          Live widgets built on NASA's open APIs.
          See <code>docs/NASA_APIS.md</code> for the full catalog of 37+ endpoints,
          or <code>docs/API_AUDIT.md</code> for the complete audit.
        </p>
        <p className="api-note">
          Using key: <code>{NASA_API_KEY === 'DEMO_KEY' ? 'DEMO_KEY (30 req/hr)' : 'custom key'}</code>
          {' '}— set <code>VITE_NASA_API_KEY</code> in <code>.env</code> for 1,000 req/hr.
        </p>
      </header>
      <main className="section">
        <div className="api-grid">
          <ApodCard />
          <GibbsCard />
          <div className="api-col">
            <EpicCard />
            <NeoCard />
            <DonkiCard />
            <FireballsCard />
            <SentryCard />
            <TLECard />
          </div>
        </div>
      </main>
    </>
  );
}
