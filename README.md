# Campus Lost and Found Portal

A React, Express, and MongoDB practice project for reporting and managing lost and found campus items.

Live site: https://campus-lost-found-web-nags.onrender.com

API: https://campus-lost-found-api-8pjb.onrender.com

## Features

- Dashboard counts for total, lost, found, open, and returned reports
- Report a lost or found item with validation
- Browse reports with item-name search and type/category filters
- View item details and update status to Open, Claimed, or Returned
- Delete reports
- REST API backed by Mongoose and MongoDB

## Run locally

1. Install Node.js 18 or newer and start MongoDB.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`.
3. In `backend`, run `npm install` and `npm run dev`.
4. In `frontend`, copy `.env.example` to `.env`, run `npm install`, then run `npm run dev`.

The frontend uses `http://localhost:5000/api` by default.

## API routes

- `POST /api/items`
- `GET /api/items`
- `GET /api/items/:id`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`
- `GET /api/dashboard`

## Render

The included `render.yaml` defines a Node API and a static Vite site. Create a Render Blueprint from this repository, then provide a MongoDB connection string when prompted for `MONGODB_URI`.
