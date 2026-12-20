Amdavad Transit - real map edition
==================================
Files: index.html, app.js, data.js, router.js  (no build step)

Host it (free, 2 minutes):
 A) GitHub Pages: new repo -> upload these 4 files -> Settings > Pages -> Deploy from branch (main, / root).
 B) Netlify Drop (app.netlify.com/drop): drag this folder in.
Location needs https, which both give you.

What it does: OpenStreetMap map, "My location" button (pin icon), drag the blue/red pins,
tap anywhere on the map -> From here / To here, type any place or shop name (live search
via OpenStreetMap Nominatim, limited to Ahmedabad), Compare in Google Maps link.
Shop names only work if the shop exists on OpenStreetMap; add missing ones at openstreetmap.org.
