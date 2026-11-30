# Event Announcement App

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-3b82f6?style=for-the-badge)](https://event-announcement-app.arian-akbarian83.workers.dev)

A full-stack event announcement application for browsing, creating, editing, and deleting events. The frontend is a React Router v7 single-page application deployed on Cloudflare Workers, and the backend is an Express REST API deployed on Render.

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

- Node.js
- Express
- JSON file storage
- CORS

### Deployment & Tooling

- Cloudflare Workers (static assets + SPA fallback)
- Wrangler CLI
- Render (backend API)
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
   │
   ▼
React SPA (Cloudflare Workers)
   │  fetch()
   ▼
Express REST API (Render)
   │
   ▼
events.json
```

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/events` | List all events |
| GET | `/events/:id` | Get a single event |
| POST | `/events` | Create an event |
| PATCH | `/events/:id` | Update an event |
| DELETE | `/events/:id` | Delete an event |

## Live Links

- **App:** https://event-announcement-app.arian-akbarian83.workers.dev
- **API:** https://event-announcement-app.onrender.com

> The backend runs on Render's free tier, so the first request after a period of inactivity may take a moment while the service wakes up.
