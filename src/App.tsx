import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import LatestNews from './pages/LatestNews';
import ApiExplorer from './pages/ApiExplorer';

export default function App() {
  return (
    <div className="site-wrap">
      <div className="stars" aria-hidden="true" />
      <nav className="navbar" aria-label="Primary">
        <div className="nav-inner">
          <Link to="/" className="logo-link">NASA <span>.</span></Link>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/latest">Latest News</Link>
            <Link to="/explore">API Explorer</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/latest" element={<LatestNews />} />
        <Route path="/explore" element={<ApiExplorer />} />
      </Routes>
      <footer className="footer">
        <p>NASA News Portal — Built with Vite + React. Not an official NASA site.</p>
        <p>Data sourced from NASA public feeds.</p>
      </footer>
    </div>
  );
}
