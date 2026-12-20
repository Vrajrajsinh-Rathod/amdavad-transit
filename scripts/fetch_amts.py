"""Fetch AMTS (Ahmedabad city bus) route relations from OpenStreetMap and write data/amts_osm.json plus a coverage report.
Only open OSM data (ODbL). Prints how many routes/stops exist so we know whether OSM coverage is good enough."""
import json, sys, urllib.request, urllib.parse
OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter",
            "https://overpass.private.coffee/api/interpreter"]
BBOX = "22.85,72.35,23.30,72.80"
Q = f"""[out:json][timeout:240];
(relation["route"="bus"]["network"~"AMTS|Ahmedabad",i]({BBOX});
 relation["route"="bus"]["operator"~"AMTS|Ahmedabad Municipal",i]({BBOX});
 relation["route"="bus"]["name"~"AMTS",i]({BBOX}););
out body; >; out skel qt;"""
data = None
for url in OVERPASS:
    try:
        req = urllib.request.Request(url, data=urllib.parse.urlencode({"data": Q}).encode(), headers={"User-Agent": "amdavad-transit/1.0"})
        data = json.load(urllib.request.urlopen(req, timeout=300)); print("overpass ok", url); break
    except Exception as e:
        print("overpass failed", url, e)
if not data: sys.exit("no overpass answer")
nodes = {e["id"]: e for e in data["elements"] if e["type"] == "node"}
routes = []
for e in data["elements"]:
    if e["type"] != "relation": continue
    t = e.get("tags", {})
    stops = []
    for m in e.get("members", []):
        if m["type"] == "node" and m["role"] in ("stop", "stop_entry_only", "stop_exit_only", "platform") and m["ref"] in nodes:
            n = nodes[m["ref"]]; stops.append([n.get("tags", {}).get("name", ""), n["lat"], n["lon"]])
    routes.append({"id": e["id"], "ref": t.get("ref", ""), "name": t.get("name", ""), "from": t.get("from", ""), "to": t.get("to", ""), "stops": stops})
json.dump(routes, open("data/amts_osm.json", "w"), ensure_ascii=False, separators=(",", ":"))
good = [r for r in routes if len(r["stops"]) >= 5]
rep = f"AMTS routes in OSM: {len(routes)}; with 5+ stops: {len(good)}; total stops listed: {sum(len(r['stops']) for r in routes)}"
print(rep)
open("data/amts_report.txt", "w").write(rep + "\n")
