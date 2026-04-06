# Saved Searches Application

A React + MongoDB app for saving and replaying user search filters.

## Features

- Save labeled search parameters (`label`, `query_params`)
- List user's saved searches
- Re-run any saved search with one click
- Limit: 20 saved searches per user

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express + MongoDB

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in `backend/` using `backend/.env.example`.

3. Start the app:

```bash
npm run dev
```

4. Visit `http://localhost:5173`

## API Endpoints

- `GET /api/saved-searches`
- `POST /api/saved-searches`
- `POST /api/saved-searches/:id/run`
