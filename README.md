# MargAI
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Cloud%20Run-4285F4)](https://margai-1486793548.asia-south1.run.app/)
[![Demo Video](https://img.shields.io/badge/Demo%20Video-YouTube-FF0000)](https://youtu.be/X_AHzKgCTCI)

**Sahi Marg, AI ke saath — Your path, guided by AI**

**Live demo:** [margai-1486793548.asia-south1.run.app](https://margai-1486793548.asia-south1.run.app/) — deployed on Google Cloud Run, no sign-in needed.

**Demo video (80s):** [Watch on YouTube](https://youtu.be/X_AHzKgCTCI) — Trip Planner in English, Hindi and Marathi, the best plan, and Photo Check's green YES verdict.

MargAI is a multilingual (`en`, `hi`, `mr`), vision-first urban mobility assistant for Pune. Built for college students, Hinjewadi IT commuters, first-time transit riders, and visitors, it combines Pune Metro (Purple, Aqua, and Pink Line 3), PMPML buses, and last-mile travel into clear, grounded instructions—plus instant signboard verification from a camera photo.

> Built for **GDG Pune — Build with Gemini: Pune Metro Edition** (Pre DevFest Pune 2026), **Track 01: Urban Mobility**.
> Team: MargAI (Solo — Ashish Jagdale).

## Try it in 2 minutes
1. Open the [live demo](https://margai-1486793548.asia-south1.run.app/).
2. **Trip Planner:** From `ADYPU Lohegaon` → To `Hinjewadi Phase 2` → **Find Best Route**. Compare Metro + Walk, Metro + Bus, and Cab/Auto — every time and fare is labelled APPROXIMATE.
3. **Photo Check:** open the Photo Check tab, snap or upload a photo of a metro signboard or bus stop board, and get a green / red / amber verdict on whether it matches your destination.
4. Switch language with **EN / हिंदी / मराठी** — the whole planner works in all three.

## Screenshots
| Trip Planner | Best Plan | Photo Check |
| --- | --- | --- |
| ![Trip Planner with live Pune map](docs/screenshots/trip-planner.png) | ![Best plan with mode pills](docs/screenshots/best-plan.png) | ![Photo Check green YES verdict](docs/screenshots/photo-check.png) |
| Planner + live Google Map | ADYPU → Hinjawadi, 75–95 mins, ₹65–₹85 | Gemini confirms a Civil Court signboard |

---

## Features

1. **City-Wide Pune Route Comparison (`POST /api/plan`)**
   - Search any From → To across Pune (40 curated Pune hubs + GPS location + swap button) with **Language** (`EN`, `हिंदी`, `मराठी`) and **Preference** (`Cheapest`, `Fastest`, `Least Walking`, `Public Only`).
   - Grounded in `data/pune-hubs.json` (Purple Line 14 stations, Aqua Line 16 stations, Pink Line 3's 17 operational stations from Maan to District Court / Civil Court, and 6 not-yet-open Line 3 stations explicitly excluded) plus optional Google Maps Directions API (`mode=transit`).
   - Compares **3 options** across `bestPlan` and `otherOptions`: **Metro + Walk**, **Metro + PMPML Bus**, and **Direct Cab/Auto**, with separate QR ticket reminders at Civil Court Interchange when switching between Pink Line 3 and Purple/Aqua lines.
   - Every timing and cost is clearly labelled **APPROXIMATE**.

2. **Photo Check — Dark Vision Scanner (`POST /api/photo`)**
   - Snap or upload a photo of any PMPML bus stop board, bus front board, or Pune Metro signboard.
   - Client-side canvas resizes images to max `1024px` JPEG (`0.75` quality) before uploading via `FormData` (`5 MB` limit via `multer` memory storage).
   - Gemini multimodal vision reads English, Marathi, or Hindi text and returns a high-contrast verdict sheet:
     - **Emerald Green (`isCorrect: true`)**: Correct stop / direction
     - **Rose Red (`isCorrect: false`)**: Wrong stop / direction
     - **Amber (`isCorrect: null`)**: Blurry or unreadable—asks for a closer photo instead of guessing

## Tech Stack
- **Runtime:** Node.js 20 + Express (ESM)
- **AI:** Google Gemini (`gemini-3.8-flash`) via the official `@google/genai` SDK — trip planning and multimodal Photo Check
- **Maps:** Google Maps Platform — Directions API for transit grounding, Maps JavaScript API for the live map
- **Deploy:** Docker → Google Cloud Run (asia-south1)

---

## Architecture

```text
margai/
├── data/
│   └── pune-hubs.json     # Verified Purple/Aqua/Pink Line 3 data + 40 Pune hubs
├── public/
│   ├── index.html         # Modern Citymapper-style Planner + Dark Vision Scanner
│   ├── style.css          # Inter / Plus Jakarta Sans UI + line badges + dark scanner
│   └── app.js             # Geolocation, swap, 40-hub autocomplete, JPEG resize, Maps JS
├── server.js              # Express API + @google/genai (AI Studio / Vertex AI toggle)
├── Dockerfile             # Node 20 Alpine container for Google Cloud Run (port 8080)
├── package.json           # ESM Express app
├── LICENSE                # MIT
├── .env.example           # Environment variable template (no secrets committed)
└── .gitignore             # Ignores node_modules/, .env, .DS_Store
```

### Grounding & Security Rules
- Uses the official `@google/genai` SDK with `process.env.GEMINI_MODEL || "gemini-3.8-flash"` (and optional `GEMINI_USE_VERTEXAI=true`).
- `GEMINI_API_KEY` and `GOOGLE_MAPS_SERVER_KEY` stay strictly on the server (`.env` / Cloud Run env vars), never exposed in frontend code.
- Never invents metro stations, bus numbers, fares, or live schedules; all times and costs are labelled **APPROXIMATE**.

---

## Run Locally

### Prerequisites
- Node.js 20+
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/) (or Vertex AI Express key with `GEMINI_USE_VERTEXAI=true`)
- *(Optional)* Google Maps Platform keys (`GOOGLE_MAPS_SERVER_KEY` for Directions API transit data, `GOOGLE_MAPS_BROWSER_KEY` for the interactive map)

### Steps
```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env
# Edit .env and set GEMINI_API_KEY (and optional GEMINI_USE_VERTEXAI / Google Maps keys)

# 3. Start the server
npm start
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

### API Endpoints
- `GET /api/health` — Returns `{ status: "ok", model }`
- `GET /api/hubs` — Returns `{ hubs, metroLines, disclaimer, mapsBrowserKey }`
- `POST /api/plan` — Returns structured JSON trip plan + 3-option comparison
- `POST /api/photo` — Accepts multipart `photo` + `destination`, `language`, optional `lat`/`lng`

---

## Deploy to Google Cloud Run

```bash
gcloud run deploy margai \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars "GEMINI_MODEL=gemini-3.8-flash" \
  --set-secrets "GEMINI_API_KEY=GEMINI_API_KEY:latest"
```

*(Optionally add `GEMINI_USE_VERTEXAI`, `GOOGLE_MAPS_SERVER_KEY`, and `GOOGLE_MAPS_BROWSER_KEY` as Cloud Run environment variables/secrets.)*

Live deployment: https://margai-1486793548.asia-south1.run.app/
