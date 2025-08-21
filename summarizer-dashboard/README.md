# Book/Article Summarizer Dashboard

React + Tailwind frontend, Node/Express backend. Paste a URL, fetch metadata and summary (SMMRY API if available, with local fallback). Save to a reading list with categories and status.

## Quick Start

### 1) Install & run server
```bash
cd server
npm i
npm run dev
# server at http://localhost:4000
```

> Optional: set `SMMRY_API_KEY` in `server/.env` for better summaries.

### 2) Install & run client
```bash
cd ../client
npm i
npm run dev
# open the printed local URL (e.g., http://localhost:5173)
```

Paste any article URL → preview + summary → Save to Reading List.
