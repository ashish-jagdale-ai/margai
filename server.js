import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import multer from "multer";
import { GoogleGenAI, createPartFromBase64 } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 8080;
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_USE_VERTEXAI = process.env.GEMINI_USE_VERTEXAI === "true";
const GOOGLE_MAPS_SERVER_KEY = process.env.GOOGLE_MAPS_SERVER_KEY || "";
const GOOGLE_MAPS_BROWSER_KEY = process.env.GOOGLE_MAPS_BROWSER_KEY || "";

// Load curated Pune hubs dataset and verified Metro lines once at startup
const hubsPath = path.join(__dirname, "data", "pune-hubs.json");
const hubsPayload = JSON.parse(fs.readFileSync(hubsPath, "utf8"));
const HUBS = Array.isArray(hubsPayload.hubs) ? hubsPayload.hubs : [];
const METRO_LINES = hubsPayload.metroLines || {};
const HUBS_DISCLAIMER = hubsPayload.disclaimer || "";

const ai = GEMINI_API_KEY
  ? new GoogleGenAI(
      GEMINI_USE_VERTEXAI
        ? { vertexai: true, apiKey: GEMINI_API_KEY, httpOptions: { timeout: 120000 } }
        : { apiKey: GEMINI_API_KEY, httpOptions: { timeout: 120000 } }
    )
  : null;

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed."));
    }
  },
});

const SUPPORTED_LANGUAGES = new Set(["en", "hi", "mr"]);
const LANGUAGE_LABELS = {
  en: "English",
  hi: "Hindi (Devanagari script, short simple everyday words)",
  mr: "Marathi (Devanagari script, short simple everyday words)",
};

const VALID_PREFERENCES = new Set([
  "cheapest",
  "fastest",
  "least walking",
  "public transport only",
]);

function normalizeLanguage(lang) {
  const code = String(lang || "en").trim().toLowerCase();
  return SUPPORTED_LANGUAGES.has(code) ? code : "en";
}

function normalizePreference(pref) {
  const p = String(pref || "cheapest").trim().toLowerCase();
  return VALID_PREFERENCES.has(p) ? p : "cheapest";
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestHub(lat, lng) {
  const nLat = Number(lat);
  const nLng = Number(lng);
  if (!Number.isFinite(nLat) || !Number.isFinite(nLng)) return null;
  let best = null;
  let bestDist = Infinity;
  for (const hub of HUBS) {
    const dist = haversineKm(nLat, nLng, hub.lat, hub.lng);
    if (dist < bestDist) {
      bestDist = dist;
      best = { ...hub, distanceKmApprox: Number(dist.toFixed(2)) };
    }
  }
  return best;
}

function matchHubsByText(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  const exact = HUBS.filter(
    (hub) => hub.name.toLowerCase() === q || hub.id.toLowerCase() === q
  );
  if (exact.length > 0) return exact;

  const phrase = HUBS.filter((hub) => {
    const haystack = [hub.name, hub.area, ...(hub.landmarks || [])].join(" ").toLowerCase();
    return haystack.includes(q);
  });
  if (phrase.length > 0) return phrase.slice(0, 2);

  const tokens = q.split(/[\s,/-]+/).filter((t) => t.length >= 3);
  return HUBS.filter((hub) => {
    const haystack = [
      hub.id,
      hub.name,
      hub.area,
      hub.nearestMetro,
      hub.nearestBusStand,
      ...(hub.landmarks || []),
    ]
      .join(" ")
      .toLowerCase();
    return tokens.some((tok) => haystack.includes(tok));
  }).slice(0, 2);
}

function compactHub(hub) {
  return {
    name: hub.name,
    area: hub.area,
    nearestMetro: hub.nearestMetro,
    nearestBusStand: hub.nearestBusStand,
    lastMile: hub.lastMileOptions,
    ...(hub.distanceKmApprox !== undefined ? { distanceKmApprox: hub.distanceKmApprox } : {}),
  };
}

function buildHubContext(from, to, lat, lng) {
  const coreIds = new Set([
    "civil-court-interchange",
    "shivajinagar",
    "ramwadi",
    "pune-railway-station",
    "swargate",
    "pcmc",
  ]);
  const matchedFrom = matchHubsByText(from);
  const matchedTo = matchHubsByText(to);
  const nearest = findNearestHub(lat, lng);

  const selected = new Map();
  for (const h of [...matchedFrom, ...matchedTo]) {
    selected.set(h.id, compactHub(h));
  }
  if (nearest) {
    selected.set(nearest.id, compactHub(nearest));
  }
  for (const h of HUBS) {
    if (coreIds.has(h.id) && !selected.has(h.id)) {
      selected.set(h.id, compactHub(h));
    }
  }

  // If either endpoint isn't in curated hubs, add minimal hub index instead of full verbose objects
  const extraHubHints =
    matchedFrom.length === 0 || matchedTo.length === 0
      ? HUBS.filter((h) => !selected.has(h.id)).map((h) => ({
          name: h.name,
          nearestMetro: h.nearestMetro,
        }))
      : undefined;

  return {
    nearestHubToUser: nearest ? compactHub(nearest) : null,
    matchedFromHubs: matchedFrom.map((h) => h.name),
    matchedToHubs: matchedTo.map((h) => h.name),
    metroLines: METRO_LINES,
    hubs: Array.from(selected.values()),
    ...(extraHubHints ? { otherPuneHubs: extraHubHints } : {}),
  };
}

async function fetchGoogleMapsTransit(from, to, lat, lng) {
  if (!GOOGLE_MAPS_SERVER_KEY) {
    return { available: false, reason: "GOOGLE_MAPS_SERVER_KEY not configured" };
  }

  const originParam =
    Number.isFinite(Number(lat)) &&
    Number.isFinite(Number(lng)) &&
    (!from || /my location|current location|near /i.test(from))
      ? `${Number(lat)},${Number(lng)}`
      : `${from}, Pune, Maharashtra, India`;

  const destinationParam = `${to}, Pune, Maharashtra, India`;

  const url = new URL("https://maps.googleapis.com/maps/api/directions/json");
  url.searchParams.set("origin", originParam);
  url.searchParams.set("destination", destinationParam);
  url.searchParams.set("mode", "transit");
  url.searchParams.set("alternatives", "true");
  url.searchParams.set("region", "in");
  url.searchParams.set("key", GOOGLE_MAPS_SERVER_KEY);

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) {
      return { available: false, reason: `HTTP ${res.status}` };
    }
    const data = await res.json();
    if (data.status !== "OK" || !Array.isArray(data.routes) || data.routes.length === 0) {
      return { available: false, reason: data.status || "NO_ROUTES" };
    }

    const routes = data.routes.slice(0, 2).map((route) => {
      const leg = route.legs?.[0];
      const steps = (leg?.steps || []).map((step) => {
        const base = {
          mode: step.travel_mode,
          instruction: (step.html_instructions || "")
            .replace(/<[^>]+>/g, " ")
            .replace(/\s+/g, " ")
            .trim(),
          distance: step.distance?.text || "",
          duration: step.duration?.text || "",
        };
        if (step.transit_details) {
          const td = step.transit_details;
          base.transit = {
            vehicleType: td.line?.vehicle?.type || "",
            lineShortName: td.line?.short_name || "",
            lineName: td.line?.name || "",
            headsign: td.headsign || "",
            departureStop: td.departure_stop?.name || "",
            arrivalStop: td.arrival_stop?.name || "",
            numStops: td.num_stops ?? null,
          };
        }
        return base;
      });
      return {
        summary: route.summary || "",
        distanceApprox: leg?.distance?.text || "",
        durationApprox: leg?.duration?.text || "",
        fare: route.fare?.text || null,
        steps,
      };
    });

    return { available: true, routes };
  } catch (err) {
    return { available: false, reason: err?.message || "Directions request failed" };
  }
}

function parseGeminiJson(text) {
  if (!text || typeof text !== "string") {
    throw new Error("Empty response from Gemini.");
  }
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  return JSON.parse(candidate);
}

function classifyGeminiError(err) {
  const status = err?.status ?? err?.statusCode ?? err?.code ?? null;
  const msg = String(err?.message || err || "Unknown error");
  const isJsonErr =
    err instanceof SyntaxError || /empty response from gemini|unexpected token|json/i.test(msg);
  const isTimeout =
    err?.name === "AbortError" ||
    err?.name === "TimeoutError" ||
    /timeout|timed out|etimedout|deadline_exceeded|aborted/i.test(msg);
  const isNonRetryableAuthOrBadReq =
    !isTimeout &&
    !isJsonErr &&
    (status === 400 || status === 401 || status === 403 || status === 404);

  let category = "api";
  let retryable = true;
  if (isTimeout) {
    category = "timeout";
  } else if (isJsonErr) {
    category = "invalid_json";
  } else if (isNonRetryableAuthOrBadReq) {
    retryable = false;
  }

  return { category, status, msg, retryable };
}

function formatGeminiErrorMessage(info, attempts) {
  if (info.category === "timeout") {
    return `Gemini request timed out after ${attempts} attempt(s) (120s limit). Please try again.`;
  }
  if (info.category === "invalid_json") {
    return `Gemini returned empty or invalid JSON after ${attempts} attempt(s): ${info.msg}`;
  }
  const statusTag = info.status ? `status ${info.status}` : "network/API error";
  return `Gemini API error (${statusTag}): ${info.msg}`;
}

async function generateJsonWithRetry({ model, contents, config, label }) {
  const maxAttempts = 3;
  let lastInfo = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const t0 = Date.now();
    try {
      const response = await ai.models.generateContent({ model, contents, config });
      const parsed = parseGeminiJson(response.text);
      const elapsedMs = Date.now() - t0;
      console.log(`[${label}] attempt ${attempt}/${maxAttempts} succeeded in ${elapsedMs}ms`);
      return parsed;
    } catch (err) {
      const elapsedMs = Date.now() - t0;
      lastInfo = classifyGeminiError(err);
      console.warn(
        `[${label}] attempt ${attempt}/${maxAttempts} failed in ${elapsedMs}ms (${lastInfo.category}): ${lastInfo.msg}`
      );
      if (!lastInfo.retryable || attempt === maxAttempts) {
        const finalError = new Error(formatGeminiErrorMessage(lastInfo, attempt));
        finalError.httpStatus = lastInfo.category === "timeout" ? 504 : 502;
        finalError.details = lastInfo.msg;
        throw finalError;
      }
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }
}

function extractMetroLineTag(text) {
  const s = String(text || "").toLowerCase();
  if (!/metro|मेट्रो/i.test(s)) return null;
  if (/pink|पिंक|line 3/i.test(s)) return "pink";
  if (/aqua|अॅक्वा|एक्वा/i.test(s)) return "aqua";
  if (/purple|पर्पल/i.test(s)) return "purple";
  return null;
}

function dedupeConsecutiveSteps(steps) {
  if (!Array.isArray(steps)) return [];
  const cleaned = [];
  let prevNorm = "";
  let prevLine = null;

  for (const raw of steps) {
    const step = String(raw || "").trim();
    if (!step) continue;
    const norm = step.toLowerCase().replace(/\s+/g, " ");
    if (norm === prevNorm) continue;

    const line = extractMetroLineTag(step);
    // Avoid consecutive duplicate legs describing the exact same single metro line ride
    if (line && line === prevLine && norm.length < 160 && !/change|switch|interchange|exit|उतर|बदल/i.test(norm)) {
      continue;
    }
    cleaned.push(step);
    prevNorm = norm;
    if (line) prevLine = line;
  }
  return cleaned;
}

const PLAN_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    language: { type: "string", enum: ["en", "hi", "mr"] },
    from: { type: "string" },
    to: { type: "string" },
    bestPlan: {
      type: "object",
      properties: {
        boardAt: { type: "string" },
        firstVehicle: { type: "string" },
        direction: { type: "string" },
        stops: { type: "string" },
        getOffAt: { type: "string" },
        exit: { type: "string" },
        lastMile: { type: "string" },
        steps: { type: "array", items: { type: "string" } },
        totalTimeApprox: { type: "string" },
        totalCostApprox: { type: "string" },
      },
      required: [
        "boardAt",
        "firstVehicle",
        "direction",
        "stops",
        "getOffAt",
        "exit",
        "lastMile",
        "steps",
        "totalTimeApprox",
        "totalCostApprox",
      ],
    },
    otherOptions: {
      type: "array",
      minItems: 2,
      maxItems: 2,
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          summary: { type: "string" },
          totalTimeApprox: { type: "string" },
          totalCostApprox: { type: "string" },
          walking: { type: "string" },
        },
        required: ["name", "summary", "totalTimeApprox", "totalCostApprox", "walking"],
      },
    },
    note: { type: "string" },
  },
  required: ["language", "from", "to", "bestPlan", "otherOptions", "note"],
};

const PHOTO_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    language: { type: "string", enum: ["en", "hi", "mr"] },
    isCorrect: { anyOf: [{ type: "boolean" }, { type: "null" }] },
    boardSays: { type: "string" },
    destination: { type: "string" },
    verdict: { type: "string" },
    whatToDoNext: { type: "string" },
    confidenceNote: { type: "string" },
  },
  required: [
    "language",
    "isCorrect",
    "boardSays",
    "destination",
    "verdict",
    "whatToDoNext",
    "confidenceNote",
  ],
};

// Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", model: GEMINI_MODEL });
});

app.get("/api/hubs", (_req, res) => {
  res.json({
    hubs: HUBS,
    metroLines: METRO_LINES,
    disclaimer: HUBS_DISCLAIMER,
    mapsBrowserKey: GOOGLE_MAPS_BROWSER_KEY,
  });
});

app.post("/api/plan", async (req, res) => {
  req.setTimeout(380000);
  res.setTimeout(380000);
  try {
    if (!ai) {
      return res.status(503).json({
        error: "GEMINI_API_KEY is not configured on the server. Add it to .env and restart.",
      });
    }

    const from = String(req.body?.from || "").trim();
    const to = String(req.body?.to || "").trim();
    const language = normalizeLanguage(req.body?.language);
    const preference = normalizePreference(req.body?.preference);
    const lat = req.body?.lat ?? null;
    const lng = req.body?.lng ?? null;

    if (!from || !to) {
      return res.status(400).json({ error: "Both 'from' and 'to' locations are required." });
    }

    const [hubContext, mapsTransit] = await Promise.all([
      Promise.resolve(buildHubContext(from, to, lat, lng)),
      fetchGoogleMapsTransit(from, to, lat, lng),
    ]);

    const systemInstruction = `You are MargAI ("Sahi Marg, AI ke saath"), a Pune urban mobility assistant.
STRICT RULES:
1. Language: Write ALL human-readable text strictly in ${LANGUAGE_LABELS[language]}. Set "language" to "${language}". Use short, simple, everyday words.
2. Verified Pune Metro Network (Nov 2026):
   - Pune Metro currently operates THREE lines meeting at Civil Court Interchange (District Court / Civil Court):
     a) Purple Line (purple_line_open): 14 stations from PCMC to Swargate.
     b) Aqua Line (aqua_line_open): 16 stations from Vanaz to Ramwadi.
     c) Pink Line 3 (pink_line_3_open): 17 operational stations from Maan / Hinjawadi Phase II / Phase I / Wakad Chowk / Mahalunge / Mitcon Balewadi / R K Laxman Museum / Aundh / Sakal Nagar / SPPU / Agriculture College to District Court / Civil Court.
   - CRITICAL: NEVER route passengers to board or alight at any station listed in "pink_line_3_not_open_yet" (Balewadi High Street, Balewadi Phata, Baner Gaon, Baner Pashan Link Road, Bhosalenagar-RBI, Shivaji Nagar Line 3). Always route to the nearest OPEN station instead (such as Mitcon Balewadi, R K Laxman Museum, Wakad Chowk, Aundh, Agriculture College, or District Court / Civil Court).
   - INTERCHANGE TICKET RULE: Whenever a journey switches between Pink Line 3 and Purple Line or Aqua Line at Civil Court Interchange (District Court / Civil Court), explicitly mention that the rider needs a separate QR ticket for Pink Line 3 vs Aqua/Purple Line.
3. No Duplicate Legs: NEVER repeat the same metro line or transit leg consecutively in "steps" or summary fields. List each metro line once in chronological travel order (e.g., Bus -> Aqua Line -> Pink Line 3 -> Walk).
4. Grounding: Ground every trip ONLY in the provided Pune hubs + metroLines dataset and (if available) Google Maps Directions transit data.
   - NEVER invent metro stations, bus stops, PMPML bus numbers, exact fares, or live schedules.
   - If a specific PMPML bus number or exit gate is NOT in the provided Google Maps data, do NOT make up a number or gate letter—say "Check route board / ask conductor for PMPML bus toward <hub>" or "Main station exit toward <landmark>".
5. Approximate labels: Every timing and cost MUST explicitly say APPROXIMATE (e.g., "Approx. 65–85 mins", "Approx. ₹40–₹80" in English; "लगभग ..." in Hindi; "सुमारे ..." in Marathi).
6. Compare 3 total options across bestPlan (1 option) + otherOptions (exactly 2 options), covering these 3 modes:
   - Metro + Walk
   - Metro + PMPML Bus
   - Direct Cab/Auto
   Pick which one goes into "bestPlan" by strictly respecting user preference "${preference}":
   - "cheapest": choose Metro + PMPML Bus or Metro + Walk as bestPlan.
   - "fastest": choose Direct Cab/Auto or fastest Metro line combo (e.g. Pink/Aqua/Purple Line) as bestPlan.
   - "least walking": choose Direct Cab/Auto or Metro + PMPML Bus / Auto with minimal walking.
   - "public transport only": bestPlan MUST be Metro + PMPML Bus or Metro + Walk (never Direct Cab/Auto as bestPlan; keep Direct Cab/Auto in otherOptions only as a reference comparison).
7. Output ONLY valid JSON matching the requested schema. No markdown, no extra keys.`;

    const prompt = JSON.stringify({
      request: {
        from,
        to,
        preference,
        language,
        userCoordinates:
          lat !== null && lng !== null ? { lat: Number(lat), lng: Number(lng) } : null,
      },
      puneTransitContext: hubContext,
      googleMapsTransitData: mapsTransit,
      disclaimerReference: HUBS_DISCLAIMER,
    });

    const parsed = await generateJsonWithRetry({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseJsonSchema: PLAN_RESPONSE_SCHEMA,
        thinkingConfig: { thinkingLevel: "LOW" },
      },
      label: "plan",
    });

    const normalized = {
      language,
      from: String(parsed.from || from),
      to: String(parsed.to || to),
      bestPlan: {
        boardAt: String(parsed.bestPlan?.boardAt || ""),
        firstVehicle: String(parsed.bestPlan?.firstVehicle || ""),
        direction: String(parsed.bestPlan?.direction || ""),
        stops: String(parsed.bestPlan?.stops || ""),
        getOffAt: String(parsed.bestPlan?.getOffAt || ""),
        exit: String(parsed.bestPlan?.exit || ""),
        lastMile: String(parsed.bestPlan?.lastMile || ""),
        steps: dedupeConsecutiveSteps(parsed.bestPlan?.steps),
        totalTimeApprox: String(parsed.bestPlan?.totalTimeApprox || "Approx. N/A"),
        totalCostApprox: String(parsed.bestPlan?.totalCostApprox || "Approx. N/A"),
      },
      otherOptions: Array.isArray(parsed.otherOptions)
        ? parsed.otherOptions.slice(0, 2).map((opt) => ({
            name: String(opt?.name || ""),
            summary: String(opt?.summary || ""),
            totalTimeApprox: String(opt?.totalTimeApprox || "Approx. N/A"),
            totalCostApprox: String(opt?.totalCostApprox || "Approx. N/A"),
            walking: String(opt?.walking || ""),
          }))
        : [],
      note: String(parsed.note || HUBS_DISCLAIMER),
    };

    res.json(normalized);
  } catch (err) {
    console.error("Error in /api/plan:", err);
    res.status(err?.httpStatus || 500).json({
      error: err?.message || "Could not generate trip plan right now.",
      details: err?.details || err?.message || "Unknown error",
    });
  }
});

app.post("/api/photo", (req, res) => {
  req.setTimeout(380000);
  res.setTimeout(380000);
  upload.single("photo")(req, res, async (uploadErr) => {
    if (uploadErr) {
      const msg =
        uploadErr.code === "LIMIT_FILE_SIZE"
          ? "Photo is too large. Please upload an image under 5 MB."
          : uploadErr.message || "Invalid photo upload.";
      return res.status(400).json({ error: msg });
    }

    try {
      if (!ai) {
        return res.status(503).json({
          error: "GEMINI_API_KEY is not configured on the server. Add it to .env and restart.",
        });
      }

      if (!req.file || !req.file.buffer) {
        return res.status(400).json({ error: "Please attach a photo of a bus or metro signboard." });
      }

      const destination = String(req.body?.destination || "").trim();
      const language = normalizeLanguage(req.body?.language);
      const lat = req.body?.lat ?? null;
      const lng = req.body?.lng ?? null;

      if (!destination) {
        return res.status(400).json({ error: "Please enter your destination first." });
      }

      const nearestHub = findNearestHub(lat, lng);
      const matchedDestinationHubs = matchHubsByText(destination);

      const systemInstruction = `You are MargAI ("Sahi Marg, AI ke saath"), helping a Pune commuter verify a bus stop board, PMPML bus destination board, or Pune Metro platform/direction signboard from a photo.
STRICT RULES:
1. Language: Write ALL human-readable fields strictly in ${LANGUAGE_LABELS[language]}. Set "language" to "${language}". Use short, simple words.
2. Honesty & Safety (CRITICAL):
   - Read only text actually visible in the image (English, Marathi, or Hindi). Never hallucinate text that is not visible.
   - Set "isCorrect" to:
     * true -> ONLY if the signboard clearly matches the user's destination OR is clearly the correct Pune transit direction/line (Purple, Aqua, or Pink Line 3) toward that destination.
     * false -> if the signboard clearly shows a different stop, wrong direction, or wrong route away from the destination.
     * null -> if the image is blurry, dark, cut off, too far, unreadable, not a transit signboard, or you are unsure. NEVER guess true when unsure!
3. Give one clear, practical "whatToDoNext" instruction in short words (e.g., ask for a closer steady photo if unclear; board or wait if correct; cross to the opposite platform/stop if wrong).
4. Grounding: Use the provided Pune hubs and Metro lines context only to understand Pune place names and connections. Never invent bus numbers or live timings.
5. Output ONLY valid JSON matching the requested schema.`;

      const responseTextPrompt = JSON.stringify({
        destination,
        language,
        nearestHubToUser: nearestHub ? compactHub(nearestHub) : null,
        destinationHubMatches: matchedDestinationHubs.map(compactHub),
        metroLines: METRO_LINES,
        task: "Read the signboard in the attached photo and tell the commuter whether this board/stop/platform matches their destination.",
      });

      const base64Image = req.file.buffer.toString("base64");
      const mimeType = req.file.mimetype || "image/jpeg";

      const parsed = await generateJsonWithRetry({
        model: GEMINI_MODEL,
        contents: [responseTextPrompt, createPartFromBase64(base64Image, mimeType)],
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseJsonSchema: PHOTO_RESPONSE_SCHEMA,
          thinkingConfig: { thinkingLevel: "LOW" },
        },
        label: "photo",
      });
      let isCorrect = null;
      if (parsed.isCorrect === true) isCorrect = true;
      else if (parsed.isCorrect === false) isCorrect = false;

      res.json({
        language,
        isCorrect,
        boardSays: String(parsed.boardSays || ""),
        destination: String(parsed.destination || destination),
        verdict: String(parsed.verdict || ""),
        whatToDoNext: String(parsed.whatToDoNext || ""),
        confidenceNote: String(parsed.confidenceNote || ""),
      });
    } catch (err) {
      console.error("Error in /api/photo:", err);
      res.status(err?.httpStatus || 500).json({
        error: err?.message || "Could not read the signboard right now.",
        details: err?.details || err?.message || "Unknown error",
      });
    }
  });
});

// Fallback to index.html for GET /
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const server = app.listen(PORT, () => {
  console.log(
    `MargAI server listening on http://localhost:${PORT} (model: ${GEMINI_MODEL}, vertexai: ${GEMINI_USE_VERTEXAI})`
  );
});
server.requestTimeout = 385000;
server.headersTimeout = 390000;
