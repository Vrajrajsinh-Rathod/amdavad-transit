"""Fetch AMTS (Ahmedabad city bus) route relations from OpenStreetMap and write data/amts_osm.json plus a coverage report.
Only open OSM data (ODbL). Never fails the job: the report says what happened."""
import json, os, socket, time, urllib.request, urllib.parse
_gai = socket.getaddrinfo
socket.getaddrinfo = lambda h, p, f=0, *a, **k: _gai(h, p, socket.AF_INET, *a[0:], **k) if f == 0 else _gai(h, p, f, *a, **k)   # IPv4 only: the runner has no IPv6 route
os.makedirs("data", exist_ok=True)
OVERPASS = ["https://overpass-api.de/api/interpreter", "https://lz4.overpass-api.de/api/interpreter", "https://z.overpass-api.de/api/interpreter",
            "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter", "https://overpass.openstreetmap.fr/api/interpreter"]
BBOX = "22.85,72.35,23.30,72.80"
# light query first (route relations only, with their stop members' coordinates), broad filter: any bus route in the box
Q = f"""[out:json][timeout:120];
relation["route"="bus"]({BBOX});
out body;
node(r)(if:t["highway"]=="bus_stop" || t["public_transport"]);
out skel qt;"""
log, data = [], None
for attempt in range(3):
    for url in OVERPASS:
        try:
            req = urllib.request.Request(url, data=urllib.parse.urlencode({"data": Q}).encode(), headers={"User-Agent": "amdavad-transit/1.0 (github.com/Vrajrajsinh-Rathod/amdavad-transit)"})
            raw = urllib.request.urlopen(req, timeout=150).read().decode("utf-8", "replace")
            try:
                data = json.loads(raw); log.append("ok " + url); break
            except Exception:
                log.append(f"failed {url}: not JSON, server said: " + " ".join(raw.split())[:300]); time.sleep(8)
        except Exception as e:
            log.append(f"failed {url}: {e}"); time.sleep(5)
    if data: break
if not data:
    rep = "Could not get an answer from any Overpass server.\n" + "\n".join(log)
    open("data/amts_report.txt", "w").write(rep + "\n"); print(rep); raise SystemExit(0)
nodes = {e["id"]: e for e in data["elements"] if e["type"] == "node"}
allrel = [e for e in data["elements"] if e["type"] == "relation"]
def is_amts(t):
    s = " ".join(str(t.get(k, "")) for k in ("network", "operator", "name", "network:short", "operator:short")).lower()
    return "amts" in s or "ahmedabad municipal" in s or "amdavad municipal" in s
routes = []
for e in allrel:
    t = e.get("tags", {})
    stops = [[nodes[m["ref"]].get("tags", {}).get("name", ""), nodes[m["ref"]]["lat"], nodes[m["ref"]]["lon"]]
             for m in e.get("members", []) if m["type"] == "node" and m["ref"] in nodes]
    routes.append({"id": e["id"], "amts": is_amts(t), "ref": t.get("ref", ""), "name": t.get("name", ""), "network": t.get("network", ""), "operator": t.get("operator", ""), "stops": stops})
json.dump(routes, open("data/amts_osm.json", "w"), ensure_ascii=False, separators=(",", ":"))
a = [r for r in routes if r["amts"]]
rep = (f"Bus route relations in Ahmedabad area: {len(routes)}\nTagged AMTS: {len(a)} (with 5+ stops: {len([r for r in a if len(r['stops']) >= 5])})\n"
       f"Other bus routes (e.g. BRTS): {len(routes) - len(a)}\nStops listed on AMTS routes: {sum(len(r['stops']) for r in a)}\n" + "\n".join(log))
open("data/amts_report.txt", "w").write(rep + "\n"); print(rep)
