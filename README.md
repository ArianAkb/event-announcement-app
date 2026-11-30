# Event Announcement App

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-3b82f6?style=for-the-badge)](https://event-announcement-app.arian-akbarian83.workers.dev)

A full-stack event announcement application for browsing, creating, editing, and deleting events. Both halves run on Cloudflare: the frontend is a React Router v7 single-page application served from Workers static assets, and the backend is a Worker REST API backed by D1.

## Features

- Browse all announced events
- View a single event's details
- Create a new event
- Edit an existing event
- Delete an event
- Newsletter signup demo

## Tech Stack

### Frontend

- React 19
- React Router v7
- Create React App (`react-scripts`)
- CSS Modules

### Backend

- Cloudflare Workers (fetch handler, no server to cold start)
- Cloudflare D1 (SQLite) for persistent storage
- CORS
- Web Crypto `crypto.randomUUID()` for IDs

### Deployment & Tooling

- Cloudflare Workers (static assets + SPA fallback)
- Cloudflare Workers (REST API)
- Cloudflare D1
- Wrangler CLI
- Git & GitHub

## Core Concepts

This project is a practical demonstration of React Router's data APIs:

- `createBrowserRouter` and `RouterProvider` for route configuration
- Nested routes and shared layouts with `Outlet`
- Route `loader` functions to fetch data before rendering
- Route `action` functions to handle form submissions and mutations
- Dynamic route parameters such as `:eventId`
- Centralized error handling with `errorElement` and `useRouteError`
- Deferred data with `Await` and `Suspense`
- Form handling with `<Form>`, `useNavigation`, and `useActionData`
- Programmatic navigation with `useNavigate` and `redirect`

## Architecture

```text
Browser
   |
   v
React SPA (Cloudflare Workers static assets)
   |  fetch()
   v
REST API (Cloudflare Worker)
   |
   v
Cloudflare D1 (SQLite)
```

## API

Base URL: https://event-announcement-api.arian-akbarian83.workers.dev

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/events` | List all events (newest first) |
| GET | `/events/:id` | Get a single event |
| POST | `/events` | Create an event |
| PATCH | `/events/:id` | Update an event |
| DELETE | `/events/:id` | Delete an event |

All responses are JSON. CORS is open (`Access-Control-Allow-Origin: *`) and `OPTIONS` requests return `204`.

## Project Structure

```text
api/                      Cloudflare Worker REST API + D1 schema/seed
  src/index.js            Fetch handler with all /events routes
  schema.sql              D1 table definition
  seed.sql                Initial events
  wrangler.jsonc          Worker + D1 binding config
frontend/                 React SPA (Workers static assets)
backend/                  Legacy Express API (reference only, not deployed)
```

## Local Development & Deployment

### API Worker

```bash
cd api
npx wrangler d1 execute event-announcement-db --local --file=./schema.sql
npx wrangler d1 execute event-announcement-db --local --file=./seed.sql
npx wrangler dev
npx wrangler deploy
```

For production, run the same D1 commands with `--remote` before deploying.

### Frontend

```bash
cd frontend
npm start        # local dev
npm run build    # production build
npx wrangler deploy
```

The frontend reads the API origin from `frontend/src/util/api.js`.

## Live Links

- **App:** https://event-announcement-app.arian-akbarian83.workers.dev
- **API:** https://event-announcement-api.arian-akbarian83.workers.dev

## Legacy Backend

`backend/` contains the original Express + JSON-file implementation that used to run on Render. It is kept for reference only and is no longer deployed. The `api/` Worker and D1 database supersede it.
