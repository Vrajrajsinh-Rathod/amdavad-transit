(function () {
  const D = window.AMD, R = window.AMDRouter;
  const $ = (id) => document.getElementById(id);
  const stopById = {}; D.stops.forEach((s) => (stopById[s.id] = s));
  const routeById = {}; D.routes.forEach((r) => (routeById[r.id] = r));
  const METRO = D.routes.filter((r) => r.mode === "metro");

  /* ---------- text ---------- */
  const T = {
    en: { title: "Amdavad Transit", sub: "Metro + BRTS · pilot", from: "From", to: "To", swap: "Swap",
      whereTo: "Where to?", welcomeS: "Pick a start and a destination to compare Metro and BRTS journeys.",
      tryTrip: "Try a journey", popular: "Popular places", linesH: "Metro lines", stationsN: "stations",
      pickTo: "Now choose a destination.", pickFrom: "Now choose a starting point.", noroute: "No route found between these points.",
      walk: "Walk", min: "min", stops: "stops", stop: "stop", wait: "wait", ride: "ride", toStop: "to", change: "change", changes: "changes", direct: "No changes",
      fastest: "Fastest", fewer: "Fewer changes", lesswalk: "Less walking", metro: "Metro only", walkonly: "Walk only",
      setFrom: "From here", setTo: "To here", pin: "Dropped pin", board: "Board at", getOff: "Get off at", arrive: "Arrive at", startAt: "Start at", showStops: "Show stops",
      kMetro: "Metro", kBrts: "BRTS", kPlace: "Place", blue: "Blue", red: "Red", yellow: "Yellow", violet: "Violet", brtsChip: "BRTS",
      badge: "Illustrated map · not to scale", gmaps: "Compare in Google Maps ↗", myLoc: "My location", addr: "Address", locating: "Finding your location…", locDenied: "Couldn't get your location. Allow location for this site, or tap the map instead.", farAway: "You seem to be outside Ahmedabad, so routes may be walk-only.", searching: "Searching places…", about: "Pilot data and assumptions", est: "Times are estimates, not live.", already: "These points are almost the same place.", km: "km", m: "m" },
    gu: { title: "અમદાવાદ ટ્રાન્ઝિટ", sub: "મેટ્રો + BRTS · પાયલોટ", from: "ક્યાંથી", to: "ક્યાં સુધી", swap: "અદલાબદલી",
      whereTo: "ક્યાં જવું છે?", welcomeS: "શરૂઆત અને ગંતવ્ય પસંદ કરો અને મેટ્રો/BRTS મુસાફરી સરખાવો.",
      tryTrip: "આ મુસાફરી અજમાવો", popular: "જાણીતા સ્થળો", linesH: "મેટ્રો લાઇન", stationsN: "સ્ટેશન",
      pickTo: "હવે ગંતવ્ય પસંદ કરો.", pickFrom: "હવે શરૂઆતનું સ્થળ પસંદ કરો.", noroute: "આ સ્થળો વચ્ચે રસ્તો મળ્યો નથી.",
      walk: "ચાલો", min: "મિનિટ", stops: "સ્ટોપ", stop: "સ્ટોપ", wait: "રાહ", ride: "મુસાફરી", toStop: "સુધી", change: "બદલાવ", changes: "બદલાવ", direct: "બદલાવ નથી",
      fastest: "સૌથી ઝડપી", fewer: "ઓછા બદલાવ", lesswalk: "ઓછું ચાલવું", metro: "માત્ર મેટ્રો", walkonly: "માત્ર ચાલવું",
      setFrom: "અહીંથી", setTo: "અહીં સુધી", pin: "પસંદ કરેલ સ્થળ", board: "ચડો:", getOff: "ઉતરો:", arrive: "પહોંચો:", startAt: "શરૂ:", showStops: "સ્ટોપ બતાવો",
      kMetro: "મેટ્રો", kBrts: "BRTS", kPlace: "સ્થળ", blue: "બ્લુ", red: "રેડ", yellow: "યલો", violet: "વાયોલેટ", brtsChip: "BRTS",
      badge: "આકૃતિ નકશો · માપ મુજબ નથી", gmaps: "Google Maps માં સરખાવો ↗", myLoc: "મારું સ્થાન", addr: "સરનામું", locating: "તમારું સ્થાન શોધી રહ્યા છીએ…", locDenied: "સ્થાન મળ્યું નથી. આ સાઇટ માટે લોકેશન મંજૂર કરો અથવા નકશા પર ટૅપ કરો.", farAway: "તમે અમદાવાદની બહાર લાગો છો, તેથી માત્ર ચાલવાનો રસ્તો મળી શકે.", searching: "સ્થળ શોધી રહ્યા છીએ…", about: "પાયલોટ ડેટા અને ધારણાઓ", est: "સમય અંદાજિત છે, લાઇવ નથી.", already: "આ બંને સ્થળ લગભગ એક જ છે.", km: "કિમી", m: "મી" },
    hi: { title: "अमदावाद ट्रांज़िट", sub: "मेट्रो + BRTS · पायलट", from: "कहाँ से", to: "कहाँ तक", swap: "अदला-बदली",
      whereTo: "कहाँ जाना है?", welcomeS: "शुरुआत और गंतव्य चुनें और मेट्रो/BRTS यात्राएँ देखें।",
      tryTrip: "यह यात्रा आज़माएँ", popular: "लोकप्रिय जगहें", linesH: "मेट्रो लाइनें", stationsN: "स्टेशन",
      pickTo: "अब गंतव्य चुनें।", pickFrom: "अब शुरुआत की जगह चुनें।", noroute: "इन जगहों के बीच रास्ता नहीं मिला।",
      walk: "पैदल", min: "मिनट", stops: "स्टॉप", stop: "स्टॉप", wait: "इंतज़ार", ride: "सफ़र", toStop: "तक", change: "बदलाव", changes: "बदलाव", direct: "कोई बदलाव नहीं",
      fastest: "सबसे तेज़", fewer: "कम बदलाव", lesswalk: "कम पैदल", metro: "सिर्फ़ मेट्रो", walkonly: "सिर्फ़ पैदल",
      setFrom: "यहाँ से", setTo: "यहाँ तक", pin: "चुनी हुई जगह", board: "चढ़ें:", getOff: "उतरें:", arrive: "पहुँचें:", startAt: "शुरू:", showStops: "स्टॉप दिखाएँ",
      kMetro: "मेट्रो", kBrts: "BRTS", kPlace: "जगह", blue: "ब्लू", red: "रेड", yellow: "येलो", violet: "वायलेट", brtsChip: "BRTS",
      badge: "चित्रित नक़्शा · पैमाने पर नहीं", gmaps: "Google Maps में तुलना करें ↗", myLoc: "मेरी लोकेशन", addr: "पता", locating: "आपकी लोकेशन खोज रहे हैं…", locDenied: "लोकेशन नहीं मिली। इस साइट के लिए लोकेशन की अनुमति दें या नक़्शे पर टैप करें।", farAway: "आप अमदावाद के बाहर लग रहे हैं, इसलिए सिर्फ़ पैदल रास्ता मिल सकता है।", searching: "जगह खोज रहे हैं…", about: "पायलट डेटा और मान्यताएँ", est: "समय अनुमानित है, लाइव नहीं।", already: "ये दोनों जगहें लगभग एक ही हैं।", km: "किमी", m: "मी" }
  };
  const LINE_NAMES = { blue: "Metro Blue Line", red: "Metro Red Line", yellow: "Metro Yellow Line", violet: "Metro Violet Line" };
  const ABOUT = [
    "This is a pilot. All four Metro lines are included (Blue, Red, Yellow to Gandhinagar, Violet to GIFT City). Station order follows public line pages and coordinates come from Wikidata (Dec 2026); Yellow and Violet order is inferred from positions.",
    "BRTS shows only a few key stops on routes 1, 2, 3, 6, 14, 15 and 18. Ten were matched to OpenStreetMap place names; Delhi Darwaja, Camp Hanuman, Geeta Mandir and Kalupur (BRTS) are still estimates. AMTS buses are not included.",
    "Neighbourhood names, lakes, the river and landmark icons are for orientation only and are approximate; the map is illustrated, not a street map.",
    "Times are estimates: walking 4.5 km/h, Metro about 38 km/h, BRTS about 20 km/h, plus an assumed wait per boarding. There are no live arrivals, timetables, fares or service-hour checks. The Sabarmati Railway Station Metro stop is treated as open. Check official sources (GMRC, Janmarg, AMTS) before travelling."
  ];

  /* ---------- state ---------- */
  const state = { me: null, lang: "en", from: null, to: null, sel: 0, results: [], view: null, focus: null, anim: false, open: {} };
  const LX = () => T[state.lang];
  const nm = (o) => (state.lang === "gu" && o.gu ? o.gu : o.name);
  const rname = (r) => (state.lang === "gu" && r.gu ? r.gu : r.name);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmtDist = (k) => (k < 1 ? Math.round((k * 1000) / 10) * 10 + " " + LX().m : k.toFixed(1) + " " + LX().km);
  const mm = (x) => Math.max(1, Math.round(x));
  const colOf = (rid) => (routeById[rid].mode === "metro" ? `var(--${rid})` : routeById[rid].color);
  const icOf = (rid) => (routeById[rid].mode === "metro" ? "🚇" : "🚌");
  const pillLabel = (rid) => (routeById[rid].mode === "metro" ? LX()[rid] : routeById[rid].name);
  const lineOf = (sid) => { const r = METRO.find((x) => x.stops.includes(sid)); return r ? r.id : null; };
  const toPt = (o) => ({ id: o.id, name: o.name, gu: o.gu, lat: o.lat, lon: o.lon, icon: o.icon });

  /* ---------- search index ---------- */
  const INDEX = []
    .concat(D.landmarks.map((l) => Object.assign({ kind: "place" }, l)))
    .concat(D.stops.filter((s) => s.mode === "metro").map((s) => Object.assign({ kind: "metro", line: lineOf(s.id) }, s)))
    .concat(D.stops.filter((s) => s.mode === "brts").map((s) => Object.assign({ kind: "brts" }, s)));
  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return INDEX.filter((x) => x.kind === "place").slice(0, 8);
    const sc = [];
    INDEX.forEach((x) => {
      const a = x.name.toLowerCase(), b = x.gu || "";
      let s = -1;
      if (a.startsWith(q) || b.startsWith(q)) s = 0;
      else if (a.split(/\s+/).some((w) => w.startsWith(q))) s = 1;
      else if (a.includes(q) || b.includes(q)) s = 2;
      if (s >= 0) sc.push([s + (x.kind === "place" ? -0.5 : 0), x]);
    });
    return sc.sort((p, q2) => p[0] - q2[0]).slice(0, 8).map((p) => p[1]);
  }

  /* ---------- map (Leaflet + OpenStreetMap tiles) ---------- */
  const map = L.map("map", { zoomControl: false, minZoom: 9, maxZoom: 19, tap: true }).setView(D.center, 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  }).addTo(map);
  const G = { net: L.layerGroup().addTo(map), route: L.layerGroup().addTo(map), poi: L.layerGroup().addTo(map), pins: L.layerGroup().addTo(map), me: L.layerGroup().addTo(map) };
  const ll = (p) => [p.lat, p.lon];
  const cv = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#888";
  const lineColor = (rid) => (routeById[rid].mode === "metro" ? cv("--" + rid) : routeById[rid].color);
  const PAD = { paddingTopLeft: [28, 64], paddingBottomRight: [28, 28], maxZoom: 16, animate: false };
  function fitBox(list) { map.fitBounds(L.latLngBounds(list.map(ll)), PAD); }
  const fitAll = () => fitBox(D.stops.filter((s) => s.mode === "metro" && s.lat < 23.11));

  function selSegs() {
    const r = state.results[state.sel]; if (!r) return null;
    return r.legs.map((l) => {
      if (l.type === "ride") return { ride: l, pts: l.stops.map((id) => stopById[id]) };
      let a, b;
      if (l.from) { a = l.from; b = l.to; }
      else if (l.fromStop && l.toStop) { a = stopById[l.fromStop]; b = stopById[l.toStop]; }
      else if (l.toStop) { a = state.from; b = stopById[l.toStop]; }
      else { a = stopById[l.fromStop]; b = state.to; }
      return { walk: true, pts: [a, b] };
    });
  }
  function fitRoute() { const sg = selSegs(); if (!sg) return; const all = []; sg.forEach((s) => { s.pts.forEach((p) => all.push(p)); if (s.walk) { const r = walkPath(s.pts[0], s.pts[1]); if (r) r.forEach((q) => all.push({ lat: q[0], lon: q[1] })); } }); fitBox(all); }

  function pinIcon(kind) {
    return L.divIcon({ className: "", iconSize: [34, 42], iconAnchor: [17, 40],
      html: `<div class="pin ${kind}"><span></span></div>` });
  }

  /* ---------- walking paths that follow real roads (OSM foot routing) ---------- */
  const walkCache = {};
  function walkPath(a, b) {
    const key = [a.lon, a.lat, b.lon, b.lat].map((v) => v.toFixed(5)).join(",");
    const hit = walkCache[key];
    if (hit) return hit.pts || null;
    walkCache[key] = { pts: null, loading: true };
    const url = "https://routing.openstreetmap.de/routed-foot/route/v1/foot/" + a.lon.toFixed(6) + "," + a.lat.toFixed(6) + ";" + b.lon.toFixed(6) + "," + b.lat.toFixed(6) + "?overview=full&geometries=geojson";
    fetch(url).then((r) => r.json()).then((j) => {
      const c = j && j.routes && j.routes[0] && j.routes[0].geometry.coordinates;
      if (c && c.length > 1) { walkCache[key].pts = [[a.lat, a.lon]].concat(c.map((p) => [p[1], p[0]]), [[b.lat, b.lon]]); draw(); }
    }).catch(() => {});
    return null;
  }

  function draw() {
    const zoom = map.getZoom(), segs = selSegs(), f = state.focus;
    const dimOf = (rid) => (f && !segs ? (f === rid || (f === "brts" && routeById[rid].mode === "brts") ? 1 : 0.18) : segs ? 0.3 : 1);
    Object.values(G).forEach((g) => g.clearLayers());
    const ring = cv("--panel");
    // BRTS key-stop chords: faint
    D.routes.filter((r) => r.mode === "brts").forEach((r) =>
      L.polyline(r.stops.map((id) => ll(stopById[id])), { color: r.color, weight: 3, dashArray: "7 7", opacity: f === "brts" ? 0.9 : segs ? 0.12 : 0.35, interactive: false }).addTo(G.net));
    // Metro lines
    METRO.forEach((r) => {
      const c = r.stops.map((id) => ll(stopById[id])), op = dimOf(r.id);
      L.polyline(c, { color: ring, weight: 11, opacity: op * 0.9, interactive: false }).addTo(G.net);
      L.polyline(c, { color: lineColor(r.id), weight: 6, opacity: op, interactive: false }).addTo(G.net);
    });
    // selected route
    const onRoute = new Set(), ends = new Set();
    if (segs) segs.forEach((s) => {
      if (s.walk) {
        const road = walkPath(s.pts[0], s.pts[1]);
        const pts = road && road.length > 1 ? road : s.pts.map(ll);
        L.polyline(pts, { color: "#ffffff", weight: 11, opacity: 0.95, lineCap: "round", lineJoin: "round", interactive: false }).addTo(G.route);
        L.polyline(pts, { color: road ? "#1a56db" : "#7b8794", weight: 5.5, dashArray: road ? "0.1 10" : "4 9", lineCap: "round", lineJoin: "round", interactive: false }).addTo(G.route);
      }
      else {
        s.ride.stops.forEach((id) => onRoute.add(id)); ends.add(s.ride.from); ends.add(s.ride.to);
        const c = s.pts.map(ll);
        L.polyline(c, { color: ring, weight: 15, interactive: false }).addTo(G.route);
        L.polyline(c, { color: lineColor(s.ride.route), weight: 9, interactive: false }).addTo(G.route);
      }
    });
    // stations
    D.stops.forEach((s) => {
      const hot = onRoute.has(s.id), ln = s.mode === "metro" ? lineOf(s.id) : null;
      if (!segs && f && s.mode === "metro" && f !== ln && !s.interchange) return;
      if (!segs && f && s.mode === "brts" && f !== "brts") return;
      const key = s.interchange || ["thaltejgam", "vastralgam", "apmc", "mahatmamandir", "giftcity"].includes(s.id);
      const m = L.circleMarker(ll(s), s.mode === "metro"
        ? { radius: s.interchange ? 8 : hot ? 7 : zoom < 12 ? 3.5 : 5.5, color: s.interchange ? cv("--text") : cv("--" + ln), weight: 3.5, fillColor: ring, fillOpacity: 1, opacity: segs && !hot ? 0.45 : 1 }
        : { radius: 5, color: ring, weight: 1.5, fillColor: cv("--brts"), fillOpacity: 1, opacity: segs && !hot ? 0.45 : 0.9 });
      const showName = zoom >= 15 || (key && zoom >= 11) || (hot && (ends.has(s.id) || zoom >= 14));
      m.bindTooltip(esc(nm(s)), { permanent: !!showName && !(f && !segs && s.mode === "brts" && zoom < 13), direction: "right", offset: [9, 0], className: "stl" });
      m.on("click", (e) => { L.DomEvent.stopPropagation(e); openPopup(toPt(s), [s.lat, s.lon]); });
      m.addTo(G.net);
    });
    // landmarks
    if (zoom >= 14 && !f) D.landmarks.forEach((l) => {
      const mk = L.marker(ll(l), { icon: L.divIcon({ className: "", iconSize: [26, 26], iconAnchor: [13, 13], html: `<div class="poi" title="${esc(nm(l))}">${l.icon}</div>` }), keyboard: false });
      if (zoom >= 15) mk.bindTooltip(esc(nm(l)), { permanent: true, direction: "right", offset: [12, 0], className: "stl poit" });
      mk.on("click", (e) => { L.DomEvent.stopPropagation(e); openPopup(toPt(l), [l.lat, l.lon]); });
      mk.addTo(G.poi);
    });
    // my location
    if (state.me) {
      if (state.me.accuracy) L.circle([state.me.lat, state.me.lon], { radius: Math.min(state.me.accuracy, 800), color: cv("--blue"), weight: 1, fillOpacity: 0.12, interactive: false }).addTo(G.me);
      L.marker([state.me.lat, state.me.lon], { icon: L.divIcon({ className: "", iconSize: [22, 22], iconAnchor: [11, 11], html: '<div class="me"></div>' }), interactive: false, keyboard: false }).addTo(G.me);
    }
    // draggable pins
    [["from", state.from], ["to", state.to]].forEach(([k, p]) => {
      if (!p) return;
      const mk = L.marker(ll(p), { icon: pinIcon(k), draggable: true, autoPan: true, title: nm(p), zIndexOffset: 900 });
      mk.bindTooltip(esc(nm(p)), { permanent: true, direction: "top", offset: [0, -40], className: "pinlab" });
      mk.on("dragend", () => { const c = mk.getLatLng(); setPoint(k, { name: LX().pin, gu: T.gu.pin, lat: c.lat, lon: c.lng }); });
      mk.addTo(G.pins);
    });
  }
  map.on("zoomend", draw);
  map.on("click", (e) => openPopup({ name: LX().pin, gu: T.gu.pin, lat: e.latlng.lat, lon: e.latlng.lng }, [e.latlng.lat, e.latlng.lng]));

  function openPopup(target, at) {
    const box = document.createElement("div"); box.className = "lpop";
    box.innerHTML = `<b>${esc(nm(target))}</b><div class="row"><button type="button" class="go" data-a="from">${esc(LX().setFrom)}</button><button type="button" data-a="to">${esc(LX().setTo)}</button></div>`;
    box.querySelectorAll("button").forEach((b) => (b.onclick = () => { map.closePopup(); setPoint(b.dataset.a, target); }));
    L.popup({ closeButton: false, offset: [0, -6], className: "lp" }).setLatLng(at).setContent(box).openOn(map);
  }
  const closePopup = () => map.closePopup();
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closePopup(); hideSug(); } });
  $("zin").onclick = () => map.zoomIn(); $("zout").onclick = () => map.zoomOut();
  $("zfit").onclick = () => { closePopup(); state.focus = null; if (state.results[state.sel]) fitRoute(); else fitAll(); renderChips(); draw(); };

  /* ---------- toast + my location ---------- */
  let toastTimer = 0;
  function toast(msg) { const el = $("toast"); el.textContent = msg; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (el.hidden = true), 4200); }
  function locate() {
    if (!navigator.geolocation) { toast(LX().locDenied); return; }
    toast(LX().locating);
    navigator.geolocation.getCurrentPosition((p) => {
      const lat = p.coords.latitude, lon = p.coords.longitude;
      state.me = { lat, lon, accuracy: p.coords.accuracy };
      setPoint("from", { name: LX().myLoc, gu: T.gu.myLoc, lat, lon, me: true });
      if (!(lat > 22.85 && lat < 23.35 && lon > 72.3 && lon < 72.85)) toast(LX().farAway); else $("toast").hidden = true;
    }, () => toast(LX().locDenied), { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
  }
  $("loc").onclick = locate;

  /* ---------- search UI ---------- */
  const inputs = { from: $("inFrom"), to: $("inTo") }, sugs = { from: $("sugFrom"), to: $("sugTo") };
  let sugItems = { from: [], to: [] }, sugIdx = { from: -1, to: -1 };
  function hideSug() { ["from", "to"].forEach((k) => { sugs[k].hidden = true; inputs[k].setAttribute("aria-expanded", "false"); }); }
  let addrTimer = 0, addrSeq = 0;
  function renderSug(k, searching) {
    const items = sugItems[k];
    sugs[k].style.top = (k === "from" ? 62 : 112) + "px";
    sugs[k].innerHTML = items.map((x, i) => {
      const dot = x.kind === "metro" ? x.line : x.kind === "brts" ? "brts" : x.kind === "me" ? "me" : x.kind === "addr" ? "addr" : "lm";
      const kn = x.kind === "metro" ? LX().kMetro : x.kind === "brts" ? LX().kBrts : x.kind === "place" ? LX().kPlace : x.kind === "addr" ? LX().addr : "";
      return `<li role="option" data-i="${i}" aria-selected="${i === sugIdx[k]}"><span class="dot ${dot}"></span><span>${esc(x.kind === "me" ? LX().myLoc : nm(x))}</span><span class="k">${esc(kn)}</span></li>`;
    }).join("") + (searching ? `<li class="srch" aria-disabled="true">${esc(LX().searching)}</li>` : "");
    sugs[k].hidden = !items.length && !searching; inputs[k].setAttribute("aria-expanded", String(!sugs[k].hidden));
    sugs[k].querySelectorAll("li[data-i]").forEach((li) => li.addEventListener("pointerdown", (ev) => { ev.preventDefault(); choose(k, sugItems[k][+li.dataset.i]); }));
  }
  function showSug(k) {
    const q = inputs[k].value.trim();
    let items = search(inputs[k].value);
    if (k === "from" && !q) items = [{ kind: "me" }].concat(items);
    sugItems[k] = items; sugIdx[k] = items.length ? 0 : -1;
    renderSug(k, q.length >= 3);
    clearTimeout(addrTimer); addrSeq++;
    if (q.length >= 3) addrTimer = setTimeout(() => addrSearch(k, q), 650);
  }
  async function addrSearch(k, q) {
    const my = ++addrSeq;
    try {
      const url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&bounded=1&addressdetails=1&namedetails=1&viewbox=72.35,23.30,72.80,22.85&q=" + encodeURIComponent(q);
      const r = await fetch(url); const j = await r.json();
      if (my !== addrSeq || inputs[k].value.trim() !== q) return;
      const extra = j.map((x) => {
        const ad = x.address || {}, nmx = (x.namedetails && (x.namedetails["name:en"] || x.namedetails.name)) || x.name || "";
        const area = ad.suburb || ad.neighbourhood || ad.city_district || ad.road || "";
        const label = [nmx || ad.road, area].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(", ") || x.display_name.split(",").slice(0, 2).join(",");
        return { kind: "addr", name: label, gu: "", lat: parseFloat(x.lat), lon: parseFloat(x.lon) };
      });
      sugItems[k] = sugItems[k].filter((x) => x.kind !== "addr").concat(extra);
      renderSug(k, false);
    } catch (e) { if (my === addrSeq) renderSug(k, false); }
  }
  function choose(k, x) { hideSug(); if (x.kind === "me") { locate(); return; } setPoint(k, toPt(x)); if (k === "from" && !state.to) inputs.to.focus(); }
  ["from", "to"].forEach((k) => {
    const el = inputs[k];
    el.addEventListener("focus", () => showSug(k));
    el.addEventListener("input", () => { showSug(k); $(k === "from" ? "clrFrom" : "clrTo").hidden = !el.value; });
    el.addEventListener("blur", () => setTimeout(() => { sugs[k].hidden = true; }, 120));
    el.addEventListener("keydown", (e) => {
      const n = sugItems[k].length; if (!n) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sugIdx[k] = (sugIdx[k] + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
        sugs[k].querySelectorAll("li").forEach((li, i) => li.setAttribute("aria-selected", String(i === sugIdx[k]))); }
      if (e.key === "Enter" && sugIdx[k] >= 0) { e.preventDefault(); choose(k, sugItems[k][sugIdx[k]]); }
    });
  });
  $("clrFrom").onclick = () => { setPoint("from", null); inputs.from.focus(); };
  $("clrTo").onclick = () => { setPoint("to", null); inputs.to.focus(); };
  $("swap").onclick = () => { const a = state.from; state.from = state.to; state.to = a; syncInputs(); replan(true); };
  function setPoint(k, pt) { state[k] = pt; state.focus = null; renderChips(); syncInputs(); replan(true); }
  function syncInputs() {
    inputs.from.value = state.from ? nm(state.from) : ""; inputs.to.value = state.to ? nm(state.to) : "";
    $("clrFrom").hidden = !state.from; $("clrTo").hidden = !state.to;
  }

  /* ---------- views ---------- */
  function replan(fit) {
    state.results = []; state.sel = 0; state.open = {};
    if (state.from && state.to) state.results = R.plan(D, state.from, state.to);
    if (fit) {
      if (state.results.length) { fitRoute(); state.anim = true; }
      else if (state.from || state.to) { const a = state.from || state.to; map.setView(ll(a), Math.max(map.getZoom(), 14), { animate: false }); }
      else fitAll();
    }
    renderContent(); draw(); save();
    try { document.querySelector(".panel").scrollTo({ top: 0 }); } catch (e) {}
  }
  const pt = (id) => stopById[id], lm = (n) => D.landmarks.find((x) => x.name === n);
  function trips() { return [
    [pt("motera"), pt("kalupur")], [lm("IIM Ahmedabad"), lm("Kankaria Lake")],
    [pt("thaltejgam"), pt("giftcity")], [pt("b_maninagar"), pt("b_airport")] ]; }
  const gmUrl = (a, b) => "https://www.google.com/maps/dir/?api=1&origin=" + a.lat.toFixed(5) + "," + a.lon.toFixed(5) + "&destination=" + b.lat.toFixed(5) + "," + b.lon.toFixed(5) + "&travelmode=transit";
  const tagOf = (r) => (r.legs.some((l) => l.type === "ride") ? LX()[r.key] : LX().walkonly);

  function renderWelcome() {
    const t = LX(), tr = trips();
    const lines = METRO.map((r) => `<button type="button" class="lcard" data-line="${r.id}"><span class="lbadge" style="background:var(--${r.id})">🚇</span><span><b>${esc(rname(r))}</b><small>${esc(nm(stopById[r.stops[0]]))} ↔ ${esc(nm(stopById[r.stops[r.stops.length - 1]]))} · ${r.stops.length} ${esc(t.stationsN)}</small></span></button>`).join("");
    const trip = tr.map((p, i) => {
      const r = R.plan(D, p[0], p[1])[0];
      const mini = r ? r.legs.filter((l) => l.type === "ride").map((l) => `<i style="background:${colOf(l.route)}"></i>`).join("") : "";
      return `<button type="button" class="trip" data-t="${i}"><span class="mini">${mini}</span><span class="tn">${esc(nm(p[0]).replace(" Railway Station", ""))} → ${esc(nm(p[1]).replace(" Railway Station", ""))}${r ? `<small>~${mm(r.totalMin)} ${esc(t.min)}</small>` : ""}</span><span aria-hidden="true">›</span></button>`;
    }).join("");
    const places = D.landmarks.slice(0, 10).map((l, i) => `<button type="button" class="place" data-p="${i}"><span aria-hidden="true">${l.icon}</span>${esc(nm(l))}</button>`).join("");
    return `<div class="welcome"><span class="big" aria-hidden="true">🚇</span><div><b>${esc(t.whereTo)}</b><span>${esc(state.from || state.to ? (state.from ? t.pickTo : t.pickFrom) : t.welcomeS)}</span></div></div>
      <div class="h2">${esc(t.tryTrip)}</div><div class="trips">${trip}</div>
      <div class="h2">${esc(t.popular)}</div><div class="places">${places}</div>
      <div class="h2">${esc(t.linesH)}</div><div class="lines">${lines}</div>`;
  }

  function renderContent() {
    const el = $("results"), t = LX();
    if (!state.from || !state.to) {
      el.innerHTML = renderWelcome();
      el.querySelectorAll(".trip").forEach((b) => (b.onclick = () => { const p = trips()[+b.dataset.t]; state.from = toPt(p[0]); state.to = toPt(p[1]); syncInputs(); replan(true); }));
      el.querySelectorAll(".place").forEach((b) => (b.onclick = () => { const l = D.landmarks[+b.dataset.p]; setPoint(state.from ? "to" : "from", toPt(l)); }));
      el.querySelectorAll(".lcard").forEach((b) => (b.onclick = () => focusLine(b.dataset.line)));
      return;
    }
    if (R.km(state.from, state.to) < 0.05) { el.innerHTML = `<p class="hint">${esc(t.already)}</p>`; return; }
    if (!state.results.length) { el.innerHTML = `<p class="hint">${esc(t.noroute)}</p>`; return; }
    el.innerHTML = state.results.map((r, i) => {
      const sel = i === state.sel, ride = r.legs.filter((l) => l.type === "ride");
      const bar = r.legs.map((l) => {
        if (l.type === "walk") return l.min >= 1 ? `<span class="w" style="flex:${l.min}" title="${esc(t.walk)}">🚶${mm(l.min)}</span>` : "";
        const c = colOf(l.route);
        return `<span class="q" style="flex:${l.wait};background-color:${c}" title="${esc(t.wait)}"></span><span style="flex:${l.min};background:${c}">${icOf(l.route)} ${esc(pillLabel(l.route))}</span>`;
      }).join("");
      const walkKm = r.legs.filter((l) => l.type === "walk").reduce((a, l) => a + (l.km || 0), 0);
      const chg = r.changes <= 0 ? t.direct : r.changes + " " + (r.changes === 1 ? t.change : t.changes);
      let steps = "";
      if (sel) {
        const startRow = `<li class="step walk"><span class="ic">●</span><div><div class="st">${esc(nm(state.from))}</div></div></li>`;
        const body = r.legs.filter((l) => l.type === "ride" || l.min >= 1).map((l) => {
          if (l.type === "walk") {
            const dest = l.toStop ? nm(stopById[l.toStop]) : nm(state.to);
            return `<li class="step walk"><span class="ic">🚶</span><div><div class="st">${esc(t.walk)} ${mm(l.min)} ${esc(t.min)}</div><div class="ss">${esc(t.toStop)} ${esc(dest)}${l.km ? " · " + esc(fmtDist(l.km)) : ""}</div></div></li>`;
          }
          const rt = routeById[l.route], n = l.stops.length - 1, key = r.sig + l.route + l.from;
          const mid = l.stops.map((id) => `<li>${esc(nm(stopById[id]))}</li>`).join("");
          return `<li class="step" style="--lc:${colOf(l.route)}"><span class="ic">${icOf(l.route)}</span><div><div class="st">${esc(rname(rt))}</div><div class="ss"><b>${esc(t.board)}</b> ${esc(nm(stopById[l.from]))}</div><div class="ss">${n} ${esc(n === 1 ? t.stop : t.stops)} · ~${mm(l.wait)} ${esc(t.min)} ${esc(t.wait)} + ~${mm(l.min)} ${esc(t.min)} ${esc(t.ride)}</div><details class="more" data-k="${esc(key)}"${state.open[key] ? " open" : ""}><summary>${esc(t.showStops)}</summary><ul class="stoplist">${mid}</ul></details><div class="ss"><b>${esc(t.getOff)}</b> ${esc(nm(stopById[l.to]))}</div></div></li>`;
        }).join("");
        const endRow = `<li class="step walk"><span class="ic" style="background:var(--red);color:#fff">⚑</span><div><div class="st">${esc(nm(state.to))}</div></div></li>`;
        steps = `<ol class="steps">${startRow}${body}${endRow}</ol><a class="gm" href="${gmUrl(state.from, state.to)}" target="_blank" rel="noopener">${esc(t.gmaps)}</a><div class="note">${esc(t.est)}</div>`;
      }
      return `<div class="card" role="button" tabindex="0" aria-pressed="${sel}" data-i="${i}"><div class="ctop"><span class="mins">${mm(r.totalMin)}<small>${esc(t.min)}</small></span><span class="tag">${esc(tagOf(r))}</span></div><div class="meta"><span>${esc(chg)}</span>${walkKm ? `<span>· 🚶 ${esc(fmtDist(walkKm))}</span>` : ""}</div><div class="jbar">${bar}</div>${steps}</div>`;
    }).join("");
    el.querySelectorAll(".card").forEach((c) => {
      const go = (ev) => { if (ev && ev.target.closest("details,a")) return; if (+c.dataset.i === state.sel) return; state.sel = +c.dataset.i; fitRoute(); state.anim = true; renderContent(); draw(); };
      c.addEventListener("click", go); c.addEventListener("keydown", (e) => { if (e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); go(); } });
    });
    el.querySelectorAll("details.more").forEach((d) => d.addEventListener("toggle", () => { state.open[d.dataset.k] = d.open; }));
  }

  function focusLine(id) {
    state.focus = state.focus === id ? null : id;
    if (state.focus) {
      const list = state.focus === "brts" ? D.stops.filter((s) => s.mode === "brts") : routeById[state.focus].stops.map((x) => stopById[x]);
      fitBox(list, 70);
    } else fitAll();
    renderChips(); draw();
  }
  function renderChips() {
    const t = LX();
    $("chips").innerHTML = METRO.map((r) => `<button type="button" data-l="${r.id}" aria-pressed="${state.focus === r.id}" style="${state.focus === r.id ? "outline:2px solid var(--" + r.id + ")" : ""}"><i style="background:var(--${r.id})"></i>${esc(t[r.id])}</button>`).join("") +
      `<button type="button" data-l="brts" aria-pressed="${state.focus === "brts"}" style="${state.focus === "brts" ? "outline:2px solid var(--brts)" : ""}"><i style="background:var(--brts);border-radius:3px"></i>${esc(t.brtsChip)}</button>`;
    $("chips").querySelectorAll("button").forEach((b) => (b.onclick = () => { if (state.results.length) { state.results = []; state.from = null; state.to = null; syncInputs(); renderContent(); } focusLine(b.dataset.l); }));
  }

  /* ---------- chrome ---------- */
  function renderChrome() {
    const t = LX(); document.documentElement.lang = state.lang;
    $("tTitle").textContent = t.title; $("tSub").textContent = t.sub; $("tAbout").textContent = t.about; $("tBadge").textContent = t.badge;
    inputs.from.placeholder = t.from; inputs.to.placeholder = t.to; $("swap").setAttribute("aria-label", t.swap);
    $("aboutBody").innerHTML = ABOUT.map((p) => `<p>${esc(p)}</p>`).join("");
    document.querySelectorAll(".langs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
    renderChips(); syncInputs();
  }
  document.querySelectorAll(".langs button").forEach((b) => (b.onclick = () => {
    state.lang = b.dataset.lang; try { localStorage.setItem("amd-lang", state.lang); } catch (e) {}
    renderChrome(); renderContent(); draw(); save();
  }));

  /* ---------- boot / hot-reload state ---------- */
  function save() { try { window.claude && window.claude.hot && window.claude.hot.snapshot(() => ({ lang: state.lang, from: state.from, to: state.to })); } catch (e) {} }
  function start(d) {
    d = d || {};
    try { state.lang = d.lang || localStorage.getItem("amd-lang") || "en"; } catch (e) { state.lang = d.lang || "en"; }
    if (!T[state.lang]) state.lang = "en";
    state.from = d.from || null; state.to = d.to || null;
    fitAll(); renderChrome();
    state.results = state.from && state.to ? R.plan(D, state.from, state.to) : [];
    if (state.results.length) fitRoute();
    renderContent(); draw();
    if (window.ResizeObserver) new ResizeObserver(() => { map.invalidateSize(); }).observe($("map"));
    save();
  }
  const hot = window.claude && window.claude.hot;
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})();
