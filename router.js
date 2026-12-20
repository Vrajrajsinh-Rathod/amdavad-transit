/* Journey planner: Dijkstra over street nodes + platform nodes.
   All times are ESTIMATES (no live data, no timetable). */
(function (root) {
  const CFG = {
    walkKmh: 4.5, walkDetour: 1.3,
    maxAccessKm: 2.2,
    veh: { auto: { kmh: 24, detour: 1.35, pick: 4 }, cab: { kmh: 26, detour: 1.35, pick: 6 } },
    maxVehKm: 20, minVehKm: 0.8,      // max walk from/to a stop
    maxXferKm: 0.45,       // max walk between different stops (interchange)
    speed: { metro: 38, brts: 20 }, // km/h average incl. dwell
    rideDetour: { metro: 1.05, brts: 1.3 },
    dwellMin: { metro: 0.3, brts: 0.4 }
  };

  function km(a, b) {
    const R = 6371, rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
    const h = Math.sin(dLat / 2) ** 2 +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const walkMin = (d) => (d * CFG.walkDetour) / CFG.walkKmh * 60;

  function build(data, opts) {
    const stopById = {}; data.stops.forEach((s) => (stopById[s.id] = s));
    const routes = data.routes.filter((r) => !opts.modes || opts.modes.includes(r.mode));
    const adj = new Map();
    const add = (a, b, e) => {
      if (!adj.has(a)) adj.set(a, []);
      adj.get(a).push(Object.assign({ to: b }, e));
    };
    const used = new Set();
    routes.forEach((r) => {
      for (let i = 0; i < r.stops.length; i++) {
        const sid = r.stops[i]; used.add(sid);
        const plat = "p:" + r.id + ":" + sid, onb = "r:" + r.id + ":" + sid, street = "s:" + sid;
        // p = boarded at this stop; r = on the vehicle after riding at least one hop (only then can you get off)
        add(street, plat, { kind: "board", route: r.id, stop: sid, t: r.waitMin, cost: r.waitMin + opts.boardPenalty });
        add(onb, street, { kind: "alight", route: r.id, stop: sid, t: 0, cost: 0 });
        add(onb, "e:" + sid, { kind: "alight", route: r.id, stop: sid, t: 0, cost: 0 });
        if (i + 1 < r.stops.length) {
          const nid = r.stops[i + 1];
          const d = km(stopById[sid], stopById[nid]) * CFG.rideDetour[r.mode];
          const t = d / CFG.speed[r.mode] * 60 + CFG.dwellMin[r.mode];
          const fw = { kind: "ride", route: r.id, fs: sid, ts: nid, t, cost: t }, bw = { kind: "ride", route: r.id, fs: nid, ts: sid, t, cost: t };
          add(plat, "r:" + r.id + ":" + nid, fw); add(onb, "r:" + r.id + ":" + nid, fw);
          add("p:" + r.id + ":" + nid, onb, bw); add("r:" + r.id + ":" + nid, onb, bw);
        }
      }
    });
    // interchange walking between different nearby stops
    const ids = [...used];
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
      const a = stopById[ids[i]], b = stopById[ids[j]];
      const d = km(a, b);
      if (d <= CFG.maxXferKm) {
        const t = walkMin(d);
        add("s:" + a.id, "s:" + b.id, { kind: "xfer", fs: a.id, ts: b.id, t, cost: t * opts.walkWeight, dist: d });
        add("s:" + b.id, "s:" + a.id, { kind: "xfer", fs: b.id, ts: a.id, t, cost: t * opts.walkWeight, dist: d });
      }
    }
    return { adj, stopById, used };
  }

  function dijkstra(adj, src, dst) {
    const dist = new Map([[src, 0]]), prev = new Map(), done = new Set();
    const heap = [[0, src]];
    const push = (x) => { heap.push(x); let i = heap.length - 1;
      while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop();
      if (heap.length) { heap[0] = last; let i = 0;
        for (;;) { let l = 2 * i + 1, r = l + 1, m = i;
          if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
          if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
          if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } }
      return top; };
    while (heap.length) {
      const [d, u] = pop();
      if (done.has(u)) continue; done.add(u);
      if (u === dst) break;
      (adj.get(u) || []).forEach((e) => {
        const nd = d + e.cost;
        if (nd < (dist.has(e.to) ? dist.get(e.to) : Infinity)) {
          dist.set(e.to, nd); prev.set(e.to, { from: u, edge: e }); push([nd, e.to]);
        }
      });
    }
    if (!dist.has(dst)) return null;
    const path = []; let cur = dst;
    while (cur !== src) { const p = prev.get(cur); path.push(p.edge); cur = p.from; }
    return path.reverse();
  }

  function plan1(data, from, to, opts, access) {
    const g = build(data, opts);
    const adj = g.adj;
    const O = "origin", D = "dest";
    const direct = km(from, to);
    [...g.used].forEach((sid) => {
      const s = g.stopById[sid];
      const a = km(from, s), b = km(to, s);
      if (a <= CFG.maxAccessKm) { if (!adj.has(O)) adj.set(O, []);
        adj.get(O).push({ to: "s:" + sid, kind: "walk", t: walkMin(a), cost: walkMin(a) * opts.walkWeight, dist: a, stop: sid }); }
      if (b <= CFG.maxAccessKm) { if (!adj.has("e:" + sid)) adj.set("e:" + sid, []);
        adj.get("e:" + sid).push({ to: D, kind: "walk", t: walkMin(b), cost: walkMin(b) * opts.walkWeight, dist: b, stop: sid }); }
    });
    if (access && CFG.veh[access]) {
      const V = CFG.veh[access];
      const vt = (d) => V.pick + (d * V.detour) / V.kmh * 60;
      [...g.used].forEach((sid) => {
        const s = g.stopById[sid], a = km(from, s), b = km(to, s);
        if (a >= CFG.minVehKm && a <= CFG.maxVehKm) { if (!adj.has(O)) adj.set(O, []);
          adj.get(O).push({ to: "s:" + sid, kind: "drive", veh: access, t: vt(a), cost: vt(a), dist: a * V.detour, stop: sid }); }
        if (b >= CFG.minVehKm && b <= CFG.maxVehKm) { if (!adj.has("e:" + sid)) adj.set("e:" + sid, []);
          adj.get("e:" + sid).push({ to: D, kind: "drive", veh: access, t: vt(b), cost: vt(b), dist: b * V.detour, stop: sid }); }
      });
    }
    if (!adj.has(O)) adj.set(O, []);
    adj.get(O).push({ to: D, kind: "walkdirect", t: walkMin(direct), cost: walkMin(direct) * opts.walkWeight, dist: direct });
    const path = dijkstra(adj, O, D);
    if (!path) return null;
    return summarize(data, g, path, from, to);
  }

  // Compress raw edges into human legs
  function summarize(data, g, path, from, to) {
    const routeById = {}; data.routes.forEach((r) => (routeById[r.id] = r));
    const legs = []; let total = 0;
    for (let i = 0; i < path.length; i++) {
      const e = path[i];
      if (e.kind === "walk" || e.kind === "walkdirect" || e.kind === "xfer") {
        const last = legs[legs.length - 1];
        const seg = { type: "walk", min: e.t, km: e.dist };
        if (e.kind === "walkdirect") { seg.from = from; seg.to = to; }
        else if (e.kind === "xfer") { seg.fromStop = e.fs; seg.toStop = e.ts; }
        else if (i === 0) { seg.toStop = e.stop; } else { seg.fromStop = e.stop; seg.toDest = true; }
        legs.push(seg); total += e.t;
      } else if (e.kind === "drive") {
        const seg = { type: "drive", veh: e.veh, min: e.t, km: e.dist };
        if (i === 0) seg.toStop = e.stop; else { seg.fromStop = e.stop; seg.toDest = true; }
        legs.push(seg); total += e.t;
      } else if (e.kind === "board") {
        legs.push({ type: "ride", route: e.route, mode: routeById[e.route].mode, from: e.stop, to: e.stop, stops: [e.stop], wait: e.t, min: 0 });
        total += e.t;
      } else if (e.kind === "ride") {
        const l = legs[legs.length - 1]; l.to = e.ts; l.stops.push(e.ts); l.min += e.t; total += e.t;
      }
    }
    return { legs, totalMin: total,
      changes: legs.filter((l) => l.type === "ride").length - 1,
      sig: legs.map((l) => l.type === "ride" ? l.route + ":" + l.from + ">" + l.to : l.type === "drive" ? "d" + l.veh : "w").join("|") };
  }

  const VARIANTS = [
    { key: "fastest",  modes: null,       boardPenalty: 0,  walkWeight: 1 },
    { key: "fewer",    modes: null,       boardPenalty: 10, walkWeight: 1 },
    { key: "fewer2",   modes: null,       boardPenalty: 30, walkWeight: 1 },
    { key: "lesswalk", modes: null,       boardPenalty: 3,  walkWeight: 2.2 },
    { key: "lesswalk2",modes: null,       boardPenalty: 6,  walkWeight: 5 },
    { key: "metro",    modes: ["metro"],  boardPenalty: 0,  walkWeight: 1 },
    { key: "metro2",   modes: ["metro"],  boardPenalty: 15, walkWeight: 1.8 },
    { key: "brts",     modes: ["brts"],   boardPenalty: 0,  walkWeight: 1 },
    { key: "brts2",    modes: ["brts"],   boardPenalty: 12, walkWeight: 2 }
  ];

  function plan(data, from, to) {
    const out = [], seen = new Set();
    VARIANTS.forEach((v) => {
      const r = plan1(data, from, to, v);
      if (r && !seen.has(r.sig)) { seen.add(r.sig); r.key = v.key; out.push(r); }
    });
    out.sort((a, b) => a.totalMin - b.totalMin);
    const hasTransit = out.some((r) => r.legs.some((l) => l.type === "ride"));
    const keep = out.filter((r) => !(hasTransit && r.sig === "w" && r.totalMin > 30));
    return keep.slice(0, 5);
  }

  // Walk access/egress options plus "auto / cab / own bike to the station" options.
  function planAll(data, from, to) {
    const base = plan(data, from, to), out = base.slice(), seen = new Set(base.map((r) => r.sig));
    Object.keys(CFG.veh).forEach((veh) => {
      let best = null;
      VARIANTS.forEach((v) => {
        const r = plan1(data, from, to, v, veh);
        if (!r || !r.legs.some((l) => l.type === "drive") || !r.legs.some((l) => l.type === "ride")) return;
        if (!best || r.totalMin < best.totalMin) best = r;
      });
      if (best && !seen.has(best.sig)) { seen.add(best.sig); best.access = veh; best.key = "fastest"; out.push(best); }
    });
    return out.sort((a, b) => a.totalMin - b.totalMin).slice(0, 6);
  }

  const api = { plan, planAll, plan1, VARIANTS, km, CFG, walkMin };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AMDRouter = api;
})(typeof window !== "undefined" ? window : globalThis);
