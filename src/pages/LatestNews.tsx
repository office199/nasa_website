import { useEffect, useState } from 'react';
import { fetchNASAFeed, NASAItem } from '../services/nasaFeed';

function formatDate(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return iso;
  }
}

export default function LatestNews() {
  const [items, setItems] = useState<NASAItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await fetchNASAFeed();
      setItems(data);
      setLastUpdated(new Date().toISOString());
      setLoading(false);
    }
    load();
    // Refresh every 30 minutes to stay current
    const timer = setInterval(load, 30 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <header className="page-header">
        <h1>Latest News</h1>
        <p>
          Fresh updates from NASA missions, science discoveries, and space exploration.
          This feed refreshes automatically so new posts appear as soon as they are available.
        </p>
        <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', marginTop: '0.5rem' }}>
          Last updated: {lastUpdated ? new Date(lastUpdated).toLocaleString() : '—'}
        </p>
      </header>

      <main className="section" aria-label="Latest News Feed">
        {loading && items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'rgba(255,255,255,0.5)' }}>
            <p>Fetching latest NASA news...</p>
          </div>
        ) : (
          <div className="news-grid">
            {items.map((item, idx) => (
              <article key={idx} className="news-card">
                {item.image ? (
                  <img src={item.image} alt={item.title} loading="lazy" />
                ) : (
                  <img src={`https://images.unsplash.com/photo-1446776877081-dba6a370d9c6?auto=format&fit=crop&w=800&q=80`} alt="Space" loading="lazy" />
                )}
                <div className="news-card-body">
                  <span className="tag">{item.category || 'NASA'}</span>
                  <h3>
                    <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                      {item.title}
                    </a>
                  </h3>
                  <span className="date">{formatDate(item.pubDate)}</span>
                  <p>{item.description.replace(/<[^>]*>/g, '').substring(0, 180)}...</p>
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="read-more">Read Full Story →</a>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
