# Crowd Management Frontend

React, TypeScript, and Vite application for the crowd management dashboard.

## Getting started

1. Install dependencies with `npm install`.
2. Set `VITE_API_BASE_URL` to the backend API base URL (defaults to `/api`).
3. Start the development server with `npm run dev`.

## API integration

Feature API modules inject endpoints into the shared RTK Query `baseApi`. The base query attaches the logged-in bearer token.

- Sites: `GET /sites` and `GET /sites/{id}`.
- Analytics: `POST /analytics/footfall`, `/analytics/dwell`, `/analytics/occupancy`, and `/analytics/demographics`.
- Entry history: `POST /analytics/entry-exit`, with site, UTC range, and pagination in the request body.
- Simulator: `GET /sim/start` and `GET /sim/stop`.

The dashboard loads sites from the API, selects the first returned site by default, and uses the selected site and date range for its analytics requests. Date ranges align to the selected site's timezone; UTC timestamps are sent as epoch milliseconds. The site selection is shared with the paginated entry history page.

## Project structure

- `src/app`: application entry, router, Redux store, typed Redux hooks, and the shared RTK Query API.
- `src/features`: feature APIs, domain types, hooks, and components.
- `src/components`: shared UI and feedback components.
- `src/layouts` and `src/routes`: route layout and access control.
- `src/lib`, `src/types`, and `src/styles`: shared utilities, types, constants, and styles.

## Available scripts

- `npm run dev` — start Vite.
- `npm run build` — type-check and build for production.
- `npm run lint` — lint the project.
- `npm run preview` — serve the production build locally.
