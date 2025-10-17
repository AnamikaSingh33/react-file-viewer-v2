# React File Viewer v2


A lightweight Vite + React app (plain CSS) that implements:
- Dashboard with paginated, searchable, sortable table of uploaded files
- Upload dialog to add PDF/images (stored as data URLs in `db.json`)
- Detail view with left list and right preview, Next/Prev navigation
- Selected file and pagination persist on refresh via `localStorage` (no query params)
- Uses `@tanstack/react-query` and `json-server` (mock API)


## Setup
1. `npm install`
2. Start JSON server: `npm run json-server` (runs at http://localhost:4000)
3. Start dev server: `npm run dev`
4. Open the site (usually http://localhost:5173)


To start both concurrently: `npm run start:all` (requires `concurrently`)


## Notes
- For production you should replace `json-server` with a real API.
- Files are saved as data URLs inside `db.json` so previews work without separate storage.
