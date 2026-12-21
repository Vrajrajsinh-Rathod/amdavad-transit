/* Merges the AMTS city-bus timetable (data/amts.js -> window.AMTS_DATA) into the app dataset.
   Source: community GTFS https://github.com/croyla/amd-gtfs (MIT), built from the AMTS website. Not live. */
(function (root) {
  function merge(D, A) {
    D.amtsTrips = {}; if (!A) return D;
    const ids = A.stops.map((s, i) => { const id = "a" + i; D.stops.push({ id, name: s[0], gu: "", lat: s[1], lon: s[2], mode: "amts" }); return id; });
    A.routes.forEach((r) => {
      const id = "a_" + r.n + "_" + r.d;
      D.routes.push({ id, name: "AMTS " + r.n, gu: "AMTS " + r.n, mode: "amts", color: "#B03A2E", oneWay: true,
        stops: r.s.map((i) => ids[i]), off: r.o, waitMin: Math.min(30, Math.max(2, r.h / 2)), toward: r.to });
      D.amtsTrips[id] = { p: r.p, t: r.t };
    });
    D.amtsSrc = A.src;
    return D;
  }
  const api = { merge };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AMDAMTS = api;
})(typeof window !== "undefined" ? window : globalThis);
