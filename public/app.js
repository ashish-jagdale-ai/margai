const UI_TEXT = {
  en: {
    tagline: "Sahi Marg, AI ke saath",
    tabPlanner: "Trip Planner",
    tabPhoto: "Photo Check",
    plannerHeading: "Where do you want to go?",
    fromLabel: "From",
    toLabel: "To",
    fromPlaceholder: "Starting area, stop, or hub",
    toPlaceholder: "Destination area, IT park, or station",
    preferenceLabel: "Travel Preference",
    prefCheapest: "Cheapest",
    prefFastest: "Fastest",
    prefLeastWalking: "Least Walking",
    prefPublicOnly: "Public Only",
    findRouteBtn: "Find Best Route",
    linesLegendTitle: "Pune Transit Network",
    mapHeading: "Live Pune Map",
    planningLoading: "Planning your Pune route...",
    bestPlanBadge: "BEST PLAN",
    lblBoardAt: "Board At",
    lblDirectionStops: "Direction & Stops",
    lblGetOffExit: "Get Off & Exit",
    lblLastMile: "Last Mile",
    stepsHeading: "Step-by-Step Directions",
    verifySignboardBtn: "Verify Signboard with Photo Check →",
    otherOptionsHeading: "Compare Other Options",
    scannerChip: "AI VISION SIGNBOARD CHECK",
    photoHeading: "Am I at the Right Stop?",
    photoDesc:
      "Point your camera at any PMPML bus board, stop sign, or Pune Metro signboard. MargAI reads English, Marathi, or Hindi and checks if it leads to your destination.",
    photoDestLabel: "Your Destination",
    photoDestPlaceholder: "Where do you want to go?",
    cameraCta: "Snap or upload a bus / metro signboard",
    cameraHint: "Auto-compressed to JPEG (max 1024px) for fast upload",
    openCameraBtn: "Take Photo",
    galleryBtn: "Gallery",
    retakeBtn: "Retake",
    checkSignboardBtn: "Analyze Signboard with Gemini",
    photoLoading: "Reading signboard with Gemini...",
    lblBoardSays: "Board Says",
    lblYourDest: "Destination",
    lblWhatNext: "What To Do Next",
    footerNote:
      "MargAI — GDG Pune Build with Gemini (Track 01: Urban Mobility). All times & fares are APPROXIMATE.",
    verdictYes: "YES — Correct Stop / Direction",
    verdictNo: "NO — Wrong Stop / Direction",
    verdictUnclear: "UNCLEAR — Take Closer Photo",
    walkingLabel: "Walk",
    nearPrefix: "Near",
    geoLoading: "Finding nearest Pune hub...",
    geoUnsupported: "Location is not supported in this browser.",
    geoDenied: "Could not access GPS. Please type your starting area.",
    missingRouteInputs: "Please enter both From and To locations.",
    missingPhotoDest: "Please enter your destination first.",
    missingPhotoFile: "Please take or choose a signboard photo first.",
    mapReady: "Google Maps Live",
    mapNoKey: "Hub Preview (Add Browser Key for Map)",
    mapUnavailable: "Live map unavailable — showing hub preview",
    hubCountLabel: "Pune Hubs",
  },
  hi: {
    tagline: "सही मार्ग, AI के साथ",
    tabPlanner: "यात्रा योजना",
    tabPhoto: "फोटो जाँच",
    plannerHeading: "आपको कहाँ जाना है?",
    fromLabel: "कहाँ से",
    toLabel: "कहाँ तक",
    fromPlaceholder: "शुरुआती इलाका, स्टॉप या हब",
    toPlaceholder: "मंज़िल, आईटी पार्क या स्टेशन",
    preferenceLabel: "यात्रा की पसंद",
    prefCheapest: "सबसे सस्ता",
    prefFastest: "सबसे तेज़",
    prefLeastWalking: "कम पैदल",
    prefPublicOnly: "सिर्फ बस / मेट्रो",
    findRouteBtn: "सबसे सही रास्ता खोजें",
    linesLegendTitle: "पुणे ट्रांज़िट नेटवर्क",
    mapHeading: "पुणे मार्ग मानचित्र",
    planningLoading: "आपका पुणे मार्ग तैयार हो रहा है...",
    bestPlanBadge: "सबसे सही मार्ग",
    lblBoardAt: "यहाँ से बैठें",
    lblDirectionStops: "दिशा और स्टॉप",
    lblGetOffExit: "यहाँ उतरें और बाहर निकलें",
    lblLastMile: "आखिरी सफर (Last Mile)",
    stepsHeading: "कदम-दर-कदम निर्देश",
    verifySignboardBtn: "फोटो से साइनबोर्ड जांचें →",
    otherOptionsHeading: "अन्य विकल्पों की तुलना",
    scannerChip: "AI विज़न साइनबोर्ड जाँच",
    photoHeading: "क्या मैं सही स्टॉप पर हूँ?",
    photoDesc:
      "किसी भी PMPML बस बोर्ड, स्टॉप साइन या पुणे मेट्रो साइनबोर्ड की फोटो लें। MargAI अंग्रेजी, मराठी या हिंदी पढ़कर बताता है कि यह आपकी मंज़िल की ओर जाता है या नहीं।",
    photoDestLabel: "आपकी मंज़िल",
    photoDestPlaceholder: "आपको कहाँ जाना है?",
    cameraCta: "बस या मेट्रो साइनबोर्ड की फोटो लें या चुनें",
    cameraHint: "तेज़ अपलोड के लिए फोटो अपने आप छोटी JPEG बनेगी",
    openCameraBtn: "फोटो लें",
    galleryBtn: "गैलरी",
    retakeBtn: "दोबारा लें",
    checkSignboardBtn: "Gemini से साइनबोर्ड जांचें",
    photoLoading: "Gemini साइनबोर्ड पढ़ रहा है...",
    lblBoardSays: "बोर्ड पर लिखा है",
    lblYourDest: "आपकी मंज़िल",
    lblWhatNext: "आगे क्या करें",
    footerNote:
      "MargAI — GDG Pune Build with Gemini (Track 01: Urban Mobility)। सभी समय और किराया लगभग (APPROXIMATE) हैं।",
    verdictYes: "हाँ — सही स्टॉप / दिशा",
    verdictNo: "नहीं — गलत स्टॉप / दिशा",
    verdictUnclear: "अस्पष्ट — पास से साफ फोटो लें",
    walkingLabel: "पैदल",
    nearPrefix: "पास:",
    geoLoading: "नज़दीकी पुणे हब खोजा जा रहा है...",
    geoUnsupported: "यह ब्राउज़र लोकेशन सपोर्ट नहीं करता।",
    geoDenied: "GPS नहीं मिला। कृपया शुरुआती स्थान लिखें।",
    missingRouteInputs: "कृपया शुरुआत और मंज़िल दोनों भरें।",
    missingPhotoDest: "कृपया पहले अपनी मंज़िल लिखें।",
    missingPhotoFile: "कृपया पहले साइनबोर्ड की फोटो लें या चुनें।",
    mapReady: "Google Maps चालू",
    mapNoKey: "हब प्रीव्यू (मैप के लिए Browser Key जोड़ें)",
    mapUnavailable: "Live map unavailable — showing hub preview",
    hubCountLabel: "पुणे हब",
  },
  mr: {
    tagline: "योग्य मार्ग, AI सोबत",
    tabPlanner: "प्रवास नियोजन",
    tabPhoto: "फोटो तपासणी",
    plannerHeading: "तुम्हाला कुठे जायचे आहे?",
    fromLabel: "कुठून",
    toLabel: "कुठे",
    fromPlaceholder: "सुरुवातीचे ठिकाण, थांबा किंवा हब",
    toPlaceholder: "गंतव्य, आयटी पार्क किंवा स्टेशन",
    preferenceLabel: "प्रवासाची पसंती",
    prefCheapest: "सर्वात स्वस्त",
    prefFastest: "सर्वात वेगवान",
    prefLeastWalking: "कमी चालणे",
    prefPublicOnly: "फक्त बस / मेट्रो",
    findRouteBtn: "सर्वोत्तम मार्ग शोधा",
    linesLegendTitle: "पुणे ट्रान्झिट नेटवर्क",
    mapHeading: "पुणे मार्ग नकाशा",
    planningLoading: "तुमचा पुणे मार्ग शोधत आहोत...",
    bestPlanBadge: "सर्वोत्तम मार्ग",
    lblBoardAt: "येथून बसा",
    lblDirectionStops: "दिशा आणि थांबे",
    lblGetOffExit: "येथे उतरा आणि बाहेर पडा",
    lblLastMile: "शेवटचा टप्पा (Last Mile)",
    stepsHeading: "सोप्या पायऱ्या",
    verifySignboardBtn: "फोटोने पाटी तपासा →",
    otherOptionsHeading: "इतर पर्यायांची तुलना",
    scannerChip: "AI व्हिजन पाटी तपासणी",
    photoHeading: "मी योग्य थांब्यावर आहे का?",
    photoDesc:
      "कोणत्याही PMPML बस फलक, स्टॉप पाटी किंवा पुणे मेट्रो पाटीचा फोटो काढा. MargAI इंग्रजी, मराठी किंवा हिंदी वाचून ती तुमच्या गंतव्याकडे जाते का ते सांगते.",
    photoDestLabel: "तुमचे गंतव्य",
    photoDestPlaceholder: "तुम्हाला कुठे जायचे आहे?",
    cameraCta: "बस किंवा मेट्रो पाटीचा फोटो काढा किंवा निवडा",
    cameraHint: "जलद अपलोडसाठी फोटो आपोआप लहान JPEG होईल",
    openCameraBtn: "फोटो काढा",
    galleryBtn: "गॅलरी",
    retakeBtn: "पुन्हा काढा",
    checkSignboardBtn: "Gemini ने पाटी तपासा",
    photoLoading: "Gemini पाटी वाचत आहे...",
    lblBoardSays: "पाटीवर लिहिले आहे",
    lblYourDest: "तुमचे गंतव्य",
    lblWhatNext: "पुढे काय करावे",
    footerNote:
      "MargAI — GDG Pune Build with Gemini (Track 01: Urban Mobility). सर्व वेळा व भाडे अंदाजे (APPROXIMATE) आहेत.",
    verdictYes: "होय — योग्य थांबा / दिशा",
    verdictNo: "नाही — चुकीचा थांबा / दिशा",
    verdictUnclear: "अस्पष्ट — जवळून स्पष्ट फोटो काढा",
    walkingLabel: "चालणे",
    nearPrefix: "जवळ:",
    geoLoading: "जवळचे पुणे हब शोधत आहोत...",
    geoUnsupported: "हा ब्राउझर लोकेशन सपोर्ट करत नाही.",
    geoDenied: "GPS मिळाले नाही. कृपया सुरुवातीचे ठिकाण टाका.",
    missingRouteInputs: "कृपया कुठून आणि कुठे दोन्ही भरा.",
    missingPhotoDest: "कृपया आधी तुमचे गंतव्य भरा.",
    missingPhotoFile: "कृपया आधी पाटीचा फोटो काढा किंवा निवडा.",
    mapReady: "Google Maps सुरू",
    mapNoKey: "हब प्रीव्यू (नकाशासाठी Browser Key जोडा)",
    mapUnavailable: "Live map unavailable — showing hub preview",
    hubCountLabel: "पुणे हब",
  },
};

const state = {
  language: "en",
  preference: "cheapest",
  hubs: [],
  disclaimer: "",
  mapsBrowserKey: "",
  mapsReady: false,
  mapsFailed: false,
  mapsWatchdogTimer: null,
  mapDomObserver: null,
  map: null,
  markers: [],
  polyline: null,
  directionsRenderer: null,
  userLat: null,
  userLng: null,
  nearestHubName: "",
  resizedPhotoBlob: null,
};

// DOM References
const langButtons = document.querySelectorAll(".lang-btn");
const tabButtons = document.querySelectorAll(".nav-pill");
const panelPlanner = document.getElementById("panel-planner");
const panelPhoto = document.getElementById("panel-photo");

const planForm = document.getElementById("plan-form");
const fromInput = document.getElementById("from-input");
const toInput = document.getElementById("to-input");
const swapBtn = document.getElementById("swap-btn");
const geoBtn = document.getElementById("geo-btn");
const geoPill = document.getElementById("geo-pill");
const hubsDatalist = document.getElementById("pune-hubs-list");
const hubCountChip = document.getElementById("hub-count-chip");
const prefTiles = document.querySelectorAll(".pref-tile");
const planSubmitBtn = document.getElementById("plan-submit-btn");

const planLoading = document.getElementById("plan-loading");
const planError = document.getElementById("plan-error");
const planResults = document.getElementById("plan-results");
const segmentedRouteBar = document.getElementById("segmented-route-bar");
const jumpPhotoBtn = document.getElementById("jump-photo-btn");

const mapStatusBadge = document.getElementById("map-status-badge");
const mapCanvas = document.getElementById("map-canvas");
const mapFallback = document.getElementById("map-fallback");

const photoForm = document.getElementById("photo-form");
const photoDestInput = document.getElementById("photo-dest-input");
const photoCameraInput = document.getElementById("photo-camera-input");
const photoGalleryInput = document.getElementById("photo-gallery-input");
const viewfinderEmpty = document.getElementById("viewfinder-empty");
const photoPreviewWrap = document.getElementById("photo-preview-wrap");
const photoPreview = document.getElementById("photo-preview");
const photoPreviewMeta = document.getElementById("photo-preview-meta");
const retakeBtn = document.getElementById("retake-btn");
const photoSubmitBtn = document.getElementById("photo-submit-btn");
const photoLoading = document.getElementById("photo-loading");
const photoError = document.getElementById("photo-error");
const photoResultCard = document.getElementById("photo-result-card");

function t(key) {
  return UI_TEXT[state.language]?.[key] || UI_TEXT.en[key] || key;
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  });
  fromInput.placeholder = t("fromPlaceholder");
  toInput.placeholder = t("toPlaceholder");
  photoDestInput.placeholder = t("photoDestPlaceholder");
  mapStatusBadge.textContent = state.mapsReady
    ? t("mapReady")
    : state.mapsFailed
      ? t("mapUnavailable")
      : t("mapNoKey");
  if (state.hubs.length > 0) {
    hubCountChip.textContent = `${state.hubs.length} ${t("hubCountLabel")}`;
  }
  if (state.nearestHubName) {
    geoPill.textContent = `📍 ${t("nearPrefix")} ${state.nearestHubName}`;
  }
}

function switchTab(tabName) {
  const isPlanner = tabName === "planner";
  tabButtons.forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  panelPlanner.hidden = !isPlanner;
  panelPhoto.hidden = isPlanner;
  if (!isPlanner && toInput.value.trim() && !photoDestInput.value.trim()) {
    photoDestInput.value = toInput.value.trim();
  }
}

function findHubByQuery(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return null;
  const cleaned = q.replace(/^(near|पास:|जवळ:)\s*/i, "");
  return (
    state.hubs.find((h) => h.name.toLowerCase() === cleaned || h.id.toLowerCase() === cleaned) ||
    state.hubs.find(
      (h) =>
        h.name.toLowerCase().includes(cleaned) ||
        cleaned.includes(h.name.toLowerCase()) ||
        h.area.toLowerCase().includes(cleaned) ||
        (h.landmarks || []).some((lm) => lm.toLowerCase().includes(cleaned))
    ) ||
    null
  );
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestHubToCoords(lat, lng) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || state.hubs.length === 0) {
    return null;
  }
  let best = null;
  let bestDist = Infinity;
  for (const hub of state.hubs) {
    const dist = haversineKm(lat, lng, hub.lat, hub.lng);
    if (dist < bestDist) {
      bestDist = dist;
      best = hub;
    }
  }
  return best;
}

function resolvePoint(query, isOrigin) {
  if (
    isOrigin &&
    state.userLat !== null &&
    state.userLng !== null &&
    /near |पास:|जवळ:|my location|current location/i.test(query)
  ) {
    return {
      label: query || "Current Location",
      lat: state.userLat,
      lng: state.userLng,
      hub: findHubByQuery(state.nearestHubName),
    };
  }
  const hub = findHubByQuery(query);
  if (hub) {
    return { label: hub.name, lat: hub.lat, lng: hub.lng, hub };
  }
  return null;
}

function clearMapOverlays() {
  for (const m of state.markers) {
    m.setMap(null);
  }
  state.markers = [];
  if (state.polyline) {
    state.polyline.setMap(null);
    state.polyline = null;
  }
  if (state.directionsRenderer) {
    state.directionsRenderer.setMap(null);
    state.directionsRenderer = null;
  }
}

function renderMapFallback(fromText, toText, fromPoint, toPoint) {
  mapFallback.textContent = "";

  if (state.mapsFailed) {
    const notice = document.createElement("p");
    notice.style.margin = "0 0 8px";
    notice.style.fontSize = "0.84rem";
    notice.style.fontWeight = "700";
    notice.style.color = "#b45309";
    notice.textContent = "Live map unavailable — showing hub preview";
    mapFallback.appendChild(notice);
  }

  const intro = document.createElement("p");
  intro.style.margin = "0 0 8px";
  intro.style.fontWeight = "700";

  if (!fromText && !toText) {
    intro.textContent =
      state.disclaimer ||
      "Select From and To across Pune to view markers, route lines, and nearest Metro/PMPML stops.";
    mapFallback.appendChild(intro);
    return;
  }

  intro.textContent = `${fromText || "Start"} → ${toText || "Destination"}`;
  mapFallback.appendChild(intro);

  const list = document.createElement("ul");
  list.style.margin = "0";
  list.style.paddingLeft = "20px";

  if (fromPoint?.hub) {
    const li = document.createElement("li");
    li.textContent = `${fromPoint.hub.name}: ${fromPoint.hub.nearestMetro} • Bus: ${fromPoint.hub.nearestBusStand}`;
    list.appendChild(li);
  } else if (fromPoint) {
    const li = document.createElement("li");
    li.textContent = `Start GPS: ${fromPoint.lat.toFixed(4)}, ${fromPoint.lng.toFixed(4)}`;
    list.appendChild(li);
  }
  if (toPoint?.hub) {
    const li = document.createElement("li");
    li.textContent = `${toPoint.hub.name}: ${toPoint.hub.nearestMetro} • Bus: ${toPoint.hub.nearestBusStand}`;
    list.appendChild(li);
  }
  if (list.children.length > 0) {
    mapFallback.appendChild(list);
  }
}

function fallbackToHubPreview(reason) {
  if (reason) {
    console.error("[MargAI Maps]", reason);
  }
  if (state.mapsWatchdogTimer) {
    clearTimeout(state.mapsWatchdogTimer);
    state.mapsWatchdogTimer = null;
  }
  if (state.mapDomObserver) {
    state.mapDomObserver.disconnect();
    state.mapDomObserver = null;
  }
  state.mapsReady = false;
  state.mapsFailed = true;
  state.map = null;
  state.markers = [];
  state.polyline = null;
  state.directionsRenderer = null;
  mapCanvas.hidden = true;
  mapCanvas.textContent = "";
  mapFallback.hidden = false;
  mapStatusBadge.textContent = t("mapUnavailable");
  renderMapFallback(
    fromInput.value.trim(),
    toInput.value.trim(),
    resolvePoint(fromInput.value.trim(), true),
    resolvePoint(toInput.value.trim(), false)
  );
}

function watchMapForErrors() {
  if (state.mapDomObserver) {
    state.mapDomObserver.disconnect();
  }
  const checkErrorDom = () => {
    if (mapCanvas.querySelector(".gm-err-container")) {
      const errText = mapCanvas.querySelector(".gm-err-message")?.textContent?.trim();
      fallbackToHubPreview(errText || "Google Maps rendered an error container (.gm-err-container).");
      return true;
    }
    return false;
  };
  if (checkErrorDom()) return;

  state.mapDomObserver = new MutationObserver(() => {
    checkErrorDom();
  });
  state.mapDomObserver.observe(mapCanvas, { childList: true, subtree: true });
}

function renderMapSection(fromText, toText) {
  const fromPoint = resolvePoint(fromText, true);
  const toPoint = resolvePoint(toText, false);

  renderMapFallback(fromText, toText, fromPoint, toPoint);

  if (!state.mapsReady || state.mapsFailed || !window.google?.maps?.Map) {
    mapCanvas.hidden = true;
    mapFallback.hidden = false;
    return;
  }

  mapCanvas.hidden = false;
  mapFallback.hidden = true;

  try {
    if (!state.map) {
      state.map = new google.maps.Map(mapCanvas, {
        center: { lat: 18.545, lng: 73.845 },
        zoom: 12,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      });
      watchMapForErrors();
    }

    clearMapOverlays();

    const bounds = new google.maps.LatLngBounds();
    const points = [];

    if (fromPoint) {
      const pos = { lat: fromPoint.lat, lng: fromPoint.lng };
      points.push(pos);
      bounds.extend(pos);
      state.markers.push(
        new google.maps.Marker({
          position: pos,
          map: state.map,
          label: "A",
          title: `From: ${fromPoint.label}`,
        })
      );
    }

    if (toPoint) {
      const pos = { lat: toPoint.lat, lng: toPoint.lng };
      points.push(pos);
      bounds.extend(pos);
      state.markers.push(
        new google.maps.Marker({
          position: pos,
          map: state.map,
          label: "B",
          title: `To: ${toPoint.label}`,
        })
      );
    }

    if (points.length === 2) {
      state.polyline = new google.maps.Polyline({
        path: points,
        geodesic: true,
        strokeColor: "#2563EB",
        strokeOpacity: 0.85,
        strokeWeight: 5,
      });
      state.polyline.setMap(state.map);
      state.map.fitBounds(bounds, 48);

      try {
        const directionsService = new google.maps.DirectionsService();
        directionsService.route(
          {
            origin: points[0],
            destination: points[1],
            travelMode: google.maps.TravelMode.TRANSIT,
          },
          (result, status) => {
            if (status === "OK" && result) {
              if (state.polyline) {
                state.polyline.setMap(null);
                state.polyline = null;
              }
              state.directionsRenderer = new google.maps.DirectionsRenderer({
                map: state.map,
                suppressMarkers: true,
                polylineOptions: {
                  strokeColor: "#2563EB",
                  strokeWeight: 5,
                },
              });
              state.directionsRenderer.setDirections(result);
            }
          }
        );
      } catch (dirErr) {
        console.warn("[MargAI Maps] DirectionsService fallback to straight polyline:", dirErr);
      }
    } else if (points.length === 1) {
      state.map.setCenter(points[0]);
      state.map.setZoom(14);
    }
  } catch (mapErr) {
    fallbackToHubPreview(mapErr?.message || "Google Maps failed to initialize.");
  }
}

function loadGoogleMapsScript(apiKey) {
  if (!apiKey || window.google?.maps?.Map) return;

  state.mapsFailed = false;
  window.gm_authFailure = () => {
    fallbackToHubPreview(
      "Google Maps key rejected (gm_authFailure). Check billing, Maps JavaScript API enablement, or HTTP referrer restrictions."
    );
  };

  window.initMargAIMap = async () => {
    try {
      if (!window.google?.maps) {
        throw new Error("window.google.maps is undefined after callback.");
      }
      if (!window.google.maps.Map && typeof window.google.maps.importLibrary === "function") {
        await window.google.maps.importLibrary("maps");
      }
      if (!window.google.maps.Map) {
        throw new Error("google.maps.Map constructor unavailable.");
      }
      state.mapsReady = true;
      mapStatusBadge.textContent = t("mapReady");
      renderMapSection(fromInput.value.trim(), toInput.value.trim());

      // Watchdog re-check in case Google injects .gm-err-container asynchronously
      if (state.mapsWatchdogTimer) clearTimeout(state.mapsWatchdogTimer);
      state.mapsWatchdogTimer = setTimeout(() => {
        if (mapCanvas.querySelector(".gm-err-container")) {
          const errText = mapCanvas.querySelector(".gm-err-message")?.textContent?.trim();
          fallbackToHubPreview(errText || "Google Maps async error container detected.");
        }
      }, 5000);
    } catch (err) {
      fallbackToHubPreview(err?.message || "Google Maps initialization error.");
    }
  };

  // 5-second watchdog if Google Maps script fails to call initMargAIMap
  if (state.mapsWatchdogTimer) clearTimeout(state.mapsWatchdogTimer);
  state.mapsWatchdogTimer = setTimeout(() => {
    if (!state.mapsReady || !window.google?.maps?.Map || mapCanvas.querySelector(".gm-err-container")) {
      fallbackToHubPreview("Google Maps did not initialize within 5 seconds.");
    }
  }, 5000);

  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
    apiKey
  )}&loading=async&callback=initMargAIMap`;
  script.async = true;
  script.defer = true;
  script.onerror = () => {
    fallbackToHubPreview("Failed to load Google Maps JavaScript API script.");
  };
  document.head.appendChild(script);
}

async function initHubs() {
  try {
    const res = await fetch("/api/hubs");
    if (!res.ok) throw new Error("Failed to load hubs");
    const data = await res.json();
    state.hubs = Array.isArray(data.hubs) ? data.hubs : [];
    state.disclaimer = data.disclaimer || "";
    state.mapsBrowserKey = data.mapsBrowserKey || "";

    hubsDatalist.textContent = "";
    for (const hub of state.hubs) {
      const option = document.createElement("option");
      option.value = hub.name;
      option.label = `${hub.area} — ${hub.nearestMetro}`;
      hubsDatalist.appendChild(option);
    }

    hubCountChip.textContent = `${state.hubs.length} ${t("hubCountLabel")}`;
    renderMapSection("", "");

    if (state.mapsBrowserKey) {
      loadGoogleMapsScript(state.mapsBrowserKey);
    } else {
      mapStatusBadge.textContent = t("mapNoKey");
    }
  } catch (err) {
    console.warn("Could not fetch hubs:", err);
  }
}

function classifyModeSegment(text) {
  const s = String(text || "").toLowerCase();
  if (/pink|पिंक|पिंक लाईन|line 3|maan|hinj[ae]wadi/i.test(s) && /metro|मेट्रो/i.test(s)) {
    return { label: "Pink Line Metro", cls: "badge-pink" };
  }
  if (/aqua|अॅक्वा|एक्वा|ramwadi|vanaz/i.test(s) && /metro|मेट्रो/i.test(s)) {
    return { label: "Aqua Line Metro", cls: "badge-aqua" };
  }
  if (/purple|पर्पल|swargate|pcmc/i.test(s) && /metro|मेट्रो/i.test(s)) {
    return { label: "Purple Line Metro", cls: "badge-purple" };
  }
  if (/metro|मेट्रो/i.test(s)) {
    return { label: "Pune Metro", cls: "badge-metro" };
  }
  if (/pmpml|bus|बस/i.test(s)) {
    return { label: "PMPML Bus", cls: "badge-bus" };
  }
  if (/cab|auto|rickshaw|ऑटो|कॅब|कैब|रिक्षा/i.test(s)) {
    return { label: "Auto / Cab", cls: "badge-auto" };
  }
  if (/walk|पैदल|चाल|foot/i.test(s)) {
    return { label: "Walk", cls: "badge-walk" };
  }
  return null;
}

function extractModesInOrder(text) {
  const s = String(text || "");
  if (!s.trim()) return [];
  const patterns = [
    { re: /(?:pink\s*line(?:\s*3)?(?:\s*metro)?|पिंक\s*लाइन(?:\s*3)?|पिंक\s*मेट्रो)/gi, label: "Pink Line Metro", cls: "badge-pink", isMetroLine: true },
    { re: /(?:aqua\s*line(?:\s*metro)?|अॅक्वा\s*लाइन|एक्वा\s*लाइन|अॅक्वा\s*मेट्रो|एक्वा\s*मेट्रो)/gi, label: "Aqua Line Metro", cls: "badge-aqua", isMetroLine: true },
    { re: /(?:purple\s*line(?:\s*metro)?|पर्पल\s*लाइन|पर्पल\s*मेट्रो)/gi, label: "Purple Line Metro", cls: "badge-purple", isMetroLine: true },
    { re: /(?:pmpml(?:\s*feeder|\s*shuttle)?\s*bus|\bbus\b|बस)/gi, label: "PMPML Bus", cls: "badge-bus", isMetroLine: false },
    { re: /(?:\bauto(?:-rickshaw)?\b|\bcab\b|\brickshaw\b|ऑटो|कॅब|कैब|रिक्षा)/gi, label: "Auto / Cab", cls: "badge-auto", isMetroLine: false },
    { re: /(?:\bwalk\b|\bon foot\b|पैदल|चालत)/gi, label: "Walk", cls: "badge-walk", isMetroLine: false },
  ];

  const hits = [];
  for (const p of patterns) {
    let m;
    while ((m = p.re.exec(s)) !== null) {
      hits.push({ idx: m.index, label: p.label, cls: p.cls, isMetroLine: p.isMetroLine });
    }
  }
  hits.sort((a, b) => a.idx - b.idx);

  if (hits.length === 0) {
    const fallback = classifyModeSegment(s);
    return fallback ? [{ ...fallback, isMetroLine: /Metro/.test(fallback.label) }] : [];
  }
  return hits;
}

function buildSegmentedBar(bp) {
  segmentedRouteBar.textContent = "";
  const hasSteps = Array.isArray(bp.steps) && bp.steps.length > 0;
  // Derive sequence primarily from steps[] to avoid duplicating summary fields + steps[]
  const sourceChunks = hasSteps
    ? [...bp.steps]
    : [bp.boardAt, bp.firstVehicle, bp.direction, bp.getOffAt, bp.lastMile];

  const segments = [];
  const seenMetroLines = new Set();

  for (const chunk of sourceChunks) {
    for (const seg of extractModesInOrder(chunk)) {
      const prev = segments[segments.length - 1];
      if (prev && prev.label === seg.label) continue;
      if (seg.isMetroLine && seenMetroLines.has(seg.label)) continue;
      if (seg.isMetroLine) seenMetroLines.add(seg.label);
      segments.push({ label: seg.label, cls: seg.cls });
    }
  }

  // Append last-mile mode only if not already covered by the final step(s)
  if (hasSteps && bp.lastMile) {
    const tailLabels = new Set(segments.slice(-2).map((s) => s.label));
    for (const seg of extractModesInOrder(bp.lastMile)) {
      if (tailLabels.has(seg.label)) continue;
      if (seg.isMetroLine && seenMetroLines.has(seg.label)) continue;
      if (seg.isMetroLine) seenMetroLines.add(seg.label);
      segments.push({ label: seg.label, cls: seg.cls });
      tailLabels.add(seg.label);
    }
  }

  if (segments.length === 0) {
    segments.push({ label: bp.firstVehicle || "Transit", cls: "badge-metro" });
  }

  segments.forEach((seg, idx) => {
    if (idx > 0) {
      const arrow = document.createElement("span");
      arrow.className = "seg-arrow";
      arrow.textContent = "→";
      segmentedRouteBar.appendChild(arrow);
    }
    const pill = document.createElement("span");
    pill.className = `mode-badge ${seg.cls}`;
    pill.textContent = seg.label;
    segmentedRouteBar.appendChild(pill);
  });
}

function renderPlanResult(data) {
  const bp = data.bestPlan || {};
  document.getElementById("best-route-title").textContent = `${data.from} → ${data.to}`;
  document.getElementById("best-time-pill").textContent = bp.totalTimeApprox || "";
  document.getElementById("best-cost-pill").textContent = bp.totalCostApprox || "";

  buildSegmentedBar(bp);

  document.getElementById("bp-board-at").textContent = bp.boardAt || "-";
  document.getElementById("bp-first-vehicle").textContent = bp.firstVehicle || "-";
  document.getElementById("bp-direction").textContent = bp.direction || "-";
  document.getElementById("bp-stops").textContent = bp.stops || "-";
  document.getElementById("bp-get-off").textContent = bp.getOffAt || "-";
  document.getElementById("bp-exit").textContent = bp.exit || "-";
  document.getElementById("bp-last-mile").textContent = bp.lastMile || "-";

  const stepsList = document.getElementById("bp-steps-list");
  stepsList.textContent = "";
  for (const stepText of bp.steps || []) {
    const li = document.createElement("li");
    li.textContent = stepText;
    stepsList.appendChild(li);
  }

  const optionsGrid = document.getElementById("other-options-grid");
  optionsGrid.textContent = "";
  for (const opt of data.otherOptions || []) {
    const card = document.createElement("article");
    card.className = "option-card";

    const top = document.createElement("div");
    top.className = "option-top";

    const title = document.createElement("h4");
    title.className = "option-title";
    title.textContent = opt.name || "";

    const modeBadgeInfo = classifyModeSegment(opt.name) || { label: "Option", cls: "badge-metro" };
    const badge = document.createElement("span");
    badge.className = `mode-badge ${modeBadgeInfo.cls}`;
    badge.textContent = modeBadgeInfo.label;

    top.append(title, badge);

    const summary = document.createElement("p");
    summary.className = "option-summary";
    summary.textContent = opt.summary || "";

    const chips = document.createElement("div");
    chips.className = "option-chips";

    const timeChip = document.createElement("span");
    timeChip.className = "option-chip";
    timeChip.textContent = opt.totalTimeApprox || "";

    const costChip = document.createElement("span");
    costChip.className = "option-chip";
    costChip.textContent = opt.totalCostApprox || "";

    const walkChip = document.createElement("span");
    walkChip.className = "option-chip";
    walkChip.textContent = `${t("walkingLabel")}: ${opt.walking || "-"}`;

    chips.append(timeChip, costChip, walkChip);
    card.append(top, summary, chips);
    optionsGrid.appendChild(card);
  }

  document.getElementById("plan-note").textContent = data.note || state.disclaimer;
  planResults.hidden = false;
}

async function runPlanTrip() {
  const from = fromInput.value.trim();
  const to = toInput.value.trim();

  planError.hidden = true;
  if (!from || !to) {
    planError.textContent = t("missingRouteInputs");
    planError.hidden = false;
    return;
  }

  photoDestInput.value = to;
  planResults.hidden = true;
  planLoading.hidden = false;
  planSubmitBtn.disabled = true;
  const submitLabelSpan = planSubmitBtn.querySelector("span");
  if (submitLabelSpan) submitLabelSpan.textContent = t("planningLoading");

  renderMapSection(from, to);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 380000);

  try {
    const res = await fetch("/api/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        from,
        to,
        language: state.language,
        preference: state.preference,
        lat: state.userLat,
        lng: state.userLng,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `Request failed with status ${res.status}`);
    }
    renderPlanResult(data);
  } catch (err) {
    planError.textContent =
      err?.name === "AbortError"
        ? "Request timed out after 380 seconds. Please try again."
        : err.message || "Something went wrong. Please try again.";
    planError.hidden = false;
  } finally {
    clearTimeout(timeoutId);
    planLoading.hidden = true;
    planSubmitBtn.disabled = false;
    if (submitLabelSpan) submitLabelSpan.textContent = t("findRouteBtn");
  }
}

function resizeImageToJpeg(file, maxSize = 1024, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Unsupported image format."));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Failed to encode JPEG image."));
              return;
            }
            resolve({ blob, width, height });
          },
          "image/jpeg",
          quality
        );
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handleSelectedPhoto(file) {
  if (!file) return;
  photoError.hidden = true;

  try {
    const { blob, width, height } = await resizeImageToJpeg(file, 1024, 0.75);
    state.resizedPhotoBlob = blob;
    photoPreview.src = URL.createObjectURL(blob);
    viewfinderEmpty.hidden = true;
    photoPreviewWrap.hidden = false;
    retakeBtn.hidden = false;
    photoPreviewMeta.textContent = `${width}×${height} px • ${Math.round(blob.size / 1024)} KB JPEG`;
  } catch (err) {
    state.resizedPhotoBlob = null;
    photoPreviewWrap.hidden = true;
    viewfinderEmpty.hidden = false;
    retakeBtn.hidden = true;
    photoError.textContent = err.message || "Could not process photo.";
    photoError.hidden = false;
  }
}

function resetPhotoScanner() {
  state.resizedPhotoBlob = null;
  photoCameraInput.value = "";
  photoGalleryInput.value = "";
  photoPreview.src = "";
  photoPreviewWrap.hidden = true;
  viewfinderEmpty.hidden = false;
  retakeBtn.hidden = true;
  photoResultCard.hidden = true;
  photoError.hidden = true;
}

function renderPhotoResult(data) {
  photoResultCard.classList.remove("verdict-yes", "verdict-no", "verdict-unclear");

  const iconEl = document.getElementById("photo-verdict-icon");
  const labelEl = document.getElementById("photo-verdict-label");

  if (data.isCorrect === true) {
    photoResultCard.classList.add("verdict-yes");
    iconEl.textContent = "✓";
    labelEl.textContent = t("verdictYes");
  } else if (data.isCorrect === false) {
    photoResultCard.classList.add("verdict-no");
    iconEl.textContent = "✕";
    labelEl.textContent = t("verdictNo");
  } else {
    photoResultCard.classList.add("verdict-unclear");
    iconEl.textContent = "?";
    labelEl.textContent = t("verdictUnclear");
  }

  document.getElementById("photo-verdict-text").textContent = data.verdict || "";
  document.getElementById("pr-board-says").textContent = data.boardSays || "-";
  document.getElementById("pr-destination").textContent = data.destination || "-";
  document.getElementById("pr-what-next").textContent = data.whatToDoNext || "-";
  document.getElementById("pr-confidence-note").textContent = data.confidenceNote || "";

  photoResultCard.hidden = false;
}

// Event Listeners
langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.language = btn.dataset.lang;
    langButtons.forEach((b) => b.classList.toggle("active", b === btn));
    applyLanguage();
  });
});

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

prefTiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    state.preference = tile.dataset.pref;
    prefTiles.forEach((p) => {
      const isSelected = p === tile;
      p.classList.toggle("active", isSelected);
      p.setAttribute("aria-pressed", String(isSelected));
    });
  });
});

swapBtn.addEventListener("click", () => {
  const prevFrom = fromInput.value;
  fromInput.value = toInput.value;
  toInput.value = prevFrom;
  if (toInput.value.trim()) {
    photoDestInput.value = toInput.value.trim();
  }
  state.userLat = null;
  state.userLng = null;
  state.nearestHubName = "";
  geoPill.hidden = true;
  renderMapSection(fromInput.value.trim(), toInput.value.trim());
});

toInput.addEventListener("input", () => {
  if (toInput.value.trim()) {
    photoDestInput.value = toInput.value.trim();
  }
});

fromInput.addEventListener("input", () => {
  if (!/near |पास:|जवळ:/i.test(fromInput.value)) {
    state.userLat = null;
    state.userLng = null;
    state.nearestHubName = "";
    geoPill.hidden = true;
  }
});

geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    geoPill.textContent = t("geoUnsupported");
    geoPill.hidden = false;
    return;
  }
  geoPill.textContent = t("geoLoading");
  geoPill.hidden = false;
  geoBtn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.userLat = pos.coords.latitude;
      state.userLng = pos.coords.longitude;
      const nearest = findNearestHubToCoords(state.userLat, state.userLng);
      state.nearestHubName = nearest ? nearest.name : "Pune";
      fromInput.value = `${t("nearPrefix")} ${state.nearestHubName}`;
      geoPill.textContent = `📍 ${t("nearPrefix")} ${state.nearestHubName}`;
      geoBtn.disabled = false;
      renderMapSection(fromInput.value, toInput.value.trim());
    },
    () => {
      geoPill.textContent = t("geoDenied");
      geoBtn.disabled = false;
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
});

planForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runPlanTrip();
});

jumpPhotoBtn.addEventListener("click", () => {
  if (toInput.value.trim()) {
    photoDestInput.value = toInput.value.trim();
  }
  switchTab("photo");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

photoCameraInput.addEventListener("change", () => handleSelectedPhoto(photoCameraInput.files?.[0]));
photoGalleryInput.addEventListener("change", () => handleSelectedPhoto(photoGalleryInput.files?.[0]));
retakeBtn.addEventListener("click", resetPhotoScanner);

photoForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  photoError.hidden = true;

  const destination = photoDestInput.value.trim();
  if (!destination) {
    photoError.textContent = t("missingPhotoDest");
    photoError.hidden = false;
    return;
  }
  if (!state.resizedPhotoBlob) {
    photoError.textContent = t("missingPhotoFile");
    photoError.hidden = false;
    return;
  }

  photoResultCard.hidden = true;
  photoLoading.hidden = false;
  photoSubmitBtn.disabled = true;

  const photoController = new AbortController();
  const photoTimeoutId = setTimeout(() => photoController.abort(), 380000);

  try {
    const formData = new FormData();
    formData.append("photo", state.resizedPhotoBlob, "signboard.jpg");
    formData.append("destination", destination);
    formData.append("language", state.language);
    if (state.userLat !== null && state.userLng !== null) {
      formData.append("lat", String(state.userLat));
      formData.append("lng", String(state.userLng));
    }

    const res = await fetch("/api/photo", {
      method: "POST",
      body: formData,
      signal: photoController.signal,
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Could not analyze signboard.");
    }
    renderPhotoResult(data);
  } catch (err) {
    photoError.textContent =
      err?.name === "AbortError"
        ? "Photo check timed out after 190 seconds. Please try again."
        : err.message || "Photo check failed. Please try again.";
    photoError.hidden = false;
  } finally {
    clearTimeout(photoTimeoutId);
    photoLoading.hidden = true;
    photoSubmitBtn.disabled = false;
  }
});

// Boot
applyLanguage();
initHubs();
