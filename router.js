/* Journey planner: Dijkstra over street nodes + platform nodes.
   All times are ESTIMATES (no live data, no timetable). */
(function (root) {
  const CFG = {
    walkKmh: 4.5, walkDetour: 1.3,
    maxAccessKm: 2.6, maxBusAccessKm: 1.2,
    veh: { auto: { kmh: 24, detour: 1.35, pick: 4 }, cab: { kmh: 26, detour: 1.35, pick: 6 } },
    maxVehKm: 20, minVehKm: 0.8,      // max walk from/to a stop
    maxXferKm: 0.45,       // max walk between different stops (interchange)
    speed: { metro: 38, brts: 20, amts: 18 }, // km/h average incl. dwell
    rideDetour: { metro: 1.05, brts: 1.3, amts: 1.2 },
    dwellMin: { metro: 0.3, brts: 0.4, amts: 0.5 }
  };

  function km(a, b) {
    const R = 6371, rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
    const h = Math.sin(dLat / 2) ** 2 +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const walkMin = (d) => (d * CFG.walkDetour) / CFG.walkKmh * 60;

  // One shared graph per dataset (edge costs depend on the variant and are applied while searching).
  const GRAPH = new WeakMap();
  function graph(data) {
    if (GRAPH.has(data)) return GRAPH.get(data);
    const stopById = {}; data.stops.forEach((s) => (stopById[s.id] = s));
    const adj = new Map();
    const add = (a, b, e) => { e.to = b; let l = adj.get(a); if (!l) adj.set(a, (l = [])); l.push(e); };
    const used = new Set();
    data.routes.forEach((r) => {
      const m = r.mode, one = !!r.oneWay;
      for (let i = 0; i < r.stops.length; i++) {
        const sid = r.stops[i]; used.add(sid);
        const plat = "p:" + r.id + ":" + sid, onb = "r:" + r.id + ":" + sid, street = "s:" + sid;
        // p = boarded at this stop; r = on the vehicle after riding at least one hop (only then can you get off)
        add(street, plat, { kind: "board", route: r.id, stop: sid, t: r.waitMin, m: m });
        add(onb, street, { kind: "alight", route: r.id, stop: sid, t: 0 });
        add(onb, "e:" + sid, { kind: "alight", route: r.id, stop: sid, t: 0 });
        if (i + 1 < r.stops.length) {
          const nid = r.stops[i + 1];
          const t = r.off ? Math.max(0.3, r.off[i + 1] - r.off[i])
            : km(stopById[sid], stopById[nid]) * CFG.rideDetour[m] / CFG.speed[m] * 60 + CFG.dwellMin[m];
          const fw = { kind: "ride", route: r.id, fs: sid, ts: nid, t: t };
          add(plat, "r:" + r.id + ":" + nid, fw); add(onb, "r:" + r.id + ":" + nid, fw);
          if (!one) {
            const bw = { kind: "ride", route: r.id, fs: nid, ts: sid, t: t };
            add("p:" + r.id + ":" + nid, onb, bw); add("r:" + r.id + ":" + nid, onb, bw);
          }
        }
      }
    });
    // interchange walking between different nearby stops (grid lookup)
    const ids = [...used], cell = 0.005, grid = new Map();
    ids.forEach((id) => { const s = stopById[id], k = Math.floor(s.lat / cell) + "," + Math.floor(s.lon / cell); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(id); });
    ids.forEach((id) => {
      const a = stopById[id], cy = Math.floor(a.lat / cell), cx = Math.floor(a.lon / cell);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) (grid.get((cy + dy) + "," + (cx + dx)) || []).forEach((jd) => {
        if (jd === id) return;
        const d = km(a, stopById[jd]);
        if (d <= CFG.maxXferKm) add("s:" + id, "s:" + jd, { kind: "xfer", fs: id, ts: jd, t: walkMin(d), dist: d });
      });
    });
    const g = { adj, stopById, used }; GRAPH.set(data, g); return g;
  }

  function dijkstra(adj, extra, src, dst, opts) {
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
    const modes = opts.modes, bp = opts.boardPenalty, ww = opts.walkWeight, bus = opts.bus, t0 = opts.t0 || 0;
    const relax = (d, u, e) => {
      let c;
      if (e.kind === "board") {
        if (modes && !modes.includes(e.m)) return;
        let w = e.t;
        if (e.m === "amts" && bus) { const x = bus(t0 + d); if (!x.active.has(e.route)) return; w = x.wait[e.route]; }
        if (w !== e.t) e = Object.assign({}, e, { t: w });
        c = w + bp;
      }
      else if (e.kind === "walk" || e.kind === "walkdirect" || e.kind === "xfer") c = e.t * ww;
      else c = e.t;
      const nd = d + c;
      if (nd < (dist.has(e.to) ? dist.get(e.to) : Infinity)) { dist.set(e.to, nd); prev.set(e.to, { from: u, edge: e }); push([nd, e.to]); }
    };
    while (heap.length) {
      const [d, u] = pop();
      if (done.has(u)) continue; done.add(u);
      if (u === dst) break;
      const a = adj.get(u); if (a) for (let i = 0; i < a.length; i++) relax(d, u, a[i]);
      const x = extra.get(u); if (x) for (let i = 0; i < x.length; i++) relax(d, u, x[i]);
    }
    if (!dist.has(dst)) return null;
    const path = []; let cur = dst;
    while (cur !== src) { const p = prev.get(cur); path.push(p.edge); cur = p.from; }
    return path.reverse();
  }

  function plan1(data, from, to, opts, access) {
    const g = graph(data), adj = g.adj, extra = new Map();
    const ex = (k, e) => { let l = extra.get(k); if (!l) extra.set(k, (l = [])); l.push(e); };
    const O = "origin", D = "dest";
    const direct = km(from, to), modes = opts.modes;
    const V = access && CFG.veh[access];
    const vt = V ? (d) => V.pick + (d * V.detour) / V.kmh * 60 : null;
    g.used.forEach((sid) => {
      const s = g.stopById[sid];
      if (modes && !modes.includes(s.mode)) return;
      const lim = s.mode === "amts" ? CFG.maxBusAccessKm : CFG.maxAccessKm;
      const a = km(from, s), b = km(to, s);
      if (a <= lim) ex(O, { to: "s:" + sid, kind: "walk", t: walkMin(a), dist: a, stop: sid });
      if (b <= lim) ex("e:" + sid, { to: D, kind: "walk", t: walkMin(b), dist: b, stop: sid });
      if (V) {
        if (a >= CFG.minVehKm && a <= CFG.maxVehKm) ex(O, { to: "s:" + sid, kind: "drive", veh: access, t: vt(a), dist: a * V.detour, stop: sid });
        if (b >= CFG.minVehKm && b <= CFG.maxVehKm) ex("e:" + sid, { to: D, kind: "drive", veh: access, t: vt(b), dist: b * V.detour, stop: sid });
      }
    });
    ex(O, { to: D, kind: "walkdirect", t: walkMin(direct), dist: direct });
    const path = dijkstra(adj, extra, O, D, opts);
    if (!path) return null;
    return summarize(data, g, path, from, to, opts);
  }

  // Compress raw edges into human legs
  function summarize(data, g, path, from, to, opts) {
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
        const w = e.t;
        legs.push({ type: "ride", route: e.route, mode: routeById[e.route].mode, from: e.stop, to: e.stop, stops: [e.stop], wait: w, min: 0 });
        total += w;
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
    { key: "bus",      modes: ["amts", "brts"], boardPenalty: 4, walkWeight: 1 },
    { key: "bus2",     modes: ["amts", "brts"], boardPenalty: 14, walkWeight: 2 },
    { key: "metro",    modes: ["metro"],  boardPenalty: 0,  walkWeight: 1 },
    { key: "metro2",   modes: ["metro"],  boardPenalty: 15, walkWeight: 1.8 },
    { key: "brts",     modes: ["brts"],   boardPenalty: 0,  walkWeight: 1 },
    { key: "brts2",    modes: ["brts"],   boardPenalty: 12, walkWeight: 2 }
  ];

  function plan(data, from, to, ctx) {
    const out = [], seen = new Set();
    VARIANTS.forEach((v) => {
      const r = plan1(data, from, to, ctx ? Object.assign({}, v, ctx) : v);
      if (r && !seen.has(r.sig)) { seen.add(r.sig); r.key = v.key; out.push(r); }
    });
    out.sort((a, b) => a.totalMin - b.totalMin);
    const hasTransit = out.some((r) => r.legs.some((l) => l.type === "ride"));
    const keep = out.filter((r) => !(hasTransit && r.sig === "w" && r.totalMin > 30));
    return keep.slice(0, 7);
  }

  // Walk access/egress options plus "auto / cab / own bike to the station" options.
  function planAll(data, from, to, ctx) {
    const base = plan(data, from, to, ctx), out = base.slice(), seen = new Set(base.map((r) => r.sig));
    Object.keys(CFG.veh).forEach((veh) => {
      let best = null;
      VARIANTS.filter((v) => ["fastest", "fewer", "lesswalk", "metro"].includes(v.key)).forEach((v) => {
        const r = plan1(data, from, to, ctx ? Object.assign({}, v, ctx) : v, veh);
        if (!r || !r.legs.some((l) => l.type === "drive") || !r.legs.some((l) => l.type === "ride")) return;
        // an auto/cab combo only makes sense if the bus/train part does most of the work
        const ride = r.legs.reduce((s, l) => s + (l.type === "ride" ? l.min : 0), 0);
        if (ride < 12 || ride < r.totalMin * 0.35) return;
        if (!best || r.totalMin < best.totalMin) best = r;
      });
      if (best && !seen.has(best.sig)) { seen.add(best.sig); best.access = veh; best.key = "fastest"; out.push(best); }
    });
    return out.sort((a, b) => a.totalMin - b.totalMin).slice(0, 8);
  }

  const api = { plan, planAll, plan1, VARIANTS, km, CFG, walkMin };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AMDRouter = api;
})(typeof window !== "undefined" ? window : globalThis);
