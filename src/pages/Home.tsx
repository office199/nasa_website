import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <header className="hero">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <span className="hero-badge">NASA Official Portal</span>
          <h1>Exploring the <span className="accent">Universe</span>, One Story at a Time.</h1>
          <p className="hero-sub">
            Stay ahead of every mission, discovery, and breakthrough. Our latest news feed pulls directly from NASA sources so you never miss a launch.
          </p>
          <div className="hero-cta">
            <Link to="/latest" className="btn-primary">Latest News</Link>
            <a href="#featured" className="btn-outline">Featured Story</a>
          </div>
        </div>
      </header>

      <main>
        {/* Featured */}
        <section id="featured" className="section" aria-label="Featured Story">
          <article className="featured">
            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80" alt="Earth from space" />
            <div className="featured-gradient" aria-hidden="true" />
            <div className="featured-content">
              <span className="label">Featured</span>
              <h2>Artemis Program: Preparing Humans for Deep Space</h2>
              <p>
                NASA continues to push the boundaries of exploration with the Artemis program, aiming to return humans to the Moon and establish a sustainable presence there as a stepping stone to Mars.
              </p>
            </div>
          </article>
        </section>

        {/* Latest Preview */}
        <section className="section" aria-label="Latest News Preview">
          <div className="section-header">
            <h2>Latest Updates</h2>
            <span className="line" aria-hidden="true" />
          </div>
          <div className="news-grid">
            <a href="#" className="news-card" aria-label="NASA Prepares for Next Lunar Mission">
              <img src="https://images.unsplash.com/photo-1541873676-a18131494184?auto=format&fit=crop&w=800&q=80" alt="Moon surface" />
              <div className="news-card-body">
                <span className="tag">Mission</span>
                <h3>NASA Prepares for Next Lunar Mission</h3>
                <span className="date">Jul 18, 2026</span>
                <p>Engineers complete final checks on the lunar lander ahead of the scheduled mission window.</p>
                <span className="read-more">Read More →</span>
              </div>
            </a>
            <a href="#" className="news-card" aria-label="James Webb Telescope Reveals New Galaxy Clusters">
              <img src="https://images.unsplash.com/photo-1506318137071-a8bcbf6755dd?auto=format&fit=crop&w=800&q=80" alt="Galaxy" />
              <div className="news-card-body">
                <span className="tag">Science</span>
                <h3>James Webb Telescope Reveals New Galaxy Clusters</h3>
                <span className="date">Jul 16, 2026</span>
                <p>Deep-field observations uncover previously hidden structures in the early universe.</p>
                <span className="read-more">Read More →</span>
              </div>
            </a>
            <a href="#" className="news-card" aria-label="International Space Station Celebrates Milestone">
              <img src="https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=800&q=80" alt="Space station" />
              <div className="news-card-body">
                <span className="tag">Station</span>
                <h3>ISS Celebrates Milestone Year in Orbit</h3>
                <span className="date">Jul 14, 2026</span>
                <p>Astronauts complete a series of spacewalks to upgrade solar arrays on the station.</p>
                <span className="read-more">Read More →</span>
              </div>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
