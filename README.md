# Crowd Management Frontend

React, TypeScript, and Vite scaffold for the crowd management dashboard.

## Getting started

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` for the backend.
3. Start the development server with `npm run dev`.

## Project structure

- `src/app`: application entry, router, Redux store, typed Redux hooks, and the shared RTK Query API.
- `src/features`: feature APIs, domain types, custom hooks, and component/page placeholders.
- `src/components`: shared UI and feedback placeholders.
- `src/layouts` and `src/routes`: route layout and access-control scaffolds.
- `src/lib`, `src/types`, and `src/styles`: shared utilities, types, constants, and global styles.

Feature API modules inject endpoints into `baseApi`. Add reducers for future Redux slices in `src/app/store.ts`.

## Available scripts

- `npm run dev` — start Vite.
- `npm run build` — type-check and build for production.
- `npm run lint` — lint the project.
- `npm run preview` — serve the production build locally.

UI components and route access checks are scaffolds; authentication and realtime transport behavior are not implemented yet.
