# Crowd Management System

A React and TypeScript frontend for viewing live and historical crowd activity at public venues. This assignment project brings occupancy, footfall, dwell time, demographics, alerts, and visitor entry/exit records into one dashboard.

## Assignment focus

The project addresses the difficulty of monitoring crowd data that is spread across separate systems. It gives venue stakeholders a single place to answer questions such as how crowded a site is, how occupancy changes over time, what the demographic mix looks like, and which visitors have entered or exited.

The frontend is a consumer of backend-provided data. Crowd analytics, event generation, storage, and business rules remain the responsibility of the backend.

## Main screens

### Login

- Authenticates a user with the backend login API.
- Shows an inline error when authentication fails.
- Protects dashboard routes and uses the returned JWT for authorized API and Socket.IO connections.

### Overview dashboard

- Shows occupancy, footfall, and average dwell time for the selected site and date range.
- Loads the available sites and selects the first site by default. Selecting another site refreshes the dashboard for that site.
- Presents occupancy and male/female demographics as time-series charts, along with a demographics breakdown.
- Keeps the charts hourly for same-day data. Incoming Socket.IO occupancy snapshots update the matching site-local hour; the LIVE marker follows the latest point.
- Uses the selected site's timezone to calculate date ranges and format local chart times.

### Crowd Entries

- Displays paginated visitor entry and exit records, including visitor, gender, entry time, exit time, and dwell time when provided by the API.
- Sends the selected site, UTC date range, and pagination values to the backend.

### Live updates and alerts

- Connects to the backend with `socket.io-client`, authenticating with the app's JWT.
- Uses `live_occupancy` events to update current occupancy history and gender counts.
- Displays incoming `alert` events in the Alerts drawer, filtered to the selected site.
- Receives live events from the backend; the frontend does not start or stop the simulator.

## Backend integration

Set `VITE_API_BASE_URL` to the backend API base URL. It defaults to `/api`, which is suitable when the frontend and backend share an origin. The Socket.IO client connects to the same origin at `/socket.io`.

| Method | Endpoint | Dashboard use |
| --- | --- | --- |
| `POST` | `/auth/login` | Authenticate the user |
| `GET` | `/sites` | Load the site selector |
| `GET` | `/sites/{id}` | Load site details |
| `POST` | `/analytics/footfall` | Footfall for a site and time range |
| `POST` | `/analytics/dwell` | Average dwell time for a site and time range |
| `POST` | `/analytics/occupancy` | Hourly occupancy buckets |
| `POST` | `/analytics/demographics` | Hourly male/female buckets |
| `POST` | `/analytics/entry-exit` | Paginated visitor history |

Protected HTTP requests send the JWT as a Bearer token. The Socket.IO handshake sends the same token in its `auth` object. The frontend formats and groups returned data for presentation; backend responses remain the source of truth for the metrics.

For request and response schemas, consult the backend Swagger documentation. The UI does not depend on how the backend calculates or stores its data.

## Technology

- React, TypeScript, and Vite
- Redux Toolkit and RTK Query for application state and HTTP API calls
- Socket.IO client for live occupancy and alert events
- Recharts for occupancy and demographics visualizations
- React Router for public and protected application routes

## Run locally

Prerequisites: Node.js and npm.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file and set the backend API URL. For example:

   ```env
   VITE_API_BASE_URL=https://your-backend-host/api
   ```

   To use a same-origin `/api` proxy, the default value can be used.

3. Start the development server:

   ```bash
   npm run dev
   ```

## Available scripts

- `npm run dev` - start the Vite development server.
- `npm run build` - type-check and build the production frontend.
- `npm run preview` - serve the production build locally.
- `npm run lint` - run ESLint.

## Deployment

Build with `npm run build` and deploy the generated `dist` directory to a static hosting provider or web server. Configure the host to serve the app entry point for client-side routes, and ensure the backend API and Socket.IO endpoint are reachable from the deployed frontend origin.
