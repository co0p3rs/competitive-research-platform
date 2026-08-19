# Competitive Research Platform

A sanitized TypeScript service for discovering and grouping public landing pages. It demonstrates URL normalization, bounded crawl scheduling, similarity grouping, API validation, and dependency-free unit tests.

The default implementation uses an in-memory repository and never contacts real websites. A production crawler can be added behind the `PageFetcher` interface.

## Run

```bash
npm install
npm test
npm run dev
```

## API

- `GET /health`
- `POST /api/jobs` with `{ "seedUrls": ["https://example.com/a"] }`
- `GET /api/jobs/:id`
