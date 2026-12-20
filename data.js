/* Amdavad Transit - pilot dataset (Metro + BRTS key stops).
   Station ORDER for Metro comes from public Wikipedia line pages (checked Dec 2026).
   Metro coordinates (all four lines): Wikidata (P625), fetched Dec 2026. Yellow/Violet station order inferred from map positions and the Wikipedia station list. BRTS: 10 key stops matched to OpenStreetMap names via Nominatim (Dec 2026); Delhi Darwaja, Camp Hanuman, Geeta Mandir and Kalupur (BRTS) are still hand-placed estimates. BRTS lists key stops only.
   Replace this file with GTFS/OSM-derived data to make it precise. */
window.AMD = (function () {
  const S = (id, name, gu, lat, lon, mode, extra) =>
    Object.assign({ id, name, gu: gu || "", lat, lon, mode }, extra || {});

  const stops = [
    // ---- Metro Blue Line (West -> East)
    S("thaltejgam", "Thaltej Gam", "થલતેજ ગામ", 23.0502062, 72.5070123, "metro"),
    S("thaltej", "Thaltej", "થલતેજ", 23.04982, 72.51604, "metro"),
    S("doordarshan", "Doordarshan Kendra", "દૂરદર્શન કેન્દ્ર", 23.04823, 72.52451, "metro"),
    S("gurukul", "Gurukul Road", "ગુરુકુલ રોડ", 23.04593, 72.53484, "metro", { brts: true }),
    S("gujuni", "Gujarat University", "ગુજરાત યુનિવર્સિટી", 23.04493, 72.54351, "metro"),
    S("commerce", "Commerce Six Road", "કોમર્સ છ રસ્તા", 23.0407, 72.55307, "metro"),
    S("spstadium", "SP Stadium", "એસ પી સ્ટેડિયમ", 23.03989, 72.56164, "metro"),
    S("ohc", "Old High Court", "જૂની હાઇ કોર્ટ", 23.03759, 72.56699, "metro", { interchange: true }),
    S("shahpur", "Shahpur", "શાહપુર", 23.03922, 72.58108, "metro"),
    S("gheekanta", "Gheekanta", "ઘીકાંટા", 23.02879, 72.58677, "metro"),
    S("kalupur", "Kalupur Railway Station", "કાલુપુર", 23.0247, 72.60314, "metro", { rail: true }),
    S("kankaria", "Kankaria East", "કાંકરિયા પૂર્વ", 23.015693731, 72.606534308, "metro"),
    S("apparel", "Apparel Park", "એપેરલ પાર્ક", 23.0106297, 72.6181865, "metro"),
    S("amraiwadi", "Amraiwadi", "અમરાઈવાડી", 23.0078125, 72.6283692, "metro"),
    S("rabari", "Rabari Colony", "રબારી કોલોની", 23.005413, 72.6355917, "metro", { brts: true }),
    S("vastral", "Vastral", "વસ્ત્રાલ", 23.0034916, 72.6476943, "metro"),
    S("nirant", "Nirant Cross Road", "નિરાંત ક્રોસ રોડ", 22.9998991, 72.6585088, "metro"),
    S("vastralgam", "Vastral Gam", "વસ્ત્રાલ ગામ", 22.9971313, 72.6674512, "metro"),
    // ---- Metro Red Line (South -> North)
    S("apmc", "APMC", "એપીએમસી", 22.99781, 72.53712, "metro"),
    S("jivraj", "Jivraj Park", "જીવરાજ પાર્ક", 23.00554, 72.53349, "metro"),
    S("rajiv", "Rajiv Nagar", "રાજીવ નગર", 23.00981, 72.53674, "metro"),
    S("shreyas", "Shreyas", "શ્રેયસ", 23.01368, 72.54922, "metro"),
    S("paldi", "Paldi", "પાલડી", 23.01855, 72.56234, "metro"),
    S("gandhigram", "Gandhigram", "ગાંધીગ્રામ", 23.02661, 72.56885, "metro"),
    S("usmanpura", "Usmanpura", "ઉસ્માનપુરા", 23.04594, 72.56498, "metro"),
    S("vijaynagar", "Vijay Nagar", "વિજય નગર", 23.05646, 72.56237, "metro"),
    S("vadaj", "Vadaj", "વાડજ", 23.0677, 72.5659, "metro", { brts: true }),
    S("ranip", "Ranip", "રાણીપ", 23.06773, 72.57415, "metro", { brts: true }),
    S("sabrly", "Sabarmati Railway Station", "સાબરમતી રેલવે સ્ટેશન", 23.06974, 72.58762, "metro", { rail: true }),
    S("aec", "AEC", "એ.ઈ.સી.", 23.07509, 72.59331, "metro", { brts: true }),
    S("sabarmati", "Sabarmati", "સાબરમતી", 23.08571, 72.59226, "metro", { brts: true }),
    S("motera", "Motera Stadium", "મોટેરા સ્ટેડિયમ", 23.09677, 72.59671, "metro", { interchange: true }),
    // ---- Metro Yellow Line (Motera -> Mahatma Mandir, Gandhinagar) - Wikidata coordinates
    S("koteshwar", "Koteshwar Road", "કોટેશ્વર રોડ", 23.1031166, 72.6021342, "metro"),
    S("vishwakarma", "Vishwakarma College", "વિશ્વકર્મા કોલેજ", 23.1141987, 72.6083864, "metro"),
    S("tapovan", "Tapovan Circle", "તપોવન સર્કલ", 23.1201288, 72.6157974, "metro"),
    S("narmadacanal", "Narmada Canal", "નર્મદા કેનાલ", 23.125158, 72.622097, "metro"),
    S("kobacircle", "Koba Circle", "કોબા સર્કલ", 23.1322607, 72.6310404, "metro"),
    S("junakoba", "Juna Koba", "જૂના કોબા", 23.141985, 72.6386, "metro"),
    S("kobagam", "Koba Gam", "કોબા ગામ", 23.147618, 72.643884, "metro"),
    S("gnlu", "GNLU", "જી.એન.એલ.યુ.", 23.154515, 72.647438, "metro", { interchange: true }),
    S("raysan", "Raysan", "રાયસણ", 23.166411, 72.648404, "metro"),
    S("randesan", "Randesan", "રાંદેસણ", 23.179092, 72.647272, "metro"),
    S("dholakuva", "Dholakuva Circle", "ઢોલાકુવા સર્કલ", 23.185921, 72.643337, "metro"),
    S("infocity", "Infocity", "ઈન્ફોસિટી", 23.192094, 72.6397093, "metro"),
    S("sector1", "Sector-1", "સેક્ટર-૧", 23.205314, 72.643399, "metro"),
    S("sector10a", "Sector-10A", "સેક્ટર-૧૦એ", 23.21112983, 72.65095898, "metro"),
    S("sachivalaya", "Sachivalaya", "સચિવાલય", 23.214988361, 72.658731169, "metro"),
    S("akshardham", "Akshardham", "અક્ષરધામ", 23.223656, 72.664164, "metro"),
    S("junasachivalaya", "Juna Sachivalaya", "જૂનું સચિવાલય", 23.228922, 72.659465, "metro"),
    S("sector16", "Sector-16", "સેક્ટર-૧૬", 23.233904, 72.650163, "metro"),
    S("sector24", "Sector-24", "સેક્ટર-૨૪", 23.238557, 72.641473, "metro"),
    S("mahatmamandir", "Mahatma Mandir", "મહાત્મા મંદિર", 23.233902, 72.633855, "metro"),
    // ---- Metro Violet Line (GNLU -> GIFT City)
    S("pdeu", "PDEU", "પી.ડી.ઈ.યુ.", 23.154862, 72.661268, "metro"),
    S("giftcity", "GIFT City", "ગિફ્ટ સિટી", 23.153402, 72.685547, "metro"),
    // ---- BRTS key stops (approximate; stop-level data pending)
    S("b_rto", "RTO", "આર.ટી.ઓ.", 23.06852, 72.58173, "brts"),
    S("b_delhi", "Delhi Darwaja", "દિલ્હી દરવાજા", 23.0410, 72.5885, "brts"),
    S("b_camp", "Camp Hanuman", "કેમ્પ હનુમાન", 23.0560, 72.6030, "brts"),
    S("b_airport", "Airport", "એરપોર્ટ", 23.07592, 72.63056, "brts"),
    S("b_kalupur", "Kalupur (BRTS)", "કાલુપુર (BRTS)", 23.0255, 72.5990, "brts"),
    S("b_geeta", "Geeta Mandir", "ગીતા મંદિર", 23.0140, 72.5985, "brts"),
    S("b_maninagar", "Maninagar", "મણિનગર", 22.99723, 72.60643, "brts"),
    S("b_anjali", "Anjali", "અંજલી", 23.00372, 72.55387, "brts"),
    S("b_iskcon", "Iskcon", "ઇસ્કોન", 23.02715, 72.50852, "brts"),
    S("b_naroda", "Naroda Gam", "નરોડા ગામ", 23.0771, 72.65578, "brts"),
    S("b_narol", "Narol", "નારોલ", 22.97286, 72.58829, "brts"),
    S("b_odhav", "Odhav Ring Road", "ઓઢવ રિંગ રોડ", 23.02593, 72.67249, "brts"),
    S("b_ghuma", "Ghuma Gam", "ઘુમા ગામ", 23.03093, 72.44832, "brts"),
    S("b_bhadaj", "Bhadaj Circle", "ભાડજ સર્કલ", 23.08309, 72.49518, "brts")
  ];

  const routes = [
    { id: "blue", mode: "metro", name: "Metro Blue Line", gu: "મેટ્રો બ્લુ લાઇન", color: "#1f6fd1", waitMin: 6,
      stops: ["thaltejgam","thaltej","doordarshan","gurukul","gujuni","commerce","spstadium","ohc","shahpur","gheekanta","kalupur","kankaria","apparel","amraiwadi","rabari","vastral","nirant","vastralgam"] },
    { id: "red", mode: "metro", name: "Metro Red Line", gu: "મેટ્રો રેડ લાઇન", color: "#d6403a", waitMin: 6,
      stops: ["apmc","jivraj","rajiv","shreyas","paldi","gandhigram","ohc","usmanpura","vijaynagar","vadaj","ranip","sabrly","aec","sabarmati","motera"] },
    { id: "yellow", mode: "metro", name: "Metro Yellow Line", gu: "મેટ્રો યલો લાઇન", color: "#e3a600", waitMin: 8,
      stops: ["motera","koteshwar","vishwakarma","tapovan","narmadacanal","kobacircle","junakoba","kobagam","gnlu","raysan","randesan","dholakuva","infocity","sector1","sector10a","sachivalaya","akshardham","junasachivalaya","sector16","sector24","mahatmamandir"] },
    { id: "violet", mode: "metro", name: "Metro Violet Line", gu: "મેટ્રો વાયોલેટ લાઇન", color: "#7b4fc9", waitMin: 10,
      stops: ["gnlu","pdeu","giftcity"] },
    // BRTS: only endpoints and "via" points published on Wikipedia (route table, Mar 2023)
    { id: "brts1", mode: "brts", name: "BRTS 1", color: "#e08a00", waitMin: 5, stops: ["b_ghuma","b_anjali","b_maninagar"] },
    { id: "brts2", mode: "brts", name: "BRTS 2", color: "#e08a00", waitMin: 5, stops: ["b_bhadaj","b_delhi","b_odhav"] },
    { id: "brts3", mode: "brts", name: "BRTS 3", color: "#e08a00", waitMin: 5, stops: ["b_rto","b_anjali","b_maninagar"] },
    { id: "brts6", mode: "brts", name: "BRTS 6", color: "#e08a00", waitMin: 5, stops: ["b_narol","b_naroda"] },
    { id: "brts14", mode: "brts", name: "BRTS 14", color: "#e08a00", waitMin: 5, stops: ["b_anjali","b_kalupur","b_naroda"] },
    { id: "brts15", mode: "brts", name: "BRTS 15", color: "#e08a00", waitMin: 5, stops: ["b_iskcon","b_rto","b_camp","b_airport"] },
    { id: "brts18", mode: "brts", name: "BRTS 18", color: "#e08a00", waitMin: 5, stops: ["b_maninagar","b_geeta","b_kalupur","b_delhi","b_camp","b_airport"] }
  ];

  const L = (name, gu, lat, lon) => ({ name, gu, lat, lon });
  const landmarks = [
    L("Kankaria Lake", "કાંકરિયા તળાવ", 23.0070, 72.6010),
    L("Sabarmati Ashram", "સાબરમતી આશ્રમ", 23.0608, 72.5806),
    L("Law Garden", "લૉ ગાર્ડન", 23.0262, 72.5570),
    L("Science City", "સાયન્સ સિટી", 23.0745, 72.4880),
    L("Sidi Saiyyed Mosque", "સીદી સૈયદ મસ્જિદ", 23.0240, 72.5810),
    L("Teen Darwaza", "ત્રણ દરવાજા", 23.0245, 72.5835),
    L("Manek Chowk", "માણેક ચોક", 23.0245, 72.5870),
    L("IIM Ahmedabad", "આઈઆઈએમ અમદાવાદ", 23.0300, 72.5320),
    L("CEPT University", "સેપ્ટ યુનિવર્સિટી", 23.0365, 72.5445),
    L("Ahmedabad Airport", "અમદાવાદ એરપોર્ટ", 23.0770, 72.6350),
    L("Sabarmati Riverfront (Ellisbridge)", "સાબરમતી રિવરફ્રન્ટ", 23.0235, 72.5715),
    L("Maninagar Railway Station", "મણિનગર રેલવે સ્ટેશન", 22.9987, 72.6114),
    L("Vastrapur Lake", "વસ્ત્રાપુર તળાવ", 23.0390, 72.5270),
    L("Narendra Modi Stadium", "નરેન્દ્ર મોદી સ્ટેડિયમ", 23.0919, 72.5975),
    L("Iskcon Temple", "ઇસ્કોન મંદિર", 23.0300, 72.5070)
  ];


  // ---- map dressing (orientation only; positions approximate)
  const ICONS = {
    "Kankaria Lake": "🌳", "Sabarmati Ashram": "🕊️", "Law Garden": "🌷", "Science City": "🔬",
    "Sidi Saiyyed Mosque": "🕌", "Teen Darwaza": "🏯", "Manek Chowk": "🛍️", "IIM Ahmedabad": "🎓",
    "CEPT University": "🎓", "Ahmedabad Airport": "✈️", "Sabarmati Riverfront (Ellisbridge)": "🌉",
    "Maninagar Railway Station": "🚉", "Vastrapur Lake": "🌳", "Narendra Modi Stadium": "🏏", "Iskcon Temple": "🛕"
  };
  landmarks.forEach((l) => (l.icon = ICONS[l.name] || "📍"));

  const A = (name, gu, lat, lon) => ({ name, gu, lat, lon });
  const areas = [
    A("Navrangpura", "નવરંગપુરા", 23.0365, 72.5575), A("Satellite", "સેટેલાઇટ", 23.0270, 72.5170),
    A("Vastrapur", "વસ્ત્રાપુર", 23.0380, 72.5200), A("Bodakdev", "બોડકદેવ", 23.0440, 72.5050),
    A("Ellisbridge", "એલિસબ્રિજ", 23.0215, 72.5640), A("Vejalpur", "વેજલપુર", 23.0000, 72.5240),
    A("Vasna", "વાસણા", 22.9880, 72.5480), A("Maninagar", "મણિનગર", 22.9930, 72.6150),
    A("Old City", "જૂનું અમદાવાદ", 23.0255, 72.5890), A("Shahibaug", "શાહીબાગ", 23.0590, 72.5990),
    A("Naroda", "નરોડા", 23.0690, 72.6620), A("Odhav", "ઓઢવ", 23.0235, 72.6700),
    A("Chandkheda", "ચાંદખેડા", 23.1090, 72.5800), A("Gota", "ગોતા", 23.1000, 72.5400),
    A("Naranpura", "નારણપુરા", 23.0560, 72.5540), A("Ghatlodia", "ઘાટલોડિયા", 23.0780, 72.5420),
    A("Sola", "સોલા", 23.0720, 72.5180), A("Bopal", "બોપલ", 23.0280, 72.4600),
    A("Isanpur", "ઇસનપુર", 22.9770, 72.5940), A("Gandhinagar", "ગાંધીનગર", 23.2200, 72.6500)
  ];
  const lakes = [
    { name: "Kankaria Lake", gu: "કાંકરિયા તળાવ", lat: 23.0070, lon: 72.6010, rx: 0.55, ry: 0.5 },
    { name: "Vastrapur Lake", gu: "વસ્ત્રાપુર તળાવ", lat: 23.0390, lon: 72.5270, rx: 0.25, ry: 0.2 }
  ];

  // Sabarmati river, schematic only (drawn for orientation)
  const river = [
    [23.1100,72.5930],[23.0950,72.5860],[23.0850,72.5800],[23.0750,72.5775],[23.0650,72.5775],
    [23.0550,72.5760],[23.0450,72.5750],[23.0350,72.5740],[23.0280,72.5725],[23.0200,72.5710],
    [23.0100,72.5730],[23.0000,72.5700],[22.9850,72.5690],[22.9700,72.5740]
  ];

  return { stops, routes, landmarks, areas, lakes, river, center: [23.035, 72.565] };
})();
