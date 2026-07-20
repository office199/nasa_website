# nasa_website

A NASA news & data portal built with Vite + React + TypeScript, powered by NASA's official open APIs. Not an official NASA site.

## Features

- **Home** — landing page
- **Latest News** (`/latest`) — live headlines from the nasa.gov breaking-news RSS feed
- **API Explorer** (`/explore`) — live widgets using NASA's open APIs:
  - APOD (Astronomy Picture of the Day)
  - EPIC full-disc Earth imagery
  - NeoWs near-Earth asteroids
  - DONKI space-weather alerts

## NASA APIs

- 📚 **Full API catalog (20+ endpoints):** [`docs/NASA_APIS.md`](docs/NASA_APIS.md)
- 🧩 **Typed client for all of them:** [`src/services/nasaApi.ts`](src/services/nasaApi.ts)

### API key

Everything works without setup via NASA's `DEMO_KEY` (30 requests/hour).
For real usage get a free key at https://api.nasa.gov (1,000 requests/hour) and:

```bash
cp .env.example .env
# edit .env and set VITE_NASA_API_KEY=your_key
```

## Develop

```bash
npm install
npm run dev
```

Build: `npm run build` → `dist/`

Data sourced from NASA public feeds and APIs (api.nasa.gov, images-api.nasa.gov, eonet.gsfc.nasa.gov, ssd-api.jpl.nasa.gov).
