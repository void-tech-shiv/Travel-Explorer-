# Travel Explorer — Async JavaScript Lab

![Travel Explorer concept cover](assets/cover.svg)

An interactive travel catalogue built for Web Experiment 09 to demonstrate Promises, async/await, promise chaining and concurrent requests with Promise.all.

**Status:** Academic project / implemented frontend prototype. Browser and public deployment verification pending.

## Features
- Four original destinations and illustrative starting prices.
- Three original promotion concepts, explicitly marked as examples rather than active deals.
- Independent loading, sequential promise chaining and concurrent Promise.all modes.
- Simulated request delays, elapsed time, loading/error states and a retry workflow.
- Failure simulation and disabled request controls while loading.
- Search and price sorting for loaded destinations.
- Local stylized SVG destination artwork, responsive design and accessible status announcements.

## Run locally

Open index.html or serve the project root:

```bash
python -m http.server 8000
```

Visit http://localhost:8000. No backend, API key or external dependencies are required.

## Async programming experiment

Destinations use a simulated 1500 ms delay; offers use 1200 ms. Sequential loading takes approximately 2700 ms, whereas parallel loading takes approximately 1500 ms. Actual browser timing may vary. Enable failure simulation to test rejected promises and recovery.

## Files

- index.html — controls, catalogue and metrics
- styles.css — responsive CSS Grid, calc() and accessible states
- service.js — mock data, promises and filtering
- script.js — async UI and rendering
- assets/ — original SVG concept illustrations
- tests/service.test.js — deterministic service regression tests

## Tests

With Node.js 18+:

```bash
node --test tests/service.test.js
```

Manually check each load mode, error/retry, measured timing, search, sorting, keyboard navigation and mobile layout in a browser.

## Limitations

All data and prices are illustrative, not live travel offers. The illustrations are stylized concepts, not destination photographs. No bookings, payments or actual network API calls are made. No live demo URL is documented until verified.
