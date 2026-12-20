#!/usr/bin/env python3
"""Builds places.json (name, lat, lon, area, type) for Ahmedabad from OPEN data only:
 - Overture Maps places (CDLA-Permissive / ODbL)   - OpenStreetMap via Overpass (ODbL)
No Google data is used. Output is merged and de-duplicated."""
import json, sys, os, re, time, urllib.request, urllib.parse

BBOX = (72.35, 22.85, 72.80, 23.30)  # west, south, east, north
OUT = sys.argv[1] if len(sys.argv) > 1 else "places.json"

def inside(lat, lon):
    return BBOX[1] < lat < BBOX[3] and BBOX[0] < lon < BBOX[2]

def clean(n):
    return re.sub(r"\s+", " ", str(n or "")).strip()

def load_overture(path):
    out = []
    if not os.path.exists(path): return out
    d = json.load(open(path))
    for f in d.get("features", []):
        p = f.get("properties", {}); g = f.get("geometry") or {}
        if g.get("type") != "Point": continue
        lon, lat = g["coordinates"][:2]
        if not inside(lat, lon): continue
        def js(v):
            if isinstance(v, str):
                try: return json.loads(v)
                except Exception: return v
            return v
        names = js(p.get("names")) or {}
        name = clean(names.get("primary") if isinstance(names, dict) else names)
        conf = p.get("confidence")
        if not name or (conf is not None and float(conf) < 0.4): continue
        cats = js(p.get("categories")) or {}
        cat = clean((cats.get("primary") if isinstance(cats, dict) else "")).replace("_", " ")
        addr = js(p.get("addresses")) or []
        area = ""
        if isinstance(addr, list) and addr and isinstance(addr[0], dict):
            area = clean(addr[0].get("locality") or addr[0].get("freeform") or "")
        out.append([name, round(lat, 5), round(lon, 5), area[:40], cat[:24]])
    return out

OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter",
            "https://overpass.private.coffee/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"]
QUERY = """[out:json][timeout:240];
(
  nwr["name"]["landuse"="residential"]({s},{w},{n},{e});
  nwr["name"]["building"~"apartments|residential|dormitory|house"]({s},{w},{n},{e});
  nwr["name"]["place"~"suburb|neighbourhood|quarter|village|locality|hamlet"]({s},{w},{n},{e});
  nwr["name"]["amenity"]({s},{w},{n},{e});
  nwr["name"]["shop"]({s},{w},{n},{e});
  nwr["name"]["tourism"]({s},{w},{n},{e});
  nwr["name"]["leisure"]({s},{w},{n},{e});
  nwr["name"]["office"]({s},{w},{n},{e});
  nwr["name"]["railway"~"station|halt"]({s},{w},{n},{e});
  nwr["name"]["highway"="bus_stop"]({s},{w},{n},{e});
  nwr["name"]["healthcare"]({s},{w},{n},{e});
  nwr["name"]["historic"]({s},{w},{n},{e});
);
out center tags;"""

def load_osm():
    q = QUERY.format(w=BBOX[0], s=BBOX[1], e=BBOX[2], n=BBOX[3])
    data = None
    for attempt in range(3):
        for url in OVERPASS:
            try:
                req = urllib.request.Request(url, data=urllib.parse.urlencode({"data": q}).encode(), headers={"User-Agent": "amdavad-transit-places-builder/1.0 (github.com/Vrajrajsinh-Rathod/amdavad-transit)"})
                data = json.load(urllib.request.urlopen(req, timeout=300)); print("overpass ok:", url, len(data.get("elements", []))); break
            except Exception as e:
                print("overpass failed:", url, e)
        if data: break
        time.sleep(20)
    out = []
    for el in (data or {}).get("elements", []):
        t = el.get("tags", {})
        lat = el.get("lat") or (el.get("center") or {}).get("lat"); lon = el.get("lon") or (el.get("center") or {}).get("lon")
        if lat is None or not inside(lat, lon): continue
        name = clean(t.get("name:en") or t.get("name"))
        if not name: continue
        kind = (t.get("landuse") == "residential" and "society") or (t.get("building") in ("apartments", "residential") and "apartments") or t.get("place") or t.get("amenity") or t.get("shop") or t.get("tourism") or t.get("leisure") or t.get("office") or t.get("railway") or t.get("healthcare") or t.get("historic") or ("bus stop" if t.get("highway") == "bus_stop" else "")
        area = clean(t.get("addr:suburb") or t.get("addr:neighbourhood") or t.get("addr:street") or "")
        out.append([name, round(lat, 5), round(lon, 5), area[:40], clean(kind).replace("_", " ")[:24]])
    return out

def merge(*lists):
    seen = {}; res = []
    for lst in lists:
        for p in lst:
            key = (re.sub(r"[^a-z0-9઀-૿]", "", p[0].lower()), round(p[1] / 0.0007), round(p[2] / 0.0007))
            if key in seen: continue
            seen[key] = 1; res.append(p)
    res.sort(key=lambda p: p[0].lower())
    return res

if __name__ == "__main__":
    ov = load_overture(os.environ.get("OVERTURE_FILE", "overture.geojson"))
    osm = load_osm()
    print("overture:", len(ov), "osm:", len(osm))
    res = merge(osm, ov)
    if len(res) < 500:
        print("Too few places; keeping the existing file."); sys.exit(1)
    json.dump(res, open(OUT, "w", encoding="utf-8"), separators=(",", ":"), ensure_ascii=False)
    print("wrote", OUT, len(res), "places,", os.path.getsize(OUT) // 1024, "KB")
