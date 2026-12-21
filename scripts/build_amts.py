#!/usr/bin/env python3
"""Build data/amts.js (compact AMTS bus timetable) from the community GTFS feed
https://github.com/croyla/amd-gtfs (MIT licence; built from the AMTS website amts.co.in).
Only the AMTS agency is used. Usage: build_amts.py path/to/gtfs.zip data/amts.js"""
import csv, io, json, sys, zipfile, statistics, collections

zf = zipfile.ZipFile(sys.argv[1])
rd = lambda n: csv.DictReader(io.TextIOWrapper(zf.open(n), encoding="utf-8"))
routes = {r["route_id"]: r for r in rd("routes.txt") if r["agency_id"] == "AMTS"}
trips = {t["trip_id"]: t for t in rd("trips.txt") if t["route_id"] in routes}
stops = {s["stop_id"]: s for s in rd("stops.txt")}
rows = collections.defaultdict(list)
for r in rd("stop_times.txt"):
    if r["trip_id"] in trips:
        rows[r["trip_id"]].append((int(r["stop_sequence"]), r["stop_id"], r["departure_time"] or r["arrival_time"]))

def mins(s):
    h, m, sec = s.split(":"); return int(h) * 60 + int(m) + (1 if int(sec) >= 30 else 0)

def inbox(s): return 22.80 <= float(s["stop_lat"]) <= 23.40 and 72.30 <= float(s["stop_lon"]) <= 72.90

groups = collections.defaultdict(list)
for tid, v in rows.items():
    v.sort(); t = trips[tid]
    groups[(routes[t["route_id"]]["route_short_name"], t["direction_id"])].append([(sid, mins(tm)) for _, sid, tm in v])

stop_idx, stop_list = {}, []
def sidx(sid):
    if sid not in stop_idx:
        s = stops[sid]; stop_idx[sid] = len(stop_list)
        stop_list.append([s["stop_name"].strip(), round(float(s["stop_lat"]), 5), round(float(s["stop_lon"]), 5)])
    return stop_idx[sid]

out = []
for (name, d), tl in sorted(groups.items()):
    # longest stop pattern (inside the area) is the route; other patterns map onto it by stop id
    pats = collections.Counter(tuple(s for s, _ in t) for t in tl)
    best = max(pats, key=lambda p: (len(p), pats[p]))
    seq = []; seen = set()
    for s in best:
        if s not in seen and inbox(stops[s]): seq.append(s); seen.add(s)
    if len(seq) < 2: continue
    pos = {s: i for i, s in enumerate(seq)}
    tpls, tpl_idx, trs, seenkey = [], {}, [], set()
    for t in tl:
        offs = [-1] * len(seq); first = None
        for sid, m in t:
            if sid in pos and offs[pos[sid]] < 0:
                if first is None: first = m
                offs[pos[sid]] = m - first
        if first is None or sum(1 for o in offs if o >= 0) < 2: continue
        # start time = time the trip would be at seq[0] (extrapolated from first visited stop)
        i0 = next(i for i, o in enumerate(offs) if o >= 0)
        start = first - offs[i0]
        k = json.dumps(offs)
        if k not in tpl_idx: tpl_idx[k] = len(tpls); tpls.append(offs)
        key = (first, tpl_idx[k], i0)
        if key in seenkey: continue
        seenkey.add(key); trs.append([first, tpl_idx[k]])
    if not trs: continue
    # median offset per stop (monotone) for routing estimates
    med = []
    for i in range(len(seq)):
        vals = [tp[i] - tp[next(j for j, o in enumerate(tp) if o >= 0)] for tp in tpls if tp[i] >= 0]
        med.append(statistics.median(vals) if vals else None)
    # NOTE: offsets in tpls are relative to the first stop the trip visits; the base index differs per template
    # so store each template's base index too.
    base = [next(j for j, o in enumerate(tp) if o >= 0) for tp in tpls]
    # median absolute offset from seq[0] (interpolated)
    absm = []
    for i in range(len(seq)):
        vals = []
        for tp, b in zip(tpls, base):
            if tp[i] >= 0 and b == 0: vals.append(tp[i])
        absm.append(statistics.median(vals) if vals else None)
    if absm[0] is None: absm[0] = 0
    # fill gaps by linear interpolation, force monotone
    last = 0
    for i in range(len(absm)):
        if absm[i] is None:
            j = next((k for k in range(i + 1, len(absm)) if absm[k] is not None), None)
            absm[i] = last + 1 if j is None else last + (absm[j] - last) / (j - i + 1)
        absm[i] = max(absm[i], last); last = absm[i]
    starts = sorted(t[0] for t in trs)
    span = (starts[-1] - starts[0]) or 1
    head = span / max(1, len(starts) - 1) if len(starts) > 1 else 120
    out.append({"n": name, "d": int(d), "to": stops[seq[-1]]["stop_name"].strip(), "s": [sidx(s) for s in seq],
                "o": [round(x, 1) for x in absm], "h": round(head, 1), "b": base, "p": tpls, "t": sorted(trs)})

data = {"src": "croyla/amd-gtfs (MIT), built from amts.co.in; feed dated " + zf.read("feed_info.txt").decode().splitlines()[-1],
        "stops": stop_list, "routes": out}
js = "window.AMTS_DATA=" + json.dumps(data, separators=(",", ":"), ensure_ascii=False) + ";\n"
open(sys.argv[2], "w", encoding="utf-8").write(js)
print("routes", len(out), "stops", len(stop_list), "trips", sum(len(r["t"]) for r in out), "bytes", len(js))
