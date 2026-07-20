import { useEffect, useState } from 'react';
import {
  getAPOD, APOD,
  getNeoFeed, flattenNeoFeed, NearEarthObject, today,
  getEPIC, epicImageUrl, EPICImage,
  getDONKI, DONKINotification,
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

export default function ApiExplorer() {
  return (
    <>
      <header className="page-header">
        <h1>NASA API Explorer</h1>
        <p>
          Live widgets built on NASA's open APIs (see <code>docs/NASA_APIS.md</code> for the full
          catalog of 20+ endpoints).
        </p>
        <p className="api-note">
          Using key: <code>{NASA_API_KEY === 'DEMO_KEY' ? 'DEMO_KEY (30 req/hr)' : 'custom key'}</code>
          {' '}— set <code>VITE_NASA_API_KEY</code> in <code>.env</code> for 1,000 req/hr.
        </p>
      </header>
      <main className="section">
        <div className="api-grid">
          <ApodCard />
          <div className="api-col">
            <EpicCard />
            <NeoCard />
            <DonkiCard />
          </div>
        </div>
      </main>
    </>
  );
}
