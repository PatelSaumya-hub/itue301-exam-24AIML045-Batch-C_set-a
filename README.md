# SwiftParcel (ITUE301 — Set A)

Parcel Booking, Tracking & Hub Dispatch System built with the MERN stack (React + Vite, Express, MongoDB Atlas + Mongoose).

- **Roll Number:** 24AIML045
- **Repository:** `itue301-exam-24AIML045-Batch-C_set-a`

## Project Structure

```text
.
├── backend/    # Express REST API, Mongoose models, caching & events
└── frontend/   # React (Vite) SPA
```

## Setup & Run

TODO: Add backend, frontend, MongoDB Atlas, and seed instructions.

## API & Architecture

This API follows **Richardson Maturity Model Level 2**:
- Uses plural resource URIs (`/api/v1/auth`, `/api/v1/hubs`, `/api/v1/parcels`).
- Uses standard HTTP verbs (`GET`, `POST`, `PATCH`) and semantic status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`).
- Does not include hypermedia/HATEOAS `_links` in responses, so it is Level 2 rather than Level 3.

## Performance Evidence

### Code Splitting (Bundle Size)

| Build | Main JS Bundle | AgentPanel Chunk |
|---|---|---|
| Baseline (static import) | 273.83 kB (gzip: 86.56 kB) | — (bundled in main) |
| Lazy-loaded (`React.lazy` + `Suspense`) | 274.82 kB (gzip: 86.98 kB) | 0.37 kB (gzip: 0.26 kB) (`AgentPanel-Bvv9vYCZ.js`) |

### Hub Caching (`node-cache`)

TODO: Add cache MISS / HIT timings and scaling analysis.
