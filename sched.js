/* Schedule engine for Ahmedabad Metro.
   Sources (GMRC, gujaratmetrorail.com):
   - "Train Timings & Frequency" infographic: Blue and Red first/last trains and frequency bands.
   - "Metro Train Timetable w.e.f. 18.05.2026" PDF: trip-by-trip times for Yellow (Koteshwar Road - Mahatma Mandir)
     and Violet (GNLU - GIFT City). Only timing points are published; other stations are interpolated by distance.
   Blue and Red trips are GENERATED from the published frequencies (not a trip-by-trip list).
   BRTS has no trip-by-trip timetable here: it runs about 06:00-23:00 (reported by CEPT/AMC material, older sources), with an average wait that depends on the time of day. Outside those hours it is treated as not running. */
(function (root) {
  // ---- Yellow/Violet trips from the official PDF (42 runs each way). "-" = not a stop for that run.
  // up (toward Mahatma Mandir / GIFT): MOT KOT GNLU INFO SACH MM GIFT
  const UP = `06:52 06:55 07:10 07:19 07:27 07:38 -|07:18 07:21 07:36 - - - 07:42|07:30 07:33 07:48 07:57 08:05 08:16 -|07:55 07:58 08:13 08:22 08:30 08:41 -|08:06 08:09 08:24 - - - 08:30|08:19 08:22 08:37 08:46 08:54 09:05 -|08:35 08:38 08:54 - - - 09:01|08:49 08:52 09:07 09:16 09:24 09:35 -|09:05 09:08 09:23 09:32 09:40 09:51 -|09:31 09:34 09:49 09:58 10:06 10:17 -|09:43 09:46 10:01 - - - 10:07|09:51 09:54 10:09 10:18 10:26 10:37 -|10:20 10:23 10:38 10:47 10:55 11:06 -|10:44 10:47 11:02 11:11 11:19 11:30 -|11:08 11:11 11:26 11:35 11:43 11:54 -|11:32 11:35 11:50 11:59 12:07 12:18 -|11:57 12:00 12:15 12:24 12:32 12:43 -|12:21 12:24 12:39 12:48 12:56 13:07 -|12:45 12:48 13:03 13:12 13:20 13:31 -|13:09 13:12 13:27 13:36 13:44 13:55 -|13:34 13:37 13:52 14:01 14:09 14:20 -|13:59 14:02 14:17 14:26 14:34 14:45 -|14:22 14:25 14:40 14:49 14:57 15:08 -|14:47 14:50 15:05 15:14 15:22 15:33 -|15:12 15:15 15:30 15:39 15:47 15:58 -|15:36 15:39 15:54 16:03 16:11 16:22 -|15:48 15:51 16:06 - - - 16:12|16:00 16:03 16:18 16:27 16:35 16:46 -|16:25 16:28 16:43 16:52 17:00 17:11 -|16:35 16:38 16:53 - - - 16:59|16:49 16:52 17:07 17:16 17:24 17:35 -|17:13 17:16 17:31 17:40 17:48 17:59 -|17:38 17:41 17:56 18:05 18:13 18:24 -|17:48 17:51 18:06 - - - 18:12|18:02 18:05 18:20 18:29 18:37 18:48 -|18:26 18:29 18:44 18:53 19:01 19:12 -|18:39 18:42 18:57 - - - 19:03|18:50 18:53 19:08 19:17 19:25 19:36 -|19:15 19:18 19:33 19:42 19:50 20:01 -|19:40 19:43 19:58 20:07 20:15 20:26 -|20:14 20:17 20:32 20:41 20:49 21:00 -|21:17 21:20 21:35 21:44 21:52 22:03 -`;
  // down (toward Motera): GIFT MM SACH INFO GNLU KOT MOT
  const DN = `- 06:40 06:51 06:59 07:09 07:25 07:28|- 07:33 07:45 07:53 08:05 08:21 08:24|07:48 - - - 07:55 08:09 08:12|- 08:00 08:12 08:19 08:30 08:46 08:49|08:37 - - - 08:44 08:58 09:01|- 08:25 08:36 08:44 08:54 09:10 09:13|09:01 - - - 09:08 09:23 09:26|- 08:49 09:00 09:08 09:18 09:34 09:37|- 09:13 09:25 09:32 09:43 09:58 10:01|- 09:37 09:49 09:56 10:07 10:23 10:26|10:18 - - - 10:25 10:39 10:42|- 10:01 10:13 10:20 10:31 10:47 10:50|- 10:26 10:38 10:45 10:56 11:12 11:15|- 10:50 11:02 11:09 11:20 11:36 11:39|- 11:14 11:26 11:33 11:44 12:00 12:03|- 11:38 11:50 11:57 12:08 12:24 12:27|- 12:03 12:15 12:22 12:33 12:49 12:52|- 12:26 12:38 12:45 12:56 13:12 13:15|- 12:51 13:03 13:10 13:21 13:38 13:41|- 13:15 13:27 13:34 13:45 14:02 14:05|- 13:40 13:52 13:59 14:10 14:27 14:30|- 14:04 14:16 14:23 14:34 14:51 14:54|- 14:28 14:40 14:47 14:58 15:15 15:18|- 14:52 15:04 15:11 15:22 15:39 15:42|- 15:16 15:28 15:35 15:46 16:02 16:05|- 15:41 15:53 16:00 16:11 16:27 16:30|16:17 - - - 16:24 16:39 16:42|- 16:06 16:18 16:25 16:36 16:52 16:55|- 16:30 16:42 16:49 17:00 17:17 17:20|17:08 - - - 17:15 17:30 17:33|- 16:54 17:06 17:13 17:24 17:41 17:44|- 17:19 17:31 17:38 17:49 18:06 18:09|- 17:44 17:56 18:03 18:14 18:31 18:34|18:21 - - - 18:28 18:42 18:45|- 18:08 18:20 18:27 18:38 18:54 18:57|- 18:32 18:44 18:51 19:02 19:19 19:22|19:13 - - - 19:20 19:35 19:38|- 18:56 19:09 19:16 19:27 19:43 19:46|- 19:20 19:32 19:39 19:50 20:07 20:10|- 19:44 19:56 20:03 20:14 20:31 20:34|- 20:09 20:21 20:28 20:39 20:56 20:59|- 21:00 21:12 21:20 21:31 21:47 21:50`;
  const UP_IDS = ["motera", "koteshwar", "gnlu", "infocity", "sachivalaya", "mahatmamandir", "giftcity"];
  const DN_IDS = ["giftcity", "mahatmamandir", "sachivalaya", "infocity", "gnlu", "koteshwar", "motera"];
  const hm = (s) => { const [h, m] = s.split(":"); return +h * 60 + +m; };
  const parseTable = (txt, ids) => txt.split("|").map((row) => {
    const pts = []; row.split(" ").forEach((c, i) => { if (c !== "-") pts.push([ids[i], hm(c)]); }); return pts; });

  // ---- published frequencies (minutes)
  function blueHeadway(t, day) {
    if (t < 420 || t >= 1320) return 20;                              // 06:20-07:00 and 22:00-23:00
    const peak = (t >= 480 && t < 660) || (t >= 1020 && t < 1200);    // 08-11 and 17-20
    if (day === "wd") return peak ? 5.5 : 10;
    if (day === "sat") return peak ? 10 : 12;
    return 12;                                                        // Sunday
  }
  const redHeadway = (t) => (t < 1320 ? 12 : 20);                     // 06:16-22:00 / 22:00-23:00

  const busCache = new Map();
  let D = null, R = null, stopById = {}, routeById = {};
  const cache = {};
  const BLUE_TOTAL = 45, RED_TOTAL = 35, RED_PTS = [["apmc", 0], ["ohc", 14], ["motera", 32]];

  function init(data, router) { busCache.clear(); D = data; R = router; stopById = {}; routeById = {}; data.stops.forEach((s) => (stopById[s.id] = s)); data.routes.forEach((r) => (routeById[r.id] = r)); }

  // minutes at each stop of a route given anchor points [[stop, min]], interpolated by distance along the route's stop list
  function interp(route, pts) {
    const ids = routeById[route].stops, cum = [0];
    for (let i = 1; i < ids.length; i++) cum.push(cum[i - 1] + R.km(stopById[ids[i - 1]], stopById[ids[i]]));
    const idx = (id) => ids.indexOf(id), out = {};
    const a = pts.filter((p) => idx(p[0]) >= 0).sort((x, y) => idx(x[0]) - idx(y[0]));
    for (let k = 0; k < a.length; k++) {
      out[a[k][0]] = a[k][1];
      if (k + 1 < a.length) {
        const i0 = idx(a[k][0]), i1 = idx(a[k + 1][0]), span = cum[i1] - cum[i0] || 1;
        for (let i = i0 + 1; i < i1; i++) out[ids[i]] = a[k][1] + (a[k + 1][1] - a[k][1]) * (cum[i] - cum[i0]) / span;
      }
    }
    return out;
  }
  const lineOff = (route, pts) => interp(route, pts);   // offsets from the first anchor (0)

  function gen(route, dir, day) {
    const key = route + dir + day; if (cache[key]) return cache[key];
    let trips = [];
    const ids = routeById[route].stops;
    if (D.amtsTrips && D.amtsTrips[route]) {
      const a = D.amtsTrips[route];
      a.t.forEach((tr) => { const o = a.p[tr[1]], times = {}; for (let i = 0; i < ids.length; i++) if (o[i] >= 0 && times[ids[i]] === undefined) times[ids[i]] = tr[0] + o[i]; trips.push(times); });
    } else if (route === "blue") {
      const off = interp("blue", [[ids[0], 0], [ids[ids.length - 1], BLUE_TOTAL]]);
      for (let t = 380; t <= 1380; t += blueHeadway(t, day)) {
        const times = {}; ids.forEach((id) => (times[id] = dir > 0 ? t + off[id] : t + (BLUE_TOTAL - off[id]))); trips.push(times);
        if (t + blueHeadway(t, day) > 1380 && t < 1380) t = 1380 - blueHeadway(t, day);   // last train leaves both terminals at 23:00
      }
    } else if (route === "red") {
      const off = interp("red", RED_PTS);
      if (dir > 0) for (let t = 380; t <= 1390; t += redHeadway(t)) {
        if (t + redHeadway(t) > 1390 && t < 1390) { const tt = {}; ids.forEach((id) => (tt[id] = t + off[id])); trips.push(tt); t = 1390 - redHeadway(t); continue; } const times = {}; ids.forEach((id) => (times[id] = t + off[id])); trips.push(times); }
      else for (let t = 376; t <= 1380; t += redHeadway(t)) {
        if (t + redHeadway(t) > 1380 && t < 1380) { const tt = {}; ids.forEach((id) => (tt[id] = t + (RED_TOTAL - off[id]))); trips.push(tt); t = 1380 - redHeadway(t); continue; }
        const times = {}; ids.forEach((id) => (times[id] = t + (RED_TOTAL - off[id]))); trips.push(times); }
    } else if (route === "yellow" || route === "violet") {
      const tab = parseTable(dir > 0 ? UP : DN, dir > 0 ? UP_IDS : DN_IDS);
      tab.forEach((pts) => {
        const pr = pts.filter((p) => routeById[route].stops.includes(p[0]));
        // violet needs gnlu + giftcity; yellow needs 2+ yellow points
        if (pr.length >= 2) trips.push(interp(route, pr));
      });
    }
    trips = trips.filter((t) => Object.keys(t).length > 1).sort((a, b) => Math.min(...Object.values(a)) - Math.min(...Object.values(b)));
    return (cache[key] = trips);
  }

  const dirOf = (route, from, to) => { if (routeById[route].oneWay) return 1; const s = routeById[route].stops; return s.indexOf(to) > s.indexOf(from) ? 1 : -1; };
  const isTimed = (route) => route === "blue" || route === "red" || route === "yellow" || route === "violet" || !!(D.amtsTrips && D.amtsTrips[route]);

  // earliest run that serves both stops, departing `from` at or after `after`
  function ride(route, from, to, after, day) {
    const dir = dirOf(route, from, to); let best = null;
    gen(route, dir, day).forEach((t) => {
      if (t[from] === undefined || t[to] === undefined || t[to] <= t[from]) return;
      if (t[from] >= after - 1e-6 && (!best || t[from] < best[from])) best = t;
    });
    return best ? { dep: best[from], arr: best[to], dir } : null;
  }
  // next n departures from a stop in a direction
  function nextAt(route, stop, dir, after, day, n) {
    const out = [];
    gen(route, dir, day).forEach((t) => { if (t[stop] !== undefined && t[stop] >= after - 1e-6) out.push(t[stop]); });
    return out.sort((a, b) => a - b).slice(0, n || 3);
  }
  function firstAt(route, stop, dir, day) {
    let m = Infinity; gen(route, dir, day).forEach((t) => { if (t[stop] !== undefined && t[stop] < m) m = t[stop]; }); return isFinite(m) ? m : null;
  }
  function lastAt(route, stop, dir, day) {
    let m = -Infinity; gen(route, dir, day).forEach((t) => { if (t[stop] !== undefined && t[stop] > m) m = t[stop]; }); return isFinite(m) ? m : null;
  }

  // ---- clock (Asia/Kolkata)
  function now() {
    const d = new Date(Date.now() + 19800000);
    return { min: d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60, dow: d.getUTCDay() };
  }
  const dayType = (dow) => (dow === 0 ? "sun" : dow === 6 ? "sat" : "wd");
  const fmt = (m) => { m = Math.round(m); const h = Math.floor(m / 60) % 24, mi = ((m % 60) + 60) % 60; return String(h).padStart(2, "0") + ":" + String(mi).padStart(2, "0"); };

  // ---- fares (metro: by number of stations, token fare; BRTS: rough estimate)
  function metroFare(stations) { return stations <= 3 ? 5 : stations <= 7 ? 10 : stations <= 11 ? 15 : stations <= 15 ? 20 : 25; }
  function fare(legs) {
    let st = 0, brts = 0, any = false, drive = 0, amts = 0;
    legs.forEach((l) => {
      if (l.type === "drive") { const k = l.km || 0; drive += l.veh === "auto" ? 25 + 20 * Math.max(0, k - 1.2) : 50 + 13 * k; return; }
      if (l.type !== "ride") return; any = true;
      if (routeById[l.route].mode === "metro") st += l.stops.length - 1;
      else if (routeById[l.route].mode === "amts") { let k = 0; for (let i = 1; i < l.stops.length; i++) k += R.km(stopById[l.stops[i - 1]], stopById[l.stops[i]]); amts += Math.min(30, Math.max(5, Math.round(5 + k * 1.1))); }
      else { let k = 0; for (let i = 1; i < l.stops.length; i++) k += R.km(stopById[l.stops[i - 1]], stopById[l.stops[i]]); brts += Math.min(25, Math.max(5, Math.round(k * 1.2 * 1.3))); }
    });
    const metro = st ? metroFare(st) : 0;
    drive = Math.round(drive / 5) * 5;
    return { total: metro + brts + amts + drive, metro, brts, amts, drive, stations: st, any };
  }

  // ---- BRTS service hours (estimates: ~06:00 first bus, last boarding ~22:45). Average wait = half the headway.
  const BUS_FIRST = 360, BUS_LAST = 1365;
  function busService(t, day) {
    if (t > BUS_LAST) return { closed: true };
    const peak = (t >= 480 && t < 660) || (t >= 1050 && t < 1230);        // 08-11, 17:30-20:30
    const head = t < 420 || t >= 1290 ? 15 : peak ? 5 : day === "sun" ? 12 : 9;
    return { closed: false, wait: head / 2 };
  }

  // ---- put real clock times on a planned journey
  const BOARD_BUFFER = 2; // minutes to reach the platform
  function simulate(res, start, day) {
    let t = start; const legs = []; let ended = null;
    for (const l of res.legs) {
      if (l.type !== "ride") { legs.push({ start: t, end: t + l.min }); t += l.min; continue; }
      if (isTimed(l.route)) {
        const r = ride(l.route, l.from, l.to, t + BOARD_BUFFER, day);
        if (!r) {
          const dir = dirOf(l.route, l.from, l.to);
          ended = { kind: "over", route: l.route, stop: l.from, first: firstAt(l.route, l.from, dir, day), last: lastAt(l.route, l.from, dir, day) };
          break;
        }
        if (r.dep - t > 75) { ended = { kind: "gap", route: l.route, stop: l.from, next: r.dep, wait: r.dep - t }; break; }
        const next = nextAt(l.route, l.from, r.dir, r.dep + 0.01, day, 3);
        legs.push({ dep: r.dep, arr: r.arr, wait: r.dep - t, next, timed: true }); t = r.arr;
      } else {
        // BRTS / other untimed buses: service window + average wait by time of day
        const sv = busService(t + BOARD_BUFFER, day);
        if (sv.closed) { ended = { kind: "over", route: l.route, stop: l.from, first: BUS_FIRST, last: BUS_LAST }; break; }
        if (sv.wait - 0 > 0 && t + BOARD_BUFFER < BUS_FIRST && BUS_FIRST - t > 75) { ended = { kind: "gap", route: l.route, stop: l.from, next: BUS_FIRST, wait: BUS_FIRST - t }; break; }
        const w = Math.max(sv.wait, t + BOARD_BUFFER < BUS_FIRST ? BUS_FIRST - t : 0);
        legs.push({ dep: t + w, arr: t + w + l.min, wait: w, next: [], timed: false }); t += w + l.min;
      }
    }
    return ended ? { ok: false, ended, start } : { ok: true, start, arr: t, total: t - start, legs };
  }

  // which AMTS routes have trips around time t (cached per 10-minute bucket), and their average wait
  function busCtx(t) {
    const key = Math.floor(t / 10); if (busCache.has(key)) return busCache.get(key);
    const tt = key * 10 + 5, active = new Set(), wait = {};
    if (D && D.amtsTrips) D.routes.forEach((r) => { const a = D.amtsTrips[r.id]; if (!a) return; let n = 0;
      for (let i = 0; i < a.t.length; i++) { const x = a.t[i][0]; if (x >= tt - 45 && x <= tt + 105) n++; }
      if (n) { active.add(r.id); wait[r.id] = Math.min(60, Math.max(2, 100 / n)); } });
    const out = { active, wait }; busCache.set(key, out); return out;
  }
  const api = { busCtx, busService, BUS_FIRST, BUS_LAST, init, now, dayType, fmt, ride, nextAt, firstAt, lastAt, simulate, fare, metroFare, gen, dirOf };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AMDSched = api;
})(typeof window !== "undefined" ? window : globalThis);
