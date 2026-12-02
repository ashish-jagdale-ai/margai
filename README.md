# MargAI

**Sahi Marg, AI ke saath — Your path, guided by AI**

MargAI is a multilingual, vision-first journey planner for Pune, built for college students, Hinjewadi commuters, first-time transit riders, and visitors who struggle to combine PMPML buses, Pune Metro, and last-mile travel in one clear plan.

> Built for **GDG Pune — Build with Gemini: Pune Metro Edition** (Pre DevFest Pune 2026), **Track 01: Urban Mobility**.
> Team: Ashish Jagdale and Sarth Gajendra Dharmale.

## The problem

A typical Pune commute, such as Ajeenkya DY Patil University (Lohegaon) to Hinjewadi Phase 2, requires chaining a city bus, a metro ride, and a last-mile walk or auto. Riders get stuck over which stand to use, which direction to board, which exit to take, and whether a Marathi or English signboard matches their route.

## What MargAI does

Two flows, powered by `gemini-3.8-flash` via Google AI Studio:

### 1. Smart Route Comparison

Users enter From, To, language (English, Hindi, or Marathi), and a preference — cheapest, fastest, least walking, or public transport only. Gemini returns structured JSON comparing:

- Metro + Walk
- Metro + PMPML Bus
- Direct Cab/Auto

Each option comes with step-by-step directions and approximate time and cost.

### 2. Photo Check

Riders snap a photo of any bus stand or metro signboard. Gemini's multimodal vision reads the board and returns a simple Yes/No verdict and the next step in the rider's language — or asks for a closer photo if it is blurry.

## Grounding rules

- Grounded in Google Maps transit data and a curated Pune hubs dataset.
- Never invents bus numbers, stations, fares, or timings.
- Time and cost are always labelled approximate.
- No live PMPML tracking or live metro timings are claimed.

## Planned stack

- Frontend: HTML, CSS, JavaScript — mobile-first, large text, no sign-up
- Backend: Node.js + Express (Gemini API key only in backend / Cloud Run environment variables, never in the frontend)
- AI: Gemini API (`gemini-3.8-flash`)
- Maps: Google Maps Platform (Maps, Places, Directions, Geocoding) + browser Geolocation
- Hosting: Google Cloud Run (public, no sign-up)

## Status

- **Stage 1 (idea):** submitted on Luma, 2–3 December 2026.
- **Stage 2 (final build):** prototype to be built on 5 December 2026 — live Cloud Run URL and demo video to follow here.
- This repository currently holds the project README. Application code will be added on 5 December 2026.

## Links

- Live app (Cloud Run): coming soon
- Demo video: coming soon
- Event: https://luma.com/p0js3216
