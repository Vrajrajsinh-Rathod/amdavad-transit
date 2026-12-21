(function () {
  const D = window.AMD, R = window.AMDRouter, S = window.AMDSched; if (window.AMDAMTS && window.AMTS_DATA) window.AMDAMTS.merge(D, window.AMTS_DATA); S.init(D, R);
  const $ = (id) => document.getElementById(id);
  const stopById = {}; D.stops.forEach((s) => (stopById[s.id] = s));
  const routeById = {}; D.routes.forEach((r) => (routeById[r.id] = r));
  const METRO = D.routes.filter((r) => r.mode === "metro");

  /* ---------- text ---------- */
  const T = {
    en: { title: "Amdavad Transit", sub: "Namaste! Metro + BRTS + AMTS", from: "From", to: "To", swap: "Swap",
      whereTo: "Where to?", welcomeS: "Pick a start and a destination to compare Metro and BRTS journeys.",
      tryTrip: "Try a journey", popular: "Popular places", linesH: "Metro lines", stationsN: "stations",
      pickTo: "Now choose a destination.", pickFrom: "Now choose a starting point.", noroute: "No route found between these points.",
      walk: "Walk", min: "min", stops: "stops", stop: "stop", wait: "wait", ride: "ride", toStop: "to", change: "change", changes: "changes", direct: "No changes",
      fastest: "Fastest", fewer: "Fewer changes", lesswalk: "Less walking", metro: "Metro only", walkonly: "Walk only",
      setFrom: "From here", setTo: "To here", pin: "Dropped pin", board: "Board at", getOff: "Get off at", arrive: "Arrive at", startAt: "Start at", showStops: "Show stops",
      kMetro: "Metro", kBrts: "BRTS", kPlace: "Place", blue: "Blue", red: "Red", yellow: "Yellow", violet: "Violet", brtsChip: "BRTS",
      badge: "Illustrated map · not to scale",
      noTrainSoon: "No train soon", nextTrainFrom: "Next train from", inMin: "in", install: "Install app", installIos: "To install: tap Share, then Add to Home Screen.", installed: "Installed",
      kSaved: "Saved", savePh: "Name this place, e.g. Gopi shop", saveBtn: "⭐ Save", delBtn: "🗑 Remove", savedOk: "Saved. You can now search it by name.", savedHint: "Saved places",
      leave: "Leave", now: "Now", leaveAt: "Leave at", arriveAt: "Arrive", trainAt: "Train", nextTrains: "Next trains", towards: "towards", noMore: "no more today",
      sFastest: "Fastest", sCheapest: "Cheapest", sFewest: "Fewest changes", sLeast: "Least walking", free: "Free", approx: "approx.",
      parkNote: "Park at the station (parking not included)", whyNote: "", driveNote: "Auto, cab and bike costs are estimates and include the first or last stretch to or from the station. Real fares and surge can differ.",
      suggested: "Suggested", tsLeaveNow: "Leave: Now", tsArriveBy: "Arrive by", tsArrive: "Arrive", tsLeaveNowBtn: "Leave now", tsSet: "Set time", tsTomMorning: "Tomorrow 7:00", tsTom9: "Tomorrow 9:00", noTransitHelp: "Metro and BRTS don\u2019t help much for this trip. Use the options above (walk, cycle, auto or cab).", tTransit: "Transit", tWalk: "Walk", tCycle: "Cycle", tAuto: "Auto", tCab: "Cab", tBike: "Bike", tCar: "Car",
      earlyA: "Arrives", earlyB: "before your time. Nothing later runs in time.", noSvc: "No service for this trip right now", lastFrom: "Last train from", firstTom: "First train tomorrow", metroDown: "No transit service is running at this time.",
      ownBike: "Your own two-wheeler: fuel only", ownCar: "Your own car: fuel only, parking not included", autoN: "Metered auto at the government rate. Real autos and app rides often charge more.",
      cabN: "Rough cab estimate. Real app prices vary with demand.", walkN: "Follows the road network.", cycleN: "Follows cycling-friendly roads.", loadingRoad: "Getting the road route…",
      roadFail: "Road routing is unavailable, so this is a straight-line estimate.", fareNote: "Metro fare by number of stations (token). BRTS fare is a rough estimate.", sched: "Timetable: GMRC (effective 18 May 2026). Blue and Red are generated from published frequencies. BRTS has no timetable here.",
 gmaps: "Compare in Google Maps ↗", myLoc: "My location", addr: "Address", locating: "Finding your location…", locDenied: "Couldn't get your location. Allow location for this site, or tap the map instead.", regionTitle: "Not available in your region", regionBody: "Amdavad Transit works only in Ahmedabad and Gandhinagar, Gujarat. The place you chose is outside this area.", regionOk: "Show Ahmedabad", farAway: "You seem to be outside Ahmedabad, so routes may be walk-only.", searching: "Searching places…", about: "Pilot data and assumptions", est: "Times are estimates, not live.", already: "These points are almost the same place.", km: "km", m: "m" },
    gu: { title: "અમદાવાદ ટ્રાન્ઝિટ", sub: "નમસ્તે! મેટ્રો + BRTS", from: "ક્યાંથી", to: "ક્યાં સુધી", swap: "અદલાબદલી",
      whereTo: "ક્યાં જવું છે?", welcomeS: "શરૂઆત અને ગંતવ્ય પસંદ કરો અને મેટ્રો/BRTS મુસાફરી સરખાવો.",
      tryTrip: "આ મુસાફરી અજમાવો", popular: "જાણીતા સ્થળો", linesH: "મેટ્રો લાઇન", stationsN: "સ્ટેશન",
      pickTo: "હવે ગંતવ્ય પસંદ કરો.", pickFrom: "હવે શરૂઆતનું સ્થળ પસંદ કરો.", noroute: "આ સ્થળો વચ્ચે રસ્તો મળ્યો નથી.",
      walk: "ચાલો", min: "મિનિટ", stops: "સ્ટોપ", stop: "સ્ટોપ", wait: "રાહ", ride: "મુસાફરી", toStop: "સુધી", change: "બદલાવ", changes: "બદલાવ", direct: "બદલાવ નથી",
      fastest: "સૌથી ઝડપી", fewer: "ઓછા બદલાવ", lesswalk: "ઓછું ચાલવું", metro: "માત્ર મેટ્રો", walkonly: "માત્ર ચાલવું",
      setFrom: "અહીંથી", setTo: "અહીં સુધી", pin: "પસંદ કરેલ સ્થળ", board: "ચડો:", getOff: "ઉતરો:", arrive: "પહોંચો:", startAt: "શરૂ:", showStops: "સ્ટોપ બતાવો",
      kMetro: "મેટ્રો", kBrts: "BRTS", kPlace: "સ્થળ", blue: "બ્લુ", red: "રેડ", yellow: "યલો", violet: "વાયોલેટ", brtsChip: "BRTS",
      badge: "આકૃતિ નકશો · માપ મુજબ નથી", gmaps: "Google Maps માં સરખાવો ↗", myLoc: "મારું સ્થાન", addr: "સરનામું", locating: "તમારું સ્થાન શોધી રહ્યા છીએ…", locDenied: "સ્થાન મળ્યું નથી. આ સાઇટ માટે લોકેશન મંજૂર કરો અથવા નકશા પર ટૅપ કરો.", regionTitle: "તમારા વિસ્તારમાં ઉપલબ્ધ નથી", regionBody: "અમદાવાદ ટ્રાન્ઝિટ માત્ર અમદાવાદ અને ગાંધીનગર, ગુજરાતમાં કામ કરે છે. તમે પસંદ કરેલું સ્થળ આ વિસ્તારની બહાર છે.", regionOk: "અમદાવાદ બતાવો", farAway: "તમે અમદાવાદની બહાર લાગો છો, તેથી માત્ર ચાલવાનો રસ્તો મળી શકે.", searching: "સ્થળ શોધી રહ્યા છીએ…", about: "પાયલોટ ડેટા અને ધારણાઓ", est: "સમય અંદાજિત છે, લાઇવ નથી.", already: "આ બંને સ્થળ લગભગ એક જ છે.", km: "કિમી", m: "મી" },
    hi: { title: "अमदावाद ट्रांज़िट", sub: "नमस्ते! मेट्रो + BRTS", from: "कहाँ से", to: "कहाँ तक", swap: "अदला-बदली",
      whereTo: "कहाँ जाना है?", welcomeS: "शुरुआत और गंतव्य चुनें और मेट्रो/BRTS यात्राएँ देखें।",
      tryTrip: "यह यात्रा आज़माएँ", popular: "लोकप्रिय जगहें", linesH: "मेट्रो लाइनें", stationsN: "स्टेशन",
      pickTo: "अब गंतव्य चुनें।", pickFrom: "अब शुरुआत की जगह चुनें।", noroute: "इन जगहों के बीच रास्ता नहीं मिला।",
      walk: "पैदल", min: "मिनट", stops: "स्टॉप", stop: "स्टॉप", wait: "इंतज़ार", ride: "सफ़र", toStop: "तक", change: "बदलाव", changes: "बदलाव", direct: "कोई बदलाव नहीं",
      fastest: "सबसे तेज़", fewer: "कम बदलाव", lesswalk: "कम पैदल", metro: "सिर्फ़ मेट्रो", walkonly: "सिर्फ़ पैदल",
      setFrom: "यहाँ से", setTo: "यहाँ तक", pin: "चुनी हुई जगह", board: "चढ़ें:", getOff: "उतरें:", arrive: "पहुँचें:", startAt: "शुरू:", showStops: "स्टॉप दिखाएँ",
      kMetro: "मेट्रो", kBrts: "BRTS", kPlace: "जगह", blue: "ब्लू", red: "रेड", yellow: "येलो", violet: "वायलेट", brtsChip: "BRTS",
      badge: "चित्रित नक़्शा · पैमाने पर नहीं", gmaps: "Google Maps में तुलना करें ↗", myLoc: "मेरी लोकेशन", addr: "पता", locating: "आपकी लोकेशन खोज रहे हैं…", locDenied: "लोकेशन नहीं मिली। इस साइट के लिए लोकेशन की अनुमति दें या नक़्शे पर टैप करें।", regionTitle: "आपके क्षेत्र में उपलब्ध नहीं", regionBody: "अमदावाद ट्रांज़िट सिर्फ़ अमदावाद और गांधीनगर, गुजरात में काम करता है। आपने जो जगह चुनी है वह इस क्षेत्र के बाहर है।", regionOk: "अमदावाद दिखाएँ", farAway: "आप अमदावाद के बाहर लग रहे हैं, इसलिए सिर्फ़ पैदल रास्ता मिल सकता है।", searching: "जगह खोज रहे हैं…", about: "पायलट डेटा और मान्यताएँ", est: "समय अनुमानित है, लाइव नहीं।", already: "ये दोनों जगहें लगभग एक ही हैं।", km: "किमी", m: "मी" }
  };
  const LINE_NAMES = { blue: "Metro Blue Line", red: "Metro Red Line", yellow: "Metro Yellow Line", violet: "Metro Violet Line" };
  const ABOUT = [
    "This is a pilot. All four Metro lines are included (Blue, Red, Yellow to Gandhinagar, Violet to GIFT City). Station order follows public line pages and coordinates come from Wikidata (Dec 2026); Yellow and Violet order is inferred from positions.",
    "BRTS shows only a few key stops on routes 1, 2, 3, 6, 14, 15 and 18. Ten were matched to OpenStreetMap place names; Delhi Darwaja, Camp Hanuman, Geeta Mandir and Kalupur (BRTS) are still estimates. AMTS buses are not included.",
    "Map: OpenStreetMap contributors. Metro station positions come from Wikidata. Walking, cycling and driving routes follow real roads (OpenStreetMap routing).",
    "Metro times: Yellow and Violet use the exact trip times in GMRC's timetable (effective 18 May 2026), with stations between timing points interpolated. Blue and Red are generated from GMRC's published first and last trains and frequencies, so single trains may differ slightly. BRTS has no timetable here, only an average wait. No live arrivals or delays.",
    "Costs: Metro token fare is by number of stations from a public fare table, so check GMRC. BRTS, auto, cab, bike and car costs are rough estimates. Check official sources (GMRC, Janmarg, AMTS) before travelling."
  ];

  /* ---------- state ---------- */
  const loadSaved = () => { try { return JSON.parse(localStorage.getItem("amd-saved") || "[]").filter((x) => x && x.name && isFinite(x.lat) && isFinite(x.lon)); } catch (e) { return []; } };
  const persistSaved = () => { try { localStorage.setItem("amd-saved", JSON.stringify(state.saved)); } catch (e) {} };
  const state = { saved: loadSaved(), when: null, whenDay: 0, arriveBy: null, tab: "transit", sort: "fastest", roadSel: null, me: null, lang: "en", from: null, to: null, sel: 0, results: [], view: null, focus: null, anim: false, open: {} };

  const NEWT = {
    en: { today: "Today", tomorrow: "Tomorrow", verL: "App version", next: "Next", bus: "Bus", busAt: "Bus", amtsNote: "AMTS bus times are from the published AMTS timetable (via a community feed built from amts.co.in), assumed the same every day. Real buses can run late. AMTS fares are rough estimates.", sSettings: "Settings", sTheme: "Theme", sAuto: "Auto", sLight: "Light", sDark: "Dark", sText: "Text size", sNormal: "Normal", sLarge: "Large", sXL: "Extra large", sHC: "High contrast", sOff: "Off", sOn: "On", sLang: "Language", sDone: "Done",
      pHome: "Home", pWork: "Work", pSetHome: "Set Home", pSetWork: "Set Work", pEdit: "Change", myPlaces: "My places", recentH: "Recent trips", pickFor: "Search or tap the map to choose", cancel: "Cancel", pSaved: "saved", saveTime: "Saved time", wkdays: "weekdays",
      nextH: "Next trains near you", nrStation: "Nearest station", walkTo: "walk", leaveIn: "leave in", leaveNow: "leave now", noTrainNow: "no more trains today", setHint: "Set Home or Work to see the next trains from the station nearest to it.", near: "Near", nearMe: "Near you", toward: "toward", dayEnd: "No more trains today",
      shareB: "Share", remindB: "Remind me", uberB: "Open in Uber ↗", uberLast: "Cab for the last stretch ↗", copied: "Copied to clipboard", remindDone: "Reminder file ready: open it to add it to your calendar", fMetro: "Metro",
      stLines: "Lines", stNearby: "Nearby", stBoard: "Board toward" },
    gu: { today: "આજે", tomorrow: "કાલે", verL: "એપ વર્ઝન", noTrainSoon: "હમણાં ટ્રેન નથી", nextTrainFrom: "આગલી ટ્રેન, સ્ટેશન:", inMin: "માં", install: "એપ ઇન્સ્ટોલ કરો", installIos: "ઇન્સ્ટોલ કરવા: શેર દબાવો, પછી હોમ સ્ક્રીનમાં ઉમેરો.", installed: "ઇન્સ્ટોલ થયેલ", kSaved: "સાચવેલ", savePh: "આ જગ્યાને નામ આપો, જેમ કે ગોપી શોપ", saveBtn: "⭐ સાચવો", delBtn: "🗑 કાઢી નાખો", savedOk: "સાચવ્યું. હવે નામથી શોધી શકો છો.", savedHint: "સાચવેલી જગ્યાઓ", leave: "નીકળો", now: "હમણાં", leaveAt: "નીકળવાનો સમય", arriveAt: "પહોંચો", trainAt: "ટ્રેન", nextTrains: "આગળની ટ્રેન", towards: "તરફ", noMore: "આજે વધુ નથી", sFastest: "સૌથી ઝડપી", sCheapest: "સૌથી સસ્તું", sFewest: "ઓછા બદલાવ", sLeast: "ઓછું ચાલવું", free: "મફત", approx: "આશરે", parkNote: "સ્ટેશન પર પાર્ક કરો (પાર્કિંગ ખર્ચ શામેલ નથી)", whyNote: "", driveNote: "ઓટો, કેબ અને બાઇકનો ખર્ચ અંદાજિત છે અને સ્ટેશન સુધી કે સ્ટેશનથી પહેલા/છેલ્લા અંતરનો સમાવેશ કરે છે. વાસ્તવિક ભાડું અને સર્જ અલગ હોઈ શકે છે.", suggested: "સૂચવેલ", tsLeaveNow: "નીકળો: હમણાં", tsArriveBy: "સુધીમાં પહોંચો", tsArrive: "પહોંચો", tsLeaveNowBtn: "હમણાં નીકળો", tsSet: "સમય નક્કી કરો", tsTomMorning: "કાલે સવારે 7:00", tsTom9: "કાલે 9:00", noTransitHelp: "આ મુસાફરી માટે મેટ્રો અને BRTS બહુ ઉપયોગી નથી. ઉપરના વિકલ્પો (ચાલવું, સાયકલ, ઓટો કે કેબ) વાપરો.", tTransit: "જાહેર પરિવહન", tWalk: "ચાલવું", tCycle: "સાયકલ", tAuto: "ઓટો", tCab: "કેબ", tBike: "બાઇક", tCar: "કાર", earlyA: "પહોંચશો", earlyB: "તમારા સમય પહેલાં. પછી કંઈ સમયસર નથી ચાલતું.", noSvc: "અત્યારે આ મુસાફરી માટે સેવા નથી", lastFrom: "છેલ્લી ટ્રેન, સ્ટેશન:", firstTom: "કાલે પહેલી ટ્રેન", metroDown: "આ સમયે કોઈ પરિવહન સેવા ચાલુ નથી.", ownBike: "તમારું પોતાનું ટુ-વ્હીલર: ફક્ત બળતણ", ownCar: "તમારી પોતાની કાર: ફક્ત બળતણ, પાર્કિંગ શામેલ નથી", autoN: "સરકારી દરે મીટરવાળી ઓટો. વાસ્તવિક ઓટો અને એપ રાઇડ ઘણી વાર વધુ લે છે.", cabN: "કેબનો અંદાજ. એપના ભાવ માંગ મુજબ બદલાય છે.", walkN: "રસ્તાના નેટવર્ક મુજબ.", cycleN: "સાયકલ માટે અનુકૂળ રસ્તા મુજબ.", loadingRoad: "રસ્તાનો માર્ગ મેળવી રહ્યા છીએ…", roadFail: "રસ્તાનો માર્ગ ઉપલબ્ધ નથી, તેથી આ સીધી રેખાનો અંદાજ છે.", fareNote: "મેટ્રોનું ભાડું સ્ટેશનોની સંખ્યા મુજબ (ટોકન). BRTS ભાડું અંદાજિત છે.", sched: "ટાઇમટેબલ: GMRC (18 મે 2026 થી અમલમાં). બ્લૂ અને રેડ પ્રસિદ્ધ આવૃત્તિ પરથી બનાવેલ છે. અહીં BRTS માટે ટાઇમટેબલ નથી.", saveTime: "સાચવેલો સમય", wkdays: "અઠવાડિયાના દિવસો", leaveNow: "હમણાં નીકળો", setHint: "નજીકના સ્ટેશનની આગળની ટ્રેન જોવા ઘર કે કામની જગ્યા નક્કી કરો.", dayEnd: "આજે વધુ ટ્રેન નથી", uberLast: "છેલ્લા અંતર માટે કેબ ↗", copied: "ક્લિપબોર્ડમાં કૉપિ થયું", remindDone: "રિમાઇન્ડર ફાઇલ તૈયાર: કેલેન્ડરમાં ઉમેરવા ખોલો", stBoard: "ચડવાની દિશા", next: "આગળ", bus: "બસ", busAt: "બસ", amtsNote: "AMTS બસના સમય AMTS ના પ્રસિદ્ધ ટાઇમટેબલ (amts.co.in પરથી બનેલા સમુદાય ફીડ મારફતે) મુજબ છે અને દરરોજ સરખા માનેલ છે. બસ મોડી પડી શકે છે. AMTS ભાડું અંદાજિત છે.", sSettings: "સેટિંગ્સ", sTheme: "થીમ", sAuto: "ઓટો", sLight: "લાઇટ", sDark: "ડાર્ક", sText: "અક્ષરનું કદ", sNormal: "સામાન્ય", sLarge: "મોટું", sXL: "ખૂબ મોટું", sHC: "ઊંચો કોન્ટ્રાસ્ટ", sOff: "બંધ", sOn: "ચાલુ", sLang: "ભાષા", sDone: "થઈ ગયું",
      pHome: "ઘર", pWork: "ઓફિસ", pSetHome: "ઘર સેટ કરો", pSetWork: "ઓફિસ સેટ કરો", pEdit: "બદલો", myPlaces: "મારાં સ્થળ", recentH: "તાજેતરની મુસાફરી", pickFor: "શોધો અથવા નકશા પર ટૅપ કરો", cancel: "રદ કરો", pSaved: "સાચવ્યું",
      nextH: "તમારી નજીક આગલી ટ્રેન", nrStation: "નજીકનું સ્ટેશન", walkTo: "ચાલવું", leaveIn: "નીકળો", noTrainNow: "આજે વધુ ટ્રેન નથી", near: "નજીક", nearMe: "તમારી નજીક", toward: "તરફ",
      shareB: "શેર કરો", remindB: "યાદ અપાવો", uberB: "Uber માં ખોલો ↗", fMetro: "મેટ્રો", stLines: "લાઇન", stNearby: "નજીકમાં" },
    hi: { today: "आज", tomorrow: "कल", verL: "ऐप संस्करण", noTrainSoon: "अभी कोई ट्रेन नहीं", nextTrainFrom: "अगली ट्रेन, स्टेशन:", inMin: "में", install: "ऐप इंस्टॉल करें", installIos: "इंस्टॉल करने के लिए: शेयर दबाएँ, फिर होम स्क्रीन पर जोड़ें।", installed: "इंस्टॉल हो गया", kSaved: "सहेजा गया", savePh: "इस जगह को नाम दें, जैसे गोपी शॉप", saveBtn: "⭐ सहेजें", delBtn: "🗑 हटाएँ", savedOk: "सहेज लिया। अब नाम से खोज सकते हैं।", savedHint: "सहेजी गई जगहें", leave: "निकलें", now: "अभी", leaveAt: "निकलने का समय", arriveAt: "पहुँचें", trainAt: "ट्रेन", nextTrains: "अगली ट्रेनें", towards: "की ओर", noMore: "आज और नहीं", sFastest: "सबसे तेज़", sCheapest: "सबसे सस्ता", sFewest: "कम बदलाव", sLeast: "कम पैदल", free: "मुफ़्त", approx: "लगभग", parkNote: "स्टेशन पर पार्क करें (पार्किंग खर्च शामिल नहीं)", whyNote: "", driveNote: "ऑटो, कैब और बाइक का खर्च अनुमानित है और स्टेशन तक या स्टेशन से पहले/आख़िरी दूरी शामिल करता है। असली किराया और सर्ज अलग हो सकते हैं।", suggested: "सुझाया गया", tsLeaveNow: "निकलें: अभी", tsArriveBy: "तक पहुँचें", tsArrive: "पहुँचें", tsLeaveNowBtn: "अभी निकलें", tsSet: "समय तय करें", tsTomMorning: "कल सुबह 7:00", tsTom9: "कल 9:00", noTransitHelp: "इस यात्रा के लिए मेट्रो और BRTS ज़्यादा काम के नहीं हैं। ऊपर के विकल्प (पैदल, साइकिल, ऑटो या कैब) इस्तेमाल करें।", tTransit: "सार्वजनिक परिवहन", tWalk: "पैदल", tCycle: "साइकिल", tAuto: "ऑटो", tCab: "कैब", tBike: "बाइक", tCar: "कार", earlyA: "पहुँचेंगे", earlyB: "आपके समय से पहले। इसके बाद कुछ समय पर नहीं चलता।", noSvc: "अभी इस यात्रा के लिए सेवा नहीं है", lastFrom: "आख़िरी ट्रेन, स्टेशन:", firstTom: "कल पहली ट्रेन", metroDown: "इस समय कोई परिवहन सेवा नहीं चल रही।", ownBike: "आपका अपना दोपहिया: सिर्फ़ ईंधन", ownCar: "आपकी अपनी कार: सिर्फ़ ईंधन, पार्किंग शामिल नहीं", autoN: "सरकारी दर पर मीटर वाला ऑटो। असली ऑटो और ऐप राइड अक्सर ज़्यादा लेते हैं।", cabN: "कैब का मोटा अनुमान। ऐप के दाम माँग के हिसाब से बदलते हैं।", walkN: "सड़कों के नेटवर्क के अनुसार।", cycleN: "साइकिल के अनुकूल सड़कों के अनुसार।", loadingRoad: "सड़क का रास्ता ले रहे हैं…", roadFail: "सड़क का रास्ता उपलब्ध नहीं, इसलिए यह सीधी रेखा का अनुमान है।", fareNote: "मेट्रो किराया स्टेशनों की संख्या के अनुसार (टोकन)। BRTS किराया मोटा अनुमान है।", sched: "समय-सारणी: GMRC (18 मई 2026 से लागू)। ब्लू और रेड प्रकाशित आवृत्ति से बनाई गई हैं। यहाँ BRTS की समय-सारणी नहीं है।", saveTime: "सहेजा गया समय", wkdays: "कार्यदिवस", leaveNow: "अभी निकलें", setHint: "पास के स्टेशन की अगली ट्रेनें देखने के लिए घर या काम की जगह तय करें।", dayEnd: "आज और ट्रेनें नहीं", uberLast: "आख़िरी दूरी के लिए कैब ↗", copied: "क्लिपबोर्ड पर कॉपी हो गया", remindDone: "रिमाइंडर फ़ाइल तैयार: कैलेंडर में जोड़ने के लिए खोलें", stBoard: "चढ़ने की दिशा", next: "अगली", bus: "बस", busAt: "बस", amtsNote: "AMTS बस के समय AMTS की प्रकाशित समय-सारणी (amts.co.in से बने सामुदायिक फ़ीड के ज़रिए) के अनुसार हैं और हर दिन एक जैसे माने गए हैं। बसें देर से चल सकती हैं। AMTS किराया अनुमानित है।", sSettings: "सेटिंग्स", sTheme: "थीम", sAuto: "ऑटो", sLight: "लाइट", sDark: "डार्क", sText: "अक्षर का आकार", sNormal: "सामान्य", sLarge: "बड़ा", sXL: "बहुत बड़ा", sHC: "हाई कंट्रास्ट", sOff: "बंद", sOn: "चालू", sLang: "भाषा", sDone: "हो गया",
      pHome: "घर", pWork: "ऑफ़िस", pSetHome: "घर सेट करें", pSetWork: "ऑफ़िस सेट करें", pEdit: "बदलें", myPlaces: "मेरी जगहें", recentH: "हाल की यात्राएँ", pickFor: "खोजें या नक़्शे पर टैप करें", cancel: "रद्द करें", pSaved: "सेव हुआ",
      nextH: "आपके पास अगली ट्रेनें", nrStation: "सबसे पास का स्टेशन", walkTo: "पैदल", leaveIn: "निकलें", noTrainNow: "आज और ट्रेन नहीं", near: "पास", nearMe: "आपके पास", toward: "की ओर",
      shareB: "शेयर करें", remindB: "याद दिलाएँ", uberB: "Uber में खोलें ↗", fMetro: "मेट्रो", stLines: "लाइनें", stNearby: "आसपास" }
  };
  Object.keys(NEWT).forEach((l) => { if (T[l]) Object.assign(T[l], NEWT[l]); });
  const LXc = {}; const LX = () => LXc[state.lang] || (LXc[state.lang] = Object.assign({}, T.en, T[state.lang]));
  const nm = (o) => { if (state.lang === "en" || !o) return o && o.name; const w = window.AMDTL; return (state.lang === "gu" && o.gu) || (w ? w.tr(o.name, state.lang) : o.name); };
  const HI_LINE = { blue: "मेट्रो ब्लू लाइन", red: "मेट्रो रेड लाइन", yellow: "मेट्रो येलो लाइन", violet: "मेट्रो वायलेट लाइन" };
  const rname = (r) => (state.lang === "gu" && r.gu ? r.gu : state.lang === "hi" && HI_LINE[r.id] ? HI_LINE[r.id] : r.name);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmtDist = (k) => (k < 1 ? Math.round((k * 1000) / 10) * 10 + " " + LX().m : k.toFixed(1) + " " + LX().km);
  const mm = (x) => Math.max(1, Math.round(x));
  const colOf = (rid) => (routeById[rid].mode === "metro" ? `var(--${rid})` : routeById[rid].color);
  const icOf = (rid) => (routeById[rid].mode === "metro" ? "🚇" : "🚌");
  const pillLabel = (rid) => (routeById[rid].mode === "metro" ? LX()[rid] : routeById[rid].name);
  const lineOf = (sid) => { const r = METRO.find((x) => x.stops.includes(sid)); return r ? r.id : null; };
  const toPt = (o) => ({ id: o.id, name: o.name, gu: o.gu, lat: o.lat, lon: o.lon, icon: o.icon });

  /* ---------- search index ---------- */
  const INDEX = []
    .concat(D.landmarks.map((l) => Object.assign({ kind: "place" }, l)))
    .concat(D.stops.filter((s) => s.mode === "metro").map((s) => Object.assign({ kind: "metro", line: lineOf(s.id) }, s)))
    .concat(D.stops.filter((s) => s.mode === "brts").map((s) => Object.assign({ kind: "brts" }, s)));
  /* Offline places index (built from open data by the "Build places" workflow): [name, lat, lon, area, type] */
  let PLACES = [];
  fetch("places.json?v=" + Date.now()).then((r) => (r.ok ? r.json() : [])).then((j) => { if (Array.isArray(j)) PLACES = j.map((p) => ({ kind: "poi", name: p[0], lat: p[1], lon: p[2], area: p[3] || "", type: p[4] || "", low: String(p[0]).toLowerCase() })); }).catch(() => {});
  function searchPlaces(q) {
    if (q.length < 2 || !PLACES.length) return [];
    const words = q.split(/\s+/).filter(Boolean), hits = [];
    for (let i = 0; i < PLACES.length; i++) {
      const p = PLACES[i];
      if (!words.every((w) => p.low.includes(w))) continue;
      hits.push([p.low.startsWith(q) ? 0 : p.low.split(/[\s,]+/).some((w) => w.startsWith(words[0])) ? 1 : 2, p.low.length, p]);
      if (hits.length > 400) break;
    }
    return hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 6).map((h) => h[2]);
  }
  function search(q) {
    q = q.trim().toLowerCase();
    const savedIdx = state.saved.map((x) => Object.assign({ kind: "saved" }, x));
    if (!q) return savedIdx.slice(0, 4).concat(INDEX.filter((x) => x.kind === "place")).slice(0, 8);
    const sc = [];
    savedIdx.concat(INDEX).forEach((x) => {
      const a = x.name.toLowerCase(), b = x.gu || "";
      let s = -1;
      if (a.startsWith(q) || b.startsWith(q)) s = 0;
      else if (a.split(/\s+/).some((w) => w.startsWith(q))) s = 1;
      else if (a.includes(q) || b.includes(q)) s = 2;
      if (s >= 0) sc.push([s + (x.kind === "place" ? -0.5 : x.kind === "saved" ? -1 : 0), x]);
    });
    const top = sc.sort((p, q2) => p[0] - q2[0]).slice(0, 6).map((p) => p[1]);
    return top.concat(searchPlaces(q)).slice(0, 9);
  }

  /* ---------- map (Leaflet + OpenStreetMap tiles) ---------- */
  const map = L.map("map", { zoomControl: false, minZoom: 9, maxZoom: 19, tap: true }).setView(D.center, 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, detectRetina: true,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  }).addTo(map);
  const G = { net: L.layerGroup().addTo(map), route: L.layerGroup().addTo(map), poi: L.layerGroup().addTo(map), pins: L.layerGroup().addTo(map), me: L.layerGroup().addTo(map), saved: L.layerGroup().addTo(map) };
  const ll = (p) => [p.lat, p.lon];
  const cv = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#888";
  const lineColor = (rid) => (routeById[rid].mode === "metro" ? cv("--" + rid) : routeById[rid].color);
  const isMobile = () => window.matchMedia("(max-width:860px)").matches;
  const sheetPx = () => { const p = document.querySelector(".panel"); return isMobile() && p ? p.offsetHeight : 0; };
  function fitBox(list) { map.fitBounds(L.latLngBounds(list.map(ll)), { paddingTopLeft: [36, 70], paddingBottomRight: [36, sheetPx() + 24], maxZoom: 16, animate: false }); }
  const fitAll = () => fitBox(D.stops.filter((s) => s.mode === "metro" && s.lat < 23.11));

  function selSegs() {
    const r = state.results[state.sel]; if (!r || state.tab !== "transit") return null;
    return r.legs.map((l) => {
      if (l.type === "ride") return { ride: l, pts: l.stops.map((id) => stopById[id]) };
      let a, b;
      if (l.from) { a = l.from; b = l.to; }
      else if (l.fromStop && l.toStop) { a = stopById[l.fromStop]; b = stopById[l.toStop]; }
      else if (l.toStop) { a = state.from; b = stopById[l.toStop]; }
      else { a = stopById[l.fromStop]; b = state.to; }
      return { walk: true, veh: l.veh, pts: [a, b] };
    });
  }
  function fitRoute() { if (state.tab !== "transit") { const rd = state.roadSel; if (rd && rd.pts.length) fitBox(rd.pts.map((p) => ({ lat: p[0], lon: p[1] }))); return; } const sg = selSegs(); if (!sg) return; const all = []; sg.forEach((s) => { s.pts.forEach((p) => all.push(p)); if (s.walk) { const r = walkPath(s.pts[0], s.pts[1], s.veh); if (r) r.forEach((q) => all.push({ lat: q[0], lon: q[1] })); } }); fitBox(all); }

  function pinIcon(kind) {
    return L.divIcon({ className: "", iconSize: [34, 42], iconAnchor: [17, 40],
      html: `<div class="pin ${kind}"><span></span></div>` });
  }

  /* ---------- walking paths that follow real roads (OSM foot routing) ---------- */
  const walkCache = {};
  function walkPath(a, b, veh) {
    const key = (veh ? "c" : "") + [a.lon, a.lat, b.lon, b.lat].map((v) => v.toFixed(5)).join(",");
    const hit = walkCache[key];
    if (hit) return hit.pts || null;
    walkCache[key] = { pts: null, loading: true };
    const url = "https://routing.openstreetmap.de/" + (veh ? "routed-car/route/v1/driving/" : "routed-foot/route/v1/foot/") + a.lon.toFixed(6) + "," + a.lat.toFixed(6) + ";" + b.lon.toFixed(6) + "," + b.lat.toFixed(6) + "?overview=full&geometries=geojson";
    fetch(url).then((r) => r.json()).then((j) => {
      const c = j && j.routes && j.routes[0] && j.routes[0].geometry.coordinates;
      if (c && c.length > 1) { walkCache[key].pts = [[a.lat, a.lon]].concat(c.map((p) => [p[1], p[0]]), [[b.lat, b.lon]]); draw(); }
    }).catch(() => {});
    return null;
  }

  function draw() {
    const zoom = map.getZoom(), segs = selSegs(), f = state.focus;
    const dimOf = (rid) => (f && !segs ? (f === rid || (f === "brts" && routeById[rid].mode === "brts") ? 1 : 0.18) : segs ? 0.3 : 1);
    Object.values(G).forEach((g) => g.clearLayers());
    const ring = cv("--panel");
    // BRTS key-stop chords: faint
    D.routes.filter((r) => r.mode === "brts").forEach((r) =>
      L.polyline(r.stops.map((id) => ll(stopById[id])), { color: r.color, weight: 3, dashArray: "7 7", opacity: f === "brts" ? 0.9 : segs ? 0.12 : 0.35, interactive: false }).addTo(G.net));
    // Metro lines
    METRO.forEach((r) => {
      const c = r.stops.map((id) => ll(stopById[id])), op = dimOf(r.id);
      L.polyline(c, { color: ring, weight: 11, opacity: op * 0.9, interactive: false }).addTo(G.net);
      L.polyline(c, { color: lineColor(r.id), weight: 6, opacity: op, interactive: false }).addTo(G.net);
    });
    // selected route
    const onRoute = new Set(), ends = new Set();
    if (segs) segs.forEach((s) => {
      if (s.walk) {
        const road = walkPath(s.pts[0], s.pts[1], s.veh);
        const pts = road && road.length > 1 ? road : s.pts.map(ll);
        L.polyline(pts, { color: "#ffffff", weight: 11, opacity: 0.95, lineCap: "round", lineJoin: "round", interactive: false }).addTo(G.route);
        if (s.veh) L.polyline(pts, { color: { auto: "#d97706", cab: "#111827" }[s.veh], weight: 6, dashArray: road ? null : "4 9", lineCap: "round", lineJoin: "round", interactive: false }).addTo(G.route);
        else L.polyline(pts, { color: road ? "#1a56db" : "#7b8794", weight: 5.5, dashArray: road ? "0.1 10" : "4 9", lineCap: "round", lineJoin: "round", interactive: false }).addTo(G.route);
      }
      else {
        s.ride.stops.forEach((id) => onRoute.add(id)); ends.add(s.ride.from); ends.add(s.ride.to);
        const c = s.pts.map(ll);
        L.polyline(c, { color: ring, weight: 15, interactive: false }).addTo(G.route);
        L.polyline(c, { color: lineColor(s.ride.route), weight: 9, interactive: false }).addTo(G.route);
      }
    });
    // road route for walk / cycle / auto / cab / bike / car
    if (state.tab !== "transit" && state.roadSel && state.roadSel.pts.length > 1) {
      const rp = state.roadSel.pts, col = { walk: "#1a56db", cycle: "#0f9d58", auto: "#d97706", cab: "#111827", bike: "#7c3aed", car: "#111827" }[state.tab] || "#1a56db";
      L.polyline(rp, { color: "#ffffff", weight: 11, opacity: 0.95, lineCap: "round", lineJoin: "round", interactive: false }).addTo(G.route);
      L.polyline(rp, { color: col, weight: 6, opacity: 1, lineCap: "round", lineJoin: "round", dashArray: state.tab === "walk" ? "0.1 10" : null, interactive: false }).addTo(G.route);
    }
    // stations
    D.stops.forEach((s) => {
      const hot = onRoute.has(s.id), ln = s.mode === "metro" ? lineOf(s.id) : null;
      if (s.mode === "amts" && !hot) return;   // ~3,000 bus stops: only draw those on the selected trip
      if (!segs && f && s.mode === "metro" && f !== ln && !s.interchange) return;
      if (!segs && f && s.mode === "brts" && f !== "brts") return;
      const key = s.interchange || ["thaltejgam", "vastralgam", "apmc", "mahatmamandir", "giftcity"].includes(s.id);
      const m = L.circleMarker(ll(s), s.mode === "metro"
        ? { radius: s.interchange ? 8 : hot ? 7 : zoom < 12 ? 3.5 : 5.5, color: s.interchange ? cv("--text") : cv("--" + ln), weight: 3.5, fillColor: ring, fillOpacity: 1, opacity: segs && !hot ? 0.45 : 1 }
        : { radius: 5, color: ring, weight: 1.5, fillColor: s.mode === "amts" ? "#B03A2E" : cv("--brts"), fillOpacity: 1, opacity: segs && !hot ? 0.45 : 0.9 });
      const showName = zoom >= 15 || (key && zoom >= 11) || (hot && (ends.has(s.id) || zoom >= 14));
      m.bindTooltip(esc(nm(s)), { permanent: !!showName && !(f && !segs && s.mode === "brts" && zoom < 13), direction: "right", offset: [9, 0], className: "stl" });
      m.on("click", (e) => { L.DomEvent.stopPropagation(e); openPopup(toPt(s), [s.lat, s.lon]); });
      m.addTo(G.net);
    });
    // landmarks
    if (zoom >= 14 && !f) D.landmarks.forEach((l) => {
      const mk = L.marker(ll(l), { icon: L.divIcon({ className: "", iconSize: [26, 26], iconAnchor: [13, 13], html: `<div class="poi" title="${esc(nm(l))}">${l.icon}</div>` }), keyboard: false });
      if (zoom >= 15) mk.bindTooltip(esc(nm(l)), { permanent: true, direction: "right", offset: [12, 0], className: "stl poit" });
      mk.on("click", (e) => { L.DomEvent.stopPropagation(e); openPopup(toPt(l), [l.lat, l.lon]); });
      mk.addTo(G.poi);
    });
    // my location
    if (state.me) {
      if (state.me.accuracy) L.circle([state.me.lat, state.me.lon], { radius: Math.min(state.me.accuracy, 800), color: cv("--blue"), weight: 1, fillOpacity: 0.12, interactive: false }).addTo(G.me);
      L.marker([state.me.lat, state.me.lon], { icon: L.divIcon({ className: "", iconSize: [22, 22], iconAnchor: [11, 11], html: '<div class="me"></div>' }), interactive: false, keyboard: false }).addTo(G.me);
    }
    // saved places
    state.saved.forEach((p) => {
      const mk = L.marker([p.lat, p.lon], { icon: L.divIcon({ className: "", iconSize: [26, 26], iconAnchor: [13, 13], html: '<div class="star">★</div>' }), keyboard: false });
      if (zoom >= 13) mk.bindTooltip(esc(nm(p)), { permanent: true, direction: "right", offset: [12, 0], className: "stl poit" });
      mk.on("click", (e) => { L.DomEvent.stopPropagation(e); openPopup({ id: p.id, name: p.name, lat: p.lat, lon: p.lon, saved: true }, [p.lat, p.lon]); });
      mk.addTo(G.saved);
    });
    // draggable pins
    [["from", state.from], ["to", state.to]].forEach(([k, p]) => {
      if (!p) return;
      const mk = L.marker(ll(p), { icon: pinIcon(k), draggable: true, autoPan: true, title: nm(p), zIndexOffset: 900 });
      mk.bindTooltip(esc(nm(p)), { permanent: true, direction: "top", offset: [0, -40], className: "pinlab" });
      mk.on("dragend", () => { const c = mk.getLatLng(); setPoint(k, { name: LX().pin, gu: T.gu.pin, lat: c.lat, lon: c.lng }); });
      mk.addTo(G.pins);
    });
  }
  map.on("zoomend", draw);
  map.on("click", (e) => openPopup({ name: LX().pin, gu: T.gu.pin, lat: e.latlng.lat, lon: e.latlng.lng }, [e.latlng.lat, e.latlng.lng]));

  function nextTrainsHtml(sid) {
    const st = sid && stopById[sid]; if (!st || st.mode !== "metro") return "";
    const day = S.dayType(S.now().dow), t0 = startMin(), rows = [];
    METRO.filter((r) => r.stops.includes(sid)).forEach((r) => [1, -1].forEach((dir) => {
      const i = r.stops.indexOf(sid); if ((dir > 0 && i === r.stops.length - 1) || (dir < 0 && i === 0)) return;
      const end = stopById[dir > 0 ? r.stops[r.stops.length - 1] : r.stops[0]], n = S.nextAt(r.id, sid, dir, t0, day, 3);
      rows.push(`<div class="nt"><i style="background:var(--${r.id})"></i><span>${esc(LX().towards)} ${esc(nm(end))}</span><b>${n.length ? n.map(S.fmt).join(" · ") : esc(LX().noMore)}</b></div>`);
    }));
    return rows.length ? `<div class="nts"><small>${esc(LX().nextTrains)}</small>${rows.join("")}</div>` : "";
  }
  function openPopup(target, at) {
    const box = document.createElement("div"); box.className = "lpop";
    const isStop = target.id && stopById[target.id];
    const extra = target.saved ? `<div class="row"><button type="button" data-a="del">${esc(LX().delBtn)}</button></div>` : isStop ? "" : `<div class="save"><input class="sv" maxlength="60" placeholder="${esc(LX().savePh)}"><button type="button" data-a="save">${esc(LX().saveBtn)}</button></div>`;
    box.innerHTML = `<b>${esc(nm(target))}</b>${isStop ? stationInfoHtml(target.id) : ""}${nextTrainsHtml(target.id)}<div class="row"><button type="button" class="go" data-a="from">${esc(LX().setFrom)}</button><button type="button" data-a="to">${esc(LX().setTo)}</button></div><div class="row"><button type="button" data-a="home">🏠 ${esc(LX().pSetHome)}</button><button type="button" data-a="work">💼 ${esc(LX().pSetWork)}</button></div>${extra}`;
    box.querySelectorAll("button").forEach((b) => (b.onclick = () => {
      const a = b.dataset.a;
      if (a === "save") { const nmv = (box.querySelector(".sv").value || "").trim(); if (!nmv) { box.querySelector(".sv").focus(); return; }
        state.saved.push({ id: "sv" + Date.now(), name: nmv.slice(0, 60), lat: target.lat, lon: target.lon }); persistSaved(); map.closePopup(); toast(LX().savedOk); draw(); return; }
      if (a === "home" || a === "work") { map.closePopup(); if (inArea(target)) assignPlace(a, target); return; }
      if (a === "del") { state.saved = state.saved.filter((x) => x.id !== target.id); persistSaved(); map.closePopup(); draw(); return; }
      map.closePopup(); setPoint(a, target); }));
    L.popup({ closeButton: false, offset: [0, -6], className: "lp" }).setLatLng(at).setContent(box).openOn(map);
  }
  const closePopup = () => map.closePopup();
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closePopup(); hideSug(); } });
  $("zin").onclick = () => map.zoomIn(); $("zout").onclick = () => map.zoomOut();
  $("zfit").onclick = () => { closePopup(); state.focus = null; if (state.results[state.sel]) fitRoute(); else fitAll(); renderChips(); draw(); };

  /* ---------- toast + my location ---------- */
  let toastTimer = 0;
  function toast(msg) { const el = $("toast"); el.textContent = msg; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (el.hidden = true), 4200); }
  // service area: Ahmedabad + Gandhinagar + GIFT City
  const inArea = (p) => p && p.lat > 22.80 && p.lat < 23.40 && p.lon > 72.30 && p.lon < 72.90;
  function showRegion() {
    const t = LX(), el = $("region"); if (!el) { toast(t.regionTitle); return; }
    el.querySelector("h2").textContent = t.regionTitle; el.querySelector("p").textContent = t.regionBody; el.querySelector("button").textContent = t.regionOk;
    el.hidden = false; $("toast").hidden = true;
  }
  function closeRegion() { const el = $("region"); if (el) el.hidden = true; try { map.setView([23.03, 72.58], 12, { animate: false }); } catch (e) {} }
  function locate() {
    if (!navigator.geolocation) { toast(LX().locDenied); return; }
    toast(LX().locating);
    navigator.geolocation.getCurrentPosition((p) => {
      const lat = p.coords.latitude, lon = p.coords.longitude;
      if (!inArea({ lat, lon })) { state.me = null; showRegion(); return; }     // outside Ahmedabad: do not use it
      state.me = { lat, lon, accuracy: p.coords.accuracy };
      setPoint("from", { name: LX().myLoc, gu: T.gu.myLoc, lat, lon, me: true });
      $("toast").hidden = true;
    }, () => toast(LX().locDenied), { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
  }
  $("loc").onclick = locate;
  if ($("regionOk")) $("regionOk").onclick = closeRegion;

  /* ---------- search UI ---------- */
  const inputs = { from: $("inFrom"), to: $("inTo") }, sugs = { from: $("sugFrom"), to: $("sugTo") };
  let sugItems = { from: [], to: [] }, sugIdx = { from: -1, to: -1 };
  function hideSug() { ["from", "to"].forEach((k) => { sugs[k].hidden = true; inputs[k].setAttribute("aria-expanded", "false"); }); }
  let addrTimer = 0, addrSeq = 0;
  function renderSug(k, searching) {
    const items = sugItems[k];
    sugs[k].style.top = (k === "from" ? 62 : 112) + "px";
    sugs[k].innerHTML = items.map((x, i) => {
      const dot = x.kind === "metro" ? x.line : x.kind === "brts" ? "brts" : x.kind === "me" ? "me" : x.kind === "addr" ? "addr" : x.kind === "saved" ? "saved" : x.kind === "more" ? "addr" : "lm";
      const kn = x.kind === "metro" ? LX().kMetro : x.kind === "brts" ? LX().kBrts : x.kind === "place" ? LX().kPlace : x.kind === "addr" ? LX().addr : x.kind === "saved" ? LX().kSaved : "";
      const main = x.kind === "me" ? LX().myLoc : x.kind === "more" ? "Search the web map for “" + x.q + "”" : nm(x);
      const sub = x.kind === "poi" ? [x.type, x.area].filter(Boolean).join(" · ") : "";
      return `<li role="option" data-i="${i}" aria-selected="${i === sugIdx[k]}"><span class="dot ${dot}"></span><span class="sg"><span class="sg1">${esc(main)}</span>${sub ? `<span class="sg2">${esc(sub)}</span>` : ""}</span><span class="k">${esc(kn)}</span></li>`;
    }).join("") + (searching ? `<li class="srch" aria-disabled="true">${esc(LX().searching)}</li>` : "");
    sugs[k].hidden = !items.length && !searching; inputs[k].setAttribute("aria-expanded", String(!sugs[k].hidden));
    sugs[k].querySelectorAll("li[data-i]").forEach((li) => li.addEventListener("pointerdown", (ev) => { ev.preventDefault(); choose(k, sugItems[k][+li.dataset.i]); }));
  }
  function showSug(k) {
    const q = inputs[k].value.trim();
    let items = search(inputs[k].value);
    if (k === "from" && !q) items = [{ kind: "me" }].concat(items);
    sugItems[k] = items; sugIdx[k] = items.length ? 0 : -1;
    renderSug(k, q.length >= 3);
    clearTimeout(addrTimer); addrSeq++;
    if (q.length >= 3) addrTimer = setTimeout(() => addrSearch(k, q), 650);
  }
  const ADDR_BB = "72.35,22.85,72.80,23.30";
  const inCity = (x) => x.name && isFinite(x.lat) && x.lat > 22.85 && x.lat < 23.30 && x.lon > 72.35 && x.lon < 72.80;
  const photonName = (f) => { const p = f.properties || {}, area = p.suburb || p.district || p.street || "";
    return { name: [p.name || p.street, area].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(", "), lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0] }; };
  function mergeAddr(k, list) {
    const have = sugItems[k].filter((x) => x.kind !== "more"), extra = [];
    list.forEach((x) => {
      if (!inCity(x)) return;
      if (have.concat(extra).some((y) => (y.name || "").toLowerCase() === x.name.toLowerCase() || (y.lat && R.km(y, x) < 0.04 && (y.name || "").toLowerCase().split(",")[0] === x.name.toLowerCase().split(",")[0]))) return;
      extra.push({ kind: "addr", name: x.name, gu: "", lat: x.lat, lon: x.lon });
    });
    return have.concat(extra.slice(0, 5));
  }
  async function addrSearch(k, q) {
    const my = ++addrSeq;
    const phot = await fetch("https://photon.komoot.io/api/?limit=6&lat=23.03&lon=72.58&bbox=" + ADDR_BB + "&q=" + encodeURIComponent(q)).then((r) => r.json()).then((j) => (j.features || []).map(photonName)).catch(() => []);
    if (my !== addrSeq || inputs[k].value.trim() !== q) return;
    sugItems[k] = mergeAddr(k, phot).concat([{ kind: "more", q }]);
    renderSug(k, false);
  }
  /* Nominatim: only when the person taps "search the web map" (its policy forbids search-as-you-type). */
  async function webSearch(k, q) {
    sugItems[k] = sugItems[k].filter((x) => x.kind !== "more"); renderSug(k, true);
    const list = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&bounded=1&addressdetails=1&namedetails=1&viewbox=72.35,23.30,72.80,22.85&q=" + encodeURIComponent(q)).then((r) => r.json())
      .then((j) => j.map((x) => { const ad = x.address || {}, n0 = (x.namedetails && (x.namedetails["name:en"] || x.namedetails.name)) || x.name || "", area = ad.suburb || ad.neighbourhood || ad.city_district || ad.road || "";
        return { name: [n0 || ad.road, area].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(", ") || x.display_name.split(",").slice(0, 2).join(","), lat: parseFloat(x.lat), lon: parseFloat(x.lon) }; })).catch(() => []);
    sugItems[k] = mergeAddr(k, list);
    if (!list.length) toast("Not found on the map. Tap the map to drop a pin and save it.");
    renderSug(k, false);
  }
  function choose(k, x) { addrSeq++; clearTimeout(addrTimer); if (x.kind === "more") { webSearch(k, x.q); return; } hideSug(); if (x.kind === "me") { locate(); return; } const wasAssign = !!state.assign; setPoint(k, toPt(x)); if (k === "from" && !state.to && !wasAssign) inputs.to.focus(); }
  ["from", "to"].forEach((k) => {
    const el = inputs[k];
    el.addEventListener("focus", () => showSug(k));
    el.addEventListener("input", () => { showSug(k); $(k === "from" ? "clrFrom" : "clrTo").hidden = !el.value; });
    el.addEventListener("blur", () => setTimeout(() => { sugs[k].hidden = true; }, 120));
    el.addEventListener("keydown", (e) => {
      const n = sugItems[k].length; if (!n) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sugIdx[k] = (sugIdx[k] + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
        sugs[k].querySelectorAll("li").forEach((li, i) => li.setAttribute("aria-selected", String(i === sugIdx[k]))); }
      if (e.key === "Enter" && sugIdx[k] >= 0) { e.preventDefault(); choose(k, sugItems[k][sugIdx[k]]); }
    });
  });
  $("clrFrom").onclick = () => { setPoint("from", null); inputs.from.focus(); };
  $("clrTo").onclick = () => { setPoint("to", null); inputs.to.focus(); };
  $("swap").onclick = () => { const a = state.from; state.from = state.to; state.to = a; syncInputs(); replan(true); };
  function setPoint(k, pt) { if (!inArea(pt)) { showRegion(); return; } if (state.assign) { assignPlace(state.assign, pt); return; } state[k] = pt; state.focus = null; renderChips(); syncInputs(); replan(true); }
  function syncInputs() {
    inputs.from.value = state.from ? nm(state.from) : ""; inputs.to.value = state.to ? nm(state.to) : "";
    $("clrFrom").hidden = !state.from; $("clrTo").hidden = !state.to;
  }

  /* ---------- views ---------- */
  /* ----- time & date (Ahmedabad time, IST) ----- */
  const istNow = () => new Date(Date.now() + 19800000);
  function dateOpts() {
    const b = istNow(), out = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate() + i));
      out.push({ i, dow: d.getUTCDay(), label: i === 0 ? LX().today : i === 1 ? LX().tomorrow : d.toLocaleDateString({ gu: "gu-IN", hi: "hi-IN" }[state.lang] || "en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }) });
    }
    return out;
  }
  const isNowMode = () => state.when == null && state.arriveBy == null && !state.whenDay;
  const startMin = () => (state.when != null ? state.when : S.now().min);
  const curDay = () => S.dayType(state.whenDay ? dateOpts()[state.whenDay].dow : istNow().getUTCDay());
  const cmpBy = { fastest: (a, b) => a.arrKey - b.arrKey, cheapest: (a, b) => a.fare.total - b.fare.total || a.arrKey - b.arrKey,
    fewest: (a, b) => a.changes - b.changes || a.arrKey - b.arrKey, least: (a, b) => a.walkKm - b.walkKm || a.arrKey - b.arrKey };
  function whenLabel() {
    const t = LX();
    if (isNowMode()) return t.tsLeaveNow;
    const day = dateOpts()[state.whenDay || 0].label;
    return state.arriveBy != null ? t.tsArriveBy + " " + day + " " + S.fmt(state.arriveBy) : t.leave + ": " + day + " " + S.fmt(startMin());
  }
  const hmLen = (m) => { m = Math.round(m); return m >= 60 ? Math.floor(m / 60) + " h " + (m % 60 ? (m % 60) + " min" : "") : m + " min"; };
  function prepare() {
    const day = curDay();
    const dk = state.from && state.to ? R.km(state.from, state.to) : 0;
    const run = (st) => state.results.forEach((r) => {
      r.sim = S.simulate(r, st, day); r.fare = S.fare(r.legs);
      r.walkKm = r.legs.filter((l) => l.type === "walk").reduce((a, l) => a + (l.km || 0), 0);
      r.arrKey = r.sim.ok ? r.sim.arr : 1e9 + r.totalMin;
    });
    const fin = (r) => {
      r.walkKm = r.legs.filter((l) => l.type === "walk").reduce((x, l) => x + (l.km || 0), 0);
      r.fare = S.fare(r.legs); r.arrKey = r.sim.ok ? r.sim.arr : 1e9 + r.totalMin;
    };
    if (state.arriveBy != null) {
      // "Arrive by": for EACH option find the latest departure (to the minute) that still arrives on or before the target.
      // Scan back from the target in 5-minute steps, then refine to the minute.
      const target = state.arriveBy, lo0 = Math.max(0, target - 720);
      state.results.forEach((r) => {
        const okAt = (t) => { const s = S.simulate(r, t, day); return s.ok && s.arr <= target + 1e-6 ? s : null; };
        let best = null;
        for (let t = target; t >= lo0; t -= 5) if (okAt(t)) { best = t; break; }      // coarse: latest 5-minute slot that works
        if (best != null) { for (let t = best + 4; t > best; t--) if (okAt(t)) { best = t; break; } r.sim = okAt(best); }   // fine: to the minute
        else r.sim = S.simulate(r, Math.max(0, target - Math.ceil(r.totalMin) - 10), day);   // too late / no service: show why
        fin(r);
      });
      const oks = state.results.filter((r) => r.sim.ok);
      state.when = oks.length ? Math.max(...oks.map((r) => r.sim.start)) : Math.max(0, target - 60);
    } else {
      run(startMin());
    }
    // "Auto/cab to the station + train" only makes sense if it beats doing the whole trip by that vehicle
    state.results = state.results.filter((r) => {
      if (!r.access) return true;
      const V = R.CFG.veh[r.access], k = dk * V.detour, direct = V.pick + k / V.kmh * 60;
      const dfare = r.access === "auto" ? 25 + 20 * Math.max(0, k - 1.2) : 50 + 13 * k;
      return r.totalMin <= direct * 1.4 + 2 || (r.fare.total <= dfare - 30 && r.totalMin <= direct * 1.8 + 5);
    });
    // a long walk-only route is pointless when a train/bus option exists
    if (state.results.some((r) => r.legs.some((l) => l.type === "ride"))) state.results = state.results.filter((r) => !(r.sig === "w" && r.totalMin > 30));
    state.results.sort((a, b) => (a.sim.ok === b.sim.ok ? cmpBy[state.sort](a, b) : a.sim.ok ? -1 : 1));
    state.sel = 0;
  }
  /* ----- Citymapper-style "Leave / Arrive" time sheet ----- */
  function applyTime(o) {
    if (o.now) { state.when = null; state.arriveBy = null; state.whenDay = 0; }
    else { state.whenDay = o.day || 0; state.arriveBy = o.arrive ? o.min : null; state.when = o.min; }
    rememberCommute(o);
    if (state.from && state.to) { state.results = runPlan(); state.sel = 0; state.open = {}; }
    if (state.results.length) prepare(); closeTimeSheet(); renderContent(); draw();
  }
  let tsMode = "leave";
  function closeTimeSheet() { const s = $("tsheet"); if (s) s.hidden = true; }
  function openTimeSheet() {
    const s = $("tsheet"), t = LX(); if (!s) return;
    const nowMin = S.now().min, cur = state.when != null ? state.when : Math.ceil(nowMin / 5) * 5;
    tsMode = state.arriveBy != null ? "arrive" : "leave";
    $("tDay").innerHTML = dateOpts().map((d) => `<option value="${d.i}">${esc(d.label)}</option>`).join("");
    $("tHr").innerHTML = Array.from({ length: 24 }, (_, h) => `<option value="${h}">${String(h).padStart(2, "0")}</option>`).join("");
    $("tMin").innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i * 5}">${String(i * 5).padStart(2, "0")}</option>`).join("");
    const base = state.arriveBy != null ? state.arriveBy : cur;
    $("tDay").value = String(state.whenDay || 0); $("tHr").value = String(Math.floor(base / 60) % 24); $("tMin").value = String(Math.round((base % 60) / 5) * 5 % 60);
    s.querySelectorAll(".seg button").forEach((b) => { b.setAttribute("aria-pressed", String(b.dataset.m === tsMode)); b.textContent = b.dataset.m === "leave" ? t.leave : t.tsArrive; });
    const quick = [[30, "in 30 min"], [60, "in 60 min"], [90, "in 90 min"]].map(([n, l]) => `<button type="button" data-in="${n}">${esc(l)}</button>`).join("")
      + `<button type="button" data-tm="420">${esc(t.tsTomMorning)}</button><button type="button" data-tm="540">${esc(t.tsTom9)}</button>`;
    s.querySelector(".tquick").innerHTML = quick;
    s.querySelector(".tquick").querySelectorAll("button").forEach((b) => (b.onclick = () => {
      if (b.dataset.in) { let m = Math.ceil(nowMin) + +b.dataset.in, d = 0; if (m >= 1440) { m -= 1440; d = 1; } applyTime({ day: d, min: m }); }
      else applyTime({ day: 1, min: +b.dataset.tm });
    }));
    $("tSet").textContent = t.tsSet; $("tNow").textContent = t.tsLeaveNowBtn;
    s.hidden = false;
  }
  (function bindTimeSheet() {
    const s = $("tsheet"); if (!s) return;
    s.addEventListener("click", (e) => { if (e.target === s) closeTimeSheet(); });
    s.querySelectorAll(".seg button").forEach((b) => (b.onclick = () => { tsMode = b.dataset.m; s.querySelectorAll(".seg button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }));
    $("tSet").onclick = () => applyTime({ day: +$("tDay").value, min: +$("tHr").value * 60 + +$("tMin").value, arrive: tsMode === "arrive" });
    $("tNow").onclick = () => applyTime({ now: true });
  })();
  /* road routes (OSM routing) for walk / cycle / auto / cab / bike / car */
  const roadCache = {}, roadBusy = {};
  const PROF = { walk: "foot", cycle: "bike", auto: "car", cab: "car" };
  const rKey = (p) => [state.from.lat, state.from.lon, state.to.lat, state.to.lon].map((v) => v.toFixed(5)).join(",") + p;
  function road(profile) {
    if (!state.from || !state.to) return null; const key = rKey(profile);
    if (roadCache[key]) return roadCache[key];
    if (roadBusy[key]) return null; roadBusy[key] = 1;
    const a = state.from, b = state.to, seg = { foot: "routed-foot/route/v1/foot", bike: "routed-bike/route/v1/cycling", car: "routed-car/route/v1/driving" }[profile];
    fetch("https://routing.openstreetmap.de/" + seg + "/" + a.lon.toFixed(6) + "," + a.lat.toFixed(6) + ";" + b.lon.toFixed(6) + "," + b.lat.toFixed(6) + "?overview=full&geometries=geojson")
      .then((r) => r.json()).then((j) => { const r = j.routes[0]; roadCache[key] = { km: r.distance / 1000, min: r.duration / 60, pts: r.geometry.coordinates.map((c) => [c[1], c[0]]) }; })
      .catch(() => { const k = R.km(a, b) * 1.35, v = { foot: 4.5, bike: 14, car: 24 }[profile]; roadCache[key] = { km: k, min: k / v * 60, pts: [[a.lat, a.lon], [b.lat, b.lon]], est: true }; })
      .then(() => { delete roadBusy[key]; if (rKey(profile) === key) { if (state.tab !== "transit") state.roadSel = roadCache[rKey(PROF[state.tab])] || null; renderContent(); draw(); } });
    return null;
  }
  function modeInfo(tab) {
    const rd = road(PROF[tab]); if (!rd) return null; const k = rd.km;
    let min = rd.min, cost = [0, 0], note = LX().walkN;
    if (tab === "cycle") note = LX().cycleN;
    if (tab === "auto") { min = rd.min * 1.35 + 4; const f = Math.round(25 + 20 * Math.max(0, k - 1.2)); cost = [f, f]; note = LX().autoN; }
    if (tab === "cab") { min = rd.min * 1.35 + 5; const f = 50 + 13 * k; cost = [Math.round(f * 0.85 / 5) * 5, Math.round(f * 1.25 / 5) * 5]; note = LX().cabN; }
    return { km: k, min, cost, note, est: rd.est, pts: rd.pts };
  }
  function selectTab(tab) {
    state.tab = tab; state.roadSel = null;
    if (tab !== "transit") { const rd = road(PROF[tab]); state.roadSel = rd; }
    renderContent(); if (tab !== "transit" && state.roadSel) fitRoute(); else if (tab === "transit") fitRoute(); draw();
  }
  function setCompact() { const p = document.querySelector(".panel"); if (p) p.classList.toggle("compact", !!(state.from && state.to)); }
  // time-of-day aware choice of AMTS routes (only routes with trips around the travel time)
  const planCtx = (t0) => ({ t0, bus: S.busCtx });
  // plan for buses that run at the time of travel; for "arrive by", plan again at the time you would actually leave
  function runPlan() {
    if (state.arriveBy == null) return R.planAll(D, state.from, state.to, planCtx(startMin()));
    let res = R.planAll(D, state.from, state.to, planCtx(state.arriveBy - 60));
    const best = Math.min(...res.filter((r) => r.legs.some((l) => l.type === "ride")).map((r) => r.totalMin), 9999);
    if (best < 9999 && Math.abs(best + 5 - 60) > 15) res = R.planAll(D, state.from, state.to, planCtx(state.arriveBy - best - 5));
    return res;
  }
  function replan(fit) {
    state.results = []; state.sel = 0; state.open = {}; state.roadSel = null;
    if (state.from && state.to) {
      state.results = runPlan(); prepare(); pushRecent();
      ["foot", "bike", "car"].forEach((p) => road(p));
      if (state.tab !== "transit") state.roadSel = roadCache[rKey(PROF[state.tab])] || null;
    }
    if (fit) {
      if (state.results.length || state.roadSel) { fitRoute(); state.anim = true; }
      else if (state.from || state.to) { const a = state.from || state.to; map.setView(ll(a), Math.max(map.getZoom(), 14), { animate: false }); }
      else fitAll();
    }
    if (state.results.length || state.roadSel) ensureSheet("half");
    setCompact(); renderContent(); draw(); save();
    try { document.querySelector("#scroll").scrollTo({ top: 0 }); } catch (e) {}
  }
  const pt = (id) => stopById[id], lm = (n) => D.landmarks.find((x) => x.name === n);
  function trips() { return [
    [pt("motera"), pt("kalupur")], [lm("IIM Ahmedabad"), lm("Kankaria Lake")],
    [pt("thaltejgam"), pt("giftcity")], [pt("b_maninagar"), pt("b_airport")] ]; }
  const gmUrl = (a, b) => "https://www.google.com/maps/dir/?api=1&origin=" + a.lat.toFixed(5) + "," + a.lon.toFixed(5) + "&destination=" + b.lat.toFixed(5) + "," + b.lon.toFixed(5) + "&travelmode=transit";
  const vehIc = { auto: "🛺", cab: "🚕" };
  const vehName = (v) => LX()["t" + v[0].toUpperCase() + v.slice(1)] || v;
  const tagOf = (r) => (r.access ? vehName(r.access) + " + " + LX().tTransit : r.legs.some((l) => l.type === "ride") ? (LX()[r.key] || LX()[String(r.key).replace(/2$/, "")] || "") : LX().walkonly);

  function renderWelcome() {
    const t = LX(), tr = trips();
    const lines = METRO.map((r) => `<button type="button" class="lcard" data-line="${r.id}"><span class="lbadge" style="background:var(--${r.id})">🚇</span><span><b>${esc(rname(r))}</b><small>${esc(nm(stopById[r.stops[0]]))} ↔ ${esc(nm(stopById[r.stops[r.stops.length - 1]]))} · ${r.stops.length} ${esc(t.stationsN)}</small></span></button>`).join("");
    const trip = tr.map((p, i) => {
      const r = R.plan(D, p[0], p[1], { modes: ["metro", "brts"] })[0];
      const mini = r ? r.legs.filter((l) => l.type === "ride").map((l) => `<i style="background:${colOf(l.route)}"></i>`).join("") : "";
      return `<button type="button" class="trip" data-t="${i}"><span class="mini">${mini}</span><span class="tn">${esc(nm(p[0]).replace(" Railway Station", ""))} → ${esc(nm(p[1]).replace(" Railway Station", ""))}${r ? `<small>~${mm(r.totalMin)} ${esc(t.min)}</small>` : ""}</span><span aria-hidden="true">›</span></button>`;
    }).join("");
    const places = D.landmarks.slice(0, 10).map((l, i) => `<button type="button" class="place" data-p="${i}"><span aria-hidden="true">${l.icon}</span>${esc(nm(l))}</button>`).join("");
    return `<div class="welcome"><span class="big" aria-hidden="true">🚇</span><div><b>${esc(t.whereTo)}</b><span>${esc(state.from || state.to ? (state.from ? t.pickTo : t.pickFrom) : t.welcomeS)}</span></div></div>
      ${myPlacesHtml()}${nextCardsHtml()}${recentHtml()}
      <div class="h2">${esc(t.popular)}</div><div class="places">${places}</div>
      <div class="h2">${esc(t.tryTrip)}</div><div class="trips">${trip}</div>
      <div class="h2">${esc(t.linesH)}</div><div class="lines">${lines}</div>`;
  }

  const tabIcon = { transit: "🚇", walk: "🚶", cycle: "🚲", auto: "🛺", cab: "🚕" };
  const rs = (n) => "₹" + Math.round(n);
  const costTxt = (c) => (c[1] === 0 ? LX().free : c[0] === c[1] ? "~" + rs(c[0]) : "~" + rs(c[0]) + "–" + rs(c[1]).slice(1));
  const hhmm = (m) => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(Math.floor(m % 60)).padStart(2, "0");
  function optsHtml() {
    const t = LX(), nowOn = state.when == null;
    const when = `<div class="when"><button type="button" class="wbtn" id="whenBtn" aria-pressed="${!nowOn}">🕒 ${esc(whenLabel())} <span aria-hidden="true">▾</span></button>${nowOn ? `<span class="wnow">${S.fmt(S.now().min)} Ahmedabad</span>` : `<button type="button" class="wb" data-w="now">${esc(t.tsLeaveNowBtn)}</button>`}</div>`;
    const MODES = ["walk", "cycle", "auto", "cab"];
    const tile = (k) => {
      const mi = roadCache[rKey(PROF[k])] ? modeInfo(k) : null, nmk = t["t" + k[0].toUpperCase() + k.slice(1)];
      const cost = mi ? (mi.cost[0] === mi.cost[1] ? (mi.cost[0] ? rs(mi.cost[0]) : t.free) : "~" + rs(mi.cost[0])) : "";
      return `<button type="button" class="mt" data-tab="${k}" aria-pressed="${state.tab === k}"><span class="mti">${tabIcon[k]}</span><span class="mtn">${esc(nmk)}</span><span class="mtm">${mi ? mm(mi.min) : "…"}<small> ${esc(t.min)}</small></span><span class="mtc">${esc(cost)}</span></button>`;
    };
    const tabs = state.tab === "transit"
      ? `<div class="mgrid">${MODES.map(tile).join("")}</div>`
      : `<button type="button" class="back" data-tab="transit">← ${esc(t.tTransit)}</button>`;
    const sorts = state.tab === "transit" && state.results.length > 1 ? `<div class="sorts" role="group">${[["fastest", "sFastest"], ["cheapest", "sCheapest"], ["fewest", "sFewest"], ["least", "sLeast"]].map(([k, l]) => `<button type="button" data-sort="${k}" aria-pressed="${state.sort === k}">${esc(t[l])}</button>`).join("")}</div>` : "";
    return when + tabs + sorts;
  }
  function bindOpts(el) {
    const wb = el.querySelector(".wb"); if (wb) wb.onclick = () => applyTime({ now: true });
    const wbtn = el.querySelector("#whenBtn"); if (wbtn) wbtn.onclick = openTimeSheet;
    el.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => selectTab(b.dataset.tab)));
    el.querySelectorAll("[data-sort]").forEach((b) => (b.onclick = () => { state.sort = b.dataset.sort; prepare(); fitRoute(); state.anim = true; renderContent(); draw(); }));
  }
  function modeCard(tab) {
    const t = LX(), mi = modeInfo(tab);
    if (!mi) return `<p class="hint">${esc(t.loadingRoad)}</p>`;
    const st = state.arriveBy != null ? state.arriveBy - mi.min : startMin(), gm = { walk: "walking", cycle: "bicycling", auto: "driving", cab: "driving" }[tab];
    return `<div class="card" aria-pressed="true"><div class="ctop"><span class="mins">${mm(mi.min)}<small>${esc(t.min)}</small></span><span class="tag">${tabIcon[tab]} ${esc(t["t" + tab[0].toUpperCase() + tab.slice(1)])}</span></div>
      <div class="times"><b>${S.fmt(st)}</b> → <b>${S.fmt(st + mi.min)}</b></div>
      <div class="meta"><span>${esc(fmtDist(mi.km))}</span><span>· ${esc(costTxt(mi.cost))}</span></div>
      <div class="note">${esc(mi.note)}${mi.est ? " " + esc(t.roadFail) : ""}</div>
      <div class="acts"><button type="button" data-mshare="1">⤴ ${esc(t.shareB)}</button>${tab === "auto" || tab === "cab" ? `<a href="${uberUrl(state.from, state.to)}" target="_blank" rel="noopener">${esc(t.uberB)}</a>` : ""}<a class="gm" href="${gmUrl(state.from, state.to).replace("travelmode=transit", "travelmode=" + gm)}" target="_blank" rel="noopener">${esc(t.gmaps)}</a></div></div>`;
  }
  function renderContent() {
    const el = $("results"), t = LX();
    if (!state.from || !state.to) {
      el.innerHTML = renderWelcome();
      el.querySelectorAll(".trip").forEach((b) => (b.onclick = () => { const p = trips()[+b.dataset.t]; state.from = toPt(p[0]); state.to = toPt(p[1]); syncInputs(); replan(true); }));
      el.querySelectorAll(".place").forEach((b) => (b.onclick = () => { const l = D.landmarks[+b.dataset.p]; setPoint(state.from ? "to" : "from", toPt(l)); }));
      el.querySelectorAll(".lcard").forEach((b) => (b.onclick = () => focusLine(b.dataset.line)));
      bindWelcome(el);
      return;
    }
    if (R.km(state.from, state.to) < 0.05) { el.innerHTML = `<p class="hint">${esc(t.already)}</p>`; return; }
    const head = optsHtml();
    if (state.tab !== "transit") {
      el.innerHTML = head + modeCard(state.tab); bindOpts(el);
      const ms = el.querySelector("[data-mshare]");
      if (ms) ms.onclick = () => { const mi = modeInfo(state.tab); if (!mi) return; const st = state.arriveBy != null ? state.arriveBy - mi.min : startMin();
        shareTrip(`${shareName(state.from)} → ${shareName(state.to)}\n${tabIcon[state.tab]} ${LX()["t" + state.tab[0].toUpperCase() + state.tab.slice(1)]} ${mm(mi.min)} ${LX().min} · ${fmtDist(mi.km)} · ${costTxt(mi.cost)}\n${S.fmt(st)} → ${S.fmt(st + mi.min)}`); };
      return;
    }
    if (!state.results.length) { el.innerHTML = head + `<p class="hint">${esc(t.noTransitHelp)}</p>`; bindOpts(el); return; }
    const anyOk = state.results.some((r) => r.sim.ok && r.legs.some((l) => l.type === "ride"));
    let banner = "";
    if (!anyOk) { const e = (state.results.find((r) => r.sim.ended) || {}).sim; if (e && e.ended) banner = `<div class="banner">${e.ended.kind === "gap" ? esc(t.noTrainSoon) + ". " + esc(t.nextTrainFrom) + " " + esc(nm(stopById[e.ended.stop])) + ": " + S.fmt(e.ended.next) + "." : esc(t.metroDown) + (e.ended.first != null ? " " + esc(t.firstTom) + ": " + S.fmt(e.ended.first) + "." : "")}</div>`; }
    const fastest = state.results.reduce((m, r) => (r.sim.ok && (m == null || r.arrKey < m) ? r.arrKey : m), null);
    const cheapest = state.results.reduce((m, r) => (r.sim.ok && (m == null || r.fare.total < m) ? r.fare.total : m), null);
    el.innerHTML = head + banner + `<div class="h2">${esc(t.suggested || "Suggested")}</div>` + state.results.map((r, i) => {
      const sel = i === state.sel, sim = r.sim, ok = sim.ok;
      const bar = ok ? r.legs.map((l, k) => {
        const sl = sim.legs[k];
        if (l.type === "walk") return l.min >= 1 ? `<span class="w" style="flex:${l.min}" title="${esc(t.walk)}">🚶${mm(l.min)}</span>` : "";
        if (l.type === "drive") return `<span class="w" style="flex:${l.min}" title="${esc(vehName(l.veh))}">${vehIc[l.veh]}${mm(l.min)}</span>`;
        const c = colOf(l.route);
        return `<span class="q" style="flex:${Math.max(sl.wait, 0.3)};background-color:${c}" title="${esc(t.wait)}"></span><span style="flex:${Math.max(sl.arr - sl.dep, 1)};background:${c}">${icOf(l.route)} ${esc(pillLabel(l.route))}</span>`;
      }).join("") : "";
      const chg = r.changes <= 0 ? t.direct : r.changes + " " + (r.changes === 1 ? t.change : t.changes);
      const okRs = state.results.filter((x) => x.sim.ok), multi = okRs.length > 1;
      const minChg = Math.min(...okRs.map((x) => x.changes)), minWalk = Math.min(...okRs.map((x) => x.walkKm));
      const uniq = (v, arr) => arr.some((x) => x !== v);   // only badge a criterion if the options actually differ
      const badges = ok && multi ? [
        r.arrKey === fastest && uniq(r.arrKey, okRs.map((x) => x.arrKey)) ? t.sFastest : "",
        r.fare.total === cheapest && uniq(r.fare.total, okRs.map((x) => x.fare.total)) ? t.sCheapest : "",
        r.changes === minChg && uniq(r.changes, okRs.map((x) => x.changes)) ? t.sFewest : "",
        r.walkKm === minWalk && uniq(r.walkKm, okRs.map((x) => x.walkKm)) ? t.sLeast : ""].filter(Boolean).map((x) => `<span class="bd g">${esc(x)}</span>`).join("") : "";
      let steps = "";
      if (sel) {
        const startRow = `<li class="step walk"><span class="ic">●</span><div><div class="st">${esc(nm(state.from))}</div>${ok ? `<div class="ss">${esc(t.leave)} ${S.fmt(sim.start)}</div>` : ""}</div></li>`;
        const body = r.legs.map((l, k) => ({ l, sl: ok ? sim.legs[k] : null })).filter((x) => x.l.type === "ride" || x.l.min >= 1).map(({ l, sl }) => {
          if (l.type === "walk") {
            const dest = l.toStop ? nm(stopById[l.toStop]) : nm(state.to);
            return `<li class="step walk"><span class="ic">🚶</span><div><div class="st">${esc(t.walk)} ${mm(l.min)} ${esc(t.min)}${sl ? ` <span class="tm">${S.fmt(sl.start)}–${S.fmt(sl.end)}</span>` : ""}</div><div class="ss">${esc(t.toStop)} ${esc(dest)}${l.km ? " · " + esc(fmtDist(l.km)) : ""}</div></div></li>`;
          }
          if (l.type === "drive") {
            const dest = l.toStop ? nm(stopById[l.toStop]) : nm(state.to), from = l.fromStop ? nm(stopById[l.fromStop]) : "";
            return `<li class="step walk"><span class="ic">${vehIc[l.veh]}</span><div><div class="st">${esc(vehName(l.veh))} ${mm(l.min)} ${esc(t.min)}${sl ? ` <span class="tm">${S.fmt(sl.start)}–${S.fmt(sl.end)}</span>` : ""}</div><div class="ss">${esc(from ? from + " → " + dest : t.toStop + " " + dest)} · ${esc(fmtDist(l.km))}${""}</div></div></li>`;
          }
          const rt = routeById[l.route], n = l.stops.length - 1, key = r.sig + l.route + l.from;
          const mid = l.stops.map((id) => `<li>${esc(nm(stopById[id]))}</li>`).join("");
          const train = sl ? `<div class="ss tr"><b>${esc(rt.mode === "amts" ? t.busAt : t.trainAt)} ${S.fmt(sl.dep)}</b>${sl.timed ? "" : " ~"} · ${esc(t.wait)} ~${mm(sl.wait)} ${esc(t.min)}${sl.next.length ? ` <span class="nx">${esc(t.next || "Next")}: ${sl.next.map(S.fmt).join(", ")}</span>` : ""}</div>` : "";
          return `<li class="step" style="--lc:${colOf(l.route)}"><span class="ic">${icOf(l.route)}</span><div><div class="st">${esc(rname(rt))}${rt.toward ? ` <small class="tw">→ ${esc(rt.toward)}</small>` : ""}</div><div class="ss"><b>${esc(t.board)}</b> ${esc(nm(stopById[l.from]))}</div>${train}<div class="ss">${n} ${esc(n === 1 ? t.stop : t.stops)}${sl ? " · ~" + mm(sl.arr - sl.dep) + " " + esc(t.min) + " " + esc(t.ride) : ""}</div><details class="more" data-k="${esc(key)}"${state.open[key] ? " open" : ""}><summary>${esc(t.showStops)}</summary><ul class="stoplist">${mid}</ul></details><div class="ss"><b>${esc(t.getOff)}</b> ${esc(nm(stopById[l.to]))}${sl ? ` <span class="tm">${S.fmt(sl.arr)}</span>` : ""}</div></div></li>`;
        }).join("");
        const endRow = `<li class="step walk"><span class="ic" style="background:var(--red);color:#fff">⚑</span><div><div class="st">${esc(nm(state.to))}</div>${ok ? `<div class="ss">${esc(t.arriveAt)} ${S.fmt(sim.arr)}</div>` : ""}</div></li>`;
        const fareLine = (r.fare.any ? `<div class="note">${esc(t.fareNote)}</div>` : "") + (r.fare.drive ? `<div class="note">${esc(t.driveNote)}</div>` : "") + (r.legs.some((l) => l.type === "ride" && routeById[l.route].mode === "amts") ? `<div class="note">${esc(t.amtsNote)}</div>` : "");
        const lastLeg = r.legs[r.legs.length - 1], lastRide = [...r.legs].reverse().find((l) => l.type === "ride");
        const cabLast = ok && lastLeg && lastLeg.type === "walk" && lastLeg.km > 1 && lastRide ? `<a href="${uberUrl(stopById[lastRide.to], state.to)}" target="_blank" rel="noopener">${esc(t.uberLast)}</a>` : "";
        steps = `<ol class="steps">${startRow}${body}${endRow}</ol><div class="acts">${ok ? `<button type="button" data-share="${i}">⤴ ${esc(t.shareB)}</button><button type="button" data-remind="${i}">🔔 ${esc(t.remindB)}</button>` : ""}${cabLast}<a class="gm" href="${gmUrl(state.from, state.to)}" target="_blank" rel="noopener">${esc(t.gmaps)}</a></div>${fareLine}<div class="note">${esc(t.sched)}</div>`;
      }
      const fp = []; if (r.fare.metro) fp.push(`${t.fMetro} ${rs(r.fare.metro)}`); if (r.fare.brts) fp.push(`BRTS ~${rs(r.fare.brts)}`); if (r.fare.amts) fp.push(`AMTS ~${rs(r.fare.amts)}`); if (r.fare.drive) fp.push(`${vehName(r.access || "auto")} ~${rs(r.fare.drive)}`);
      const fareParts = fp.length > 1 ? `<div class="fb">${esc(fp.join(" + "))}</div>` : "";
      const fareChip = r.fare.any ? `<span class="fare">${rs(r.fare.total)}</span>` : `<span class="fare">${esc(t.free)}</span>`;
      const early = ok && state.arriveBy != null && state.arriveBy - sim.arr > 20 ? `<div class="warn">⏱ ${esc(t.earlyA)} ${hmLen(state.arriveBy - sim.arr)} ${esc(t.earlyB)}</div>` : "";
      const warn = !ok ? (sim.ended.kind === "gap"
        ? `<div class="warn">⚠ ${esc(t.noTrainSoon)}. ${esc(t.nextTrainFrom)} ${esc(nm(stopById[sim.ended.stop]))}: <b>${S.fmt(sim.ended.next)}</b> (${esc(t.inMin)} ${mm(sim.ended.wait)} ${esc(t.min)}).</div>`
        : `<div class="warn">⚠ ${esc(t.noSvc)}. ${sim.ended.last != null ? esc(t.lastFrom) + " " + esc(nm(stopById[sim.ended.stop])) + ": " + S.fmt(sim.ended.last) + ". " : ""}${sim.ended.first != null ? esc(t.firstTom) + ": " + S.fmt(sim.ended.first) + "." : ""}</div>`) : "";
      return `<div class="card${ok ? "" : " off"}" role="button" tabindex="0" aria-pressed="${sel}" data-i="${i}"><div class="ctop"><span class="mins"${ok ? "" : ' style="opacity:.55"'}>${ok ? mm(sim.total) : "~" + mm(r.totalMin)}<small>${esc(t.min)}</small></span>${r.access ? `<span class="tag">${esc(tagOf(r))}</span>` : ""}${fareChip}</div>${ok ? `<div class="times"><b>${S.fmt(sim.start)}</b> → <b>${S.fmt(sim.arr)}</b> ${badges}</div>` : ""}<div class="meta"><span>${esc(chg)}</span>${r.walkKm ? `<span>· 🚶 ${esc(fmtDist(r.walkKm))}</span>` : ""}</div>${fareParts}${warn}${early}<div class="jbar">${bar}</div>${steps}</div>`;
    }).join("");
    bindOpts(el);
    el.querySelectorAll(".card").forEach((c) => {
      const go = (ev) => { if (ev && ev.target.closest("details,a,button")) return; if (+c.dataset.i === state.sel) return; state.sel = +c.dataset.i; fitRoute(); state.anim = true; renderContent(); draw(); };
      c.addEventListener("click", go); c.addEventListener("keydown", (e) => { if (e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); go(); } });
    });
    el.querySelectorAll("[data-share]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); const r = state.results[+b.dataset.share]; if (r) shareTrip(tripText(r)); }));
    el.querySelectorAll("[data-remind]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); const r = state.results[+b.dataset.remind]; if (r) remindTrip(r); }));
    el.querySelectorAll("details.more").forEach((d) => d.addEventListener("toggle", () => { state.open[d.dataset.k] = d.open; }));
  }

  function focusLine(id) {
    state.focus = state.focus === id ? null : id;
    if (state.focus) {
      const list = state.focus === "brts" ? D.stops.filter((s) => s.mode === "brts") : routeById[state.focus].stops.map((x) => stopById[x]);
      fitBox(list, 70);
    } else fitAll();
    renderChips(); draw();
  }
  function renderChips() {
    const t = LX();
    $("chips").innerHTML = METRO.map((r) => `<button type="button" data-l="${r.id}" aria-pressed="${state.focus === r.id}" style="${state.focus === r.id ? "outline:2px solid var(--" + r.id + ")" : ""}"><i style="background:var(--${r.id})"></i>${esc(t[r.id])}</button>`).join("") +
      `<button type="button" data-l="brts" aria-pressed="${state.focus === "brts"}" style="${state.focus === "brts" ? "outline:2px solid var(--brts)" : ""}"><i style="background:var(--brts);border-radius:3px"></i>${esc(t.brtsChip)}</button>`;
    $("chips").querySelectorAll("button").forEach((b) => (b.onclick = () => { if (state.results.length) { state.results = []; state.from = null; state.to = null; syncInputs(); renderContent(); } focusLine(b.dataset.l); }));
  }

  /* ---------- chrome ---------- */
  function renderChrome() {
    const vEl = document.getElementById("ver"); if (vEl && vEl.dataset.v) vEl.textContent = LX().verL + " " + vEl.dataset.v;
    const t = LX(); document.documentElement.lang = state.lang;
    $("tTitle").textContent = t.title; $("tSub").textContent = t.sub; $("tAbout").textContent = t.about; $("tBadge").textContent = t.badge;
    inputs.from.placeholder = t.from; inputs.to.placeholder = t.to; $("swap").setAttribute("aria-label", t.swap);
    $("aboutBody").innerHTML = ABOUT.map((p) => `<p>${esc(p)}</p>`).join("");
    document.querySelectorAll(".langs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
    renderChips(); syncInputs(); renderInstall();
  }
  document.querySelectorAll(".langs button").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));

  /* ---------- bottom sheet (phones) ---------- */
  const panel = document.querySelector(".panel"), grab = $("grab");
  const SNAP = () => { const H = window.innerHeight; return { peek: 168, half: Math.round(H * 0.5), full: Math.round(H * 0.92) }; };
  let sheetName = "half";
  function setSheet(name, instant) {
    if (!isMobile()) { panel.style.height = ""; return; }
    sheetName = name; if (instant) panel.classList.add("drag");
    panel.style.height = SNAP()[name] + "px";
    if (instant) requestAnimationFrame(() => panel.classList.remove("drag"));
  }
  function ensureSheet(min) { if (!isMobile()) return; const o = { peek: 0, half: 1, full: 2 }; if (o[sheetName] < o[min]) setSheet(min); }
  (function () {
    let y0 = 0, h0 = 0, moved = false, drag = false;
    const start = (e) => { if (!isMobile() || (e.target.closest && e.target.closest("button, a, input"))) return; drag = true; moved = false; y0 = e.clientY; h0 = panel.offsetHeight; panel.classList.add("drag"); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} };
    const move = (e) => { if (!drag) return; const dy = y0 - e.clientY; if (Math.abs(dy) > 4) moved = true; const S2 = SNAP(); panel.style.height = Math.max(S2.peek - 20, Math.min(S2.full, h0 + dy)) + "px"; };
    const end = () => { if (!drag) return; drag = false; panel.classList.remove("drag");
      const S2 = SNAP(), h = panel.offsetHeight;
      if (!moved) { setSheet(sheetName === "peek" ? "half" : sheetName === "half" ? "full" : "half"); return; }
      const best = Object.keys(S2).reduce((b, k) => (Math.abs(S2[k] - h) < Math.abs(S2[b] - h) ? k : b), "half"); setSheet(best); };
    [grab, document.querySelector(".hero")].forEach((el) => { if (!el) return; el.addEventListener("pointerdown", start); el.addEventListener("pointermove", move); el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end); });
  })();
  window.addEventListener("resize", () => setSheet(sheetName, true));
  inputs.from.addEventListener("focus", () => ensureSheet("half")); inputs.to.addEventListener("focus", () => ensureSheet("half"));

  /* ---------- install as an app ---------- */
  let deferredInstall = null;
  const standalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  function renderInstall() {
    const b = $("install"); if (!b) return;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    b.hidden = !!standalone() || !(deferredInstall || ios);
    b.textContent = "⬇ " + LX().install;
  }
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstall = e; renderInstall(); });
  window.addEventListener("appinstalled", () => { deferredInstall = null; renderInstall(); });
  $("install") && ($("install").onclick = async () => { if (deferredInstall) { deferredInstall.prompt(); try { await deferredInstall.userChoice; } catch (e) {} deferredInstall = null; renderInstall(); } else toast(LX().installIos); });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").then((reg) => { try { reg.update(); } catch (e) {} }).catch(() => {});


  /* ---------- prefs: settings, Home/Work, recent trips ---------- */
  const PREF0 = { theme: "auto", fs: 1, hc: 0, home: null, work: null, recent: [], commute: {}, langDone: 0 };
  let prefs = (() => { try { return Object.assign({}, PREF0, JSON.parse(localStorage.getItem("amd-prefs") || "{}")); } catch (e) { return Object.assign({}, PREF0); } })();
  const savePrefs = () => { try { localStorage.setItem("amd-prefs", JSON.stringify(prefs)); } catch (e) {} };

  // theme: the CSS has dark rules inside "prefers-color-scheme: dark" media blocks; the switch rewrites those blocks to always / never apply
  const DARKRE = /\(\s*prefers-color-scheme:\s*dark\s*\)/;
  const origMedia = new WeakMap();
  function collectMedia() {      // style blocks parsed after this script are picked up too, so look again every time
    const out = [];
    for (const sh of document.styleSheets) {
      let rules; try { rules = sh.cssRules; } catch (e) { continue; }
      for (const r of rules) if (r.type === 4) { if (!origMedia.has(r) && DARKRE.test(r.media.mediaText)) origMedia.set(r, r.media.mediaText); if (origMedia.has(r)) out.push([r, origMedia.get(r)]); }
    }
    return out;
  }
  function applyTheme() {
    collectMedia().forEach(([r, orig]) => { try { r.media.mediaText = prefs.theme === "dark" ? orig.replace(DARKRE, "(min-width: 0px)") : prefs.theme === "light" ? orig.replace(DARKRE, "(min-width: 1px) and (max-width: 0px)") : orig; } catch (e) {} });
    const dk = prefs.theme === "dark" || (prefs.theme === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    const de = document.documentElement;
    de.classList.toggle("dk", !!dk); de.classList.toggle("hc", !!prefs.hc); de.style.setProperty("--zm", String(prefs.fs || 1));
    try { map.invalidateSize(); } catch (e) {}
  }
  function setLang(l) {
    state.lang = l; try { localStorage.setItem("amd-lang", l); } catch (e) {}
    renderChrome(); renderContent(); draw(); save(); renderSettings();
  }
  function renderSettings() {
    const s = $("setsheet"); if (!s) return; const t = LX();
    $("sTitle").textContent = t.sSettings;
    s.querySelectorAll("[data-t]").forEach((e) => { if (t[e.dataset.t]) e.textContent = t[e.dataset.t]; });
    s.querySelectorAll(".seg3").forEach((g) => g.querySelectorAll("button").forEach((b) => {
      const k = g.dataset.k, cur = k === "lang" ? state.lang : String(prefs[k]);
      b.setAttribute("aria-pressed", String(b.dataset.v === cur));
    }));
  }
  function bindSettings() {
    const s = $("setsheet"); if (!s) return;
    $("gear").onclick = () => { renderSettings(); s.hidden = false; };
    $("sDone").onclick = () => { s.hidden = true; };
    s.addEventListener("click", (e) => { if (e.target === s) s.hidden = true; });
    s.querySelectorAll(".seg3 button").forEach((b) => (b.onclick = () => {
      const k = b.parentNode.dataset.k, v = b.dataset.v;
      if (k === "lang") setLang(v); else { prefs[k] = k === "theme" ? v : +v; savePrefs(); applyTheme(); }
      renderSettings();
    }));
    const lf = $("langfirst");
    if (lf) lf.querySelectorAll("button").forEach((b) => (b.onclick = () => { prefs.langDone = 1; savePrefs(); setLang(b.dataset.v); lf.hidden = true; }));
  }
  function maybeFirstRun() {
    let has = false; try { has = !!localStorage.getItem("amd-lang"); } catch (e) {}
    if (!has && !prefs.langDone && $("langfirst")) $("langfirst").hidden = false;
  }

  // Home / Work
  const near = (a, b, m) => !!(a && b) && R.km(a, b) * 1000 < m;
  const placeName = (k) => LX()[k === "home" ? "pHome" : "pWork"];
  const placePt = (k) => (prefs[k] ? { name: T.en[k === "home" ? "pHome" : "pWork"], gu: T.gu[k === "home" ? "pHome" : "pWork"], lat: prefs[k].lat, lon: prefs[k].lon, home: k === "home", work: k === "work" } : null);
  function assignPlace(k, pt) {
    prefs[k] = { lat: pt.lat, lon: pt.lon, addr: String(pt.name || "").slice(0, 60) }; savePrefs();
    state.assign = null; hideSug(); renderChrome(); try { document.activeElement.blur(); } catch (e) {} toast(placeName(k) + " " + LX().pSaved); renderContent();
  }
  function startAssign(k) {
    state.assign = k; state.from = state.from; ensureSheet("half");
    inputs.from.value = ""; inputs.from.placeholder = LX().pickFor + " " + placeName(k); inputs.from.focus(); toast(LX().pickFor + " " + placeName(k)); renderContent();
  }
  function cancelAssign() { state.assign = null; syncInputs(); renderChrome(); renderContent(); }
  function goTo(k) {
    const p = placePt(k); if (!p) { startAssign(k); return; }
    if (!state.from || near(state.from, p, 100)) state.from = state.me && inArea(state.me) ? { name: LX().myLoc, gu: T.gu.myLoc, lat: state.me.lat, lon: state.me.lon, me: true } : null;
    state.to = p; syncInputs(); replan(true);
    if (!state.from) { inputs.from.focus(); }
  }
  function commuteLabel(key) {
    const c = prefs.commute[key]; if (!c) return "";
    return (c.arrive ? LX().tsArrive : LX().leave) + " " + S.fmt(c.min) + " · " + LX().wkdays;
  }
  function applyCommute(key) {
    const c = prefs.commute[key];
    if (!c) { state.when = null; state.arriveBy = null; state.whenDay = 0; return; }
    const nowMin = S.now().min, opts = dateOpts(); let pick = -1;
    for (let i = 0; i < opts.length; i++) { const wk = opts[i].dow >= 1 && opts[i].dow <= 5; if (wk && (i > 0 || c.min > nowMin)) { pick = i; break; } }
    if (pick < 0) { state.when = null; state.arriveBy = null; state.whenDay = 0; return; }
    state.whenDay = pick; state.when = c.min; state.arriveBy = c.arrive ? c.min : null;
  }
  function tripPair(a, b) {
    state.from = placePt(a); state.to = placePt(b); applyCommute(a + "2" + b); syncInputs(); replan(true);
  }
  function rememberCommute(o) {
    if (!state.from || !state.to) return;
    const h = placePt("home"), w = placePt("work"); if (!h || !w) return;
    const key = near(state.from, h, 150) && near(state.to, w, 150) ? "home2work" : near(state.from, w, 150) && near(state.to, h, 150) ? "work2home" : null;
    if (!key) return;
    if (o.now) delete prefs.commute[key]; else { prefs.commute[key] = { min: o.min, arrive: !!o.arrive }; toast(LX().saveTime + ": " + commuteLabel(key)); }
    savePrefs();
  }
  function pushRecent() {
    if (!state.from || !state.to || state.from.me || state.from.home || state.to.home || state.from.work || state.to.work) return;
    const q = (p) => ({ name: p.name, gu: p.gu, lat: p.lat, lon: p.lon });
    const f = q(state.from), t = q(state.to);
    prefs.recent = (prefs.recent || []).filter((x) => !(near(x.f, f, 60) && near(x.t, t, 60)));
    prefs.recent.unshift({ f, t }); prefs.recent = prefs.recent.slice(0, 5); savePrefs();
  }

  // next trains near Home / Work / you
  function nearestMetro(p, maxKm) {
    let best = null, bd = 1e9; D.stops.forEach((s) => { if (s.mode !== "metro") return; const d = R.km(p, s); if (d < bd) { bd = d; best = s; } });
    return best && bd <= maxKm ? { stop: best, km: bd } : null;
  }
  function nextCardHtml(title, icon, p) {
    const t = LX(), m = nearestMetro(p, 3); if (!m) return "";
    const day = S.dayType(S.now().dow), now = S.now().min, walk = R.walkMin(m.km), sid = m.stop.id, rows = [];
    METRO.forEach((r) => [1, -1].forEach((dir) => {
      const i = r.stops.indexOf(sid); if (i < 0 || (dir > 0 && i === r.stops.length - 1) || (dir < 0 && i === 0)) return;
      const end = stopById[dir > 0 ? r.stops[r.stops.length - 1] : r.stops[0]];
      const n = S.nextAt(r.id, sid, dir, now + walk + 1, day, 2);
      const lv = n.length ? Math.max(0, Math.round(n[0] - now - walk)) : null;
      rows.push(`<div class="nr"><span class="tw"><i style="background:var(--${r.id})"></i><span>${esc(t.toward)} ${esc(nm(end))}</span></span><span>${n.length ? `<b>${n.map(S.fmt).join(" · ")}</b><span class="lv">${lv === 0 ? esc(t.leaveNow) : esc(t.leaveIn) + " " + esc(hmLen(lv))}</span>` : `<span class="sub">${esc(t.noTrainNow)}</span>`}</span></div>`);
    }));
    return `<div class="nc"><h4>${icon} ${esc(title)} · ${esc(nm(m.stop))}</h4><div class="sub">${esc(fmtDist(m.km))} · ${mm(walk)} ${esc(t.min)} ${esc(t.walkTo)}</div>${rows.join("")}</div>`;
  }
  function nextCardsHtml() {
    const t = LX(), cards = [];
    if (state.me && inArea(state.me)) cards.push(nextCardHtml(t.nearMe, "📍", state.me));
    ["home", "work"].forEach((k) => { const p = prefs[k]; if (p) cards.push(nextCardHtml(placeName(k), k === "home" ? "🏠" : "💼", p)); });
    const body = cards.filter(Boolean).join("");
    return `<div class="h2">${esc(t.nextH)}</div>${body || `<p class="hint">${esc(t.setHint)}</p>`}`;
  }
  function myPlacesHtml() {
    const t = LX(), h = prefs.home, w = prefs.work;
    const btn = (k, icon) => { const set = !!prefs[k];
      return `<div class="mp"><button type="button" class="mpb${set ? " on" : ""}" data-go="${k}"><span aria-hidden="true">${icon}</span><span><b>${esc(placeName(k))}</b><small>${esc(set ? (prefs[k].addr || "") : t[k === "home" ? "pSetHome" : "pSetWork"])}</small></span></button>${set ? `<button type="button" class="mpe" data-edit="${k}" aria-label="${esc(t.pEdit)}">✎</button>` : ""}</div>`; };
    const pair = h && w ? `<div class="mpair"><button type="button" data-pair="home2work">🏠 → 💼<small>${esc(commuteLabel("home2work"))}</small></button><button type="button" data-pair="work2home">💼 → 🏠<small>${esc(commuteLabel("work2home"))}</small></button></div>` : "";
    const asg = state.assign ? `<div class="assign"><span>${esc(t.pickFor)} <b>${esc(placeName(state.assign))}</b></span><button type="button" data-cancel="1">${esc(t.cancel)}</button></div>` : "";
    return `<div class="h2">${esc(t.myPlaces)}</div><div class="mps">${btn("home", "🏠")}${btn("work", "💼")}</div>${pair}${asg}`;
  }
  function recentHtml() {
    const r = prefs.recent || []; if (!r.length) return "";
    return `<div class="h2">${esc(LX().recentH)}</div><div class="trips">${r.map((x, i) => `<button type="button" class="trip" data-recent="${i}"><span class="tn">${esc(String(x.f.name).replace(" Railway Station", ""))} → ${esc(String(x.t.name).replace(" Railway Station", ""))}</span><span aria-hidden="true">›</span></button>`).join("")}</div>`;
  }
  function bindWelcome(el) {
    el.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => goTo(b.dataset.go)));
    el.querySelectorAll("[data-edit]").forEach((b) => (b.onclick = () => startAssign(b.dataset.edit)));
    el.querySelectorAll("[data-pair]").forEach((b) => (b.onclick = () => { const [x, y] = b.dataset.pair.split("2"); tripPair(x, y); }));
    el.querySelectorAll("[data-recent]").forEach((b) => (b.onclick = () => { const x = prefs.recent[+b.dataset.recent]; if (!x) return; state.from = Object.assign({}, x.f); state.to = Object.assign({}, x.t); state.when = null; state.arriveBy = null; state.whenDay = 0; syncInputs(); replan(true); }));
    el.querySelectorAll("[data-cancel]").forEach((b) => (b.onclick = cancelAssign));
  }

  /* ---------- share, reminder, cab links ---------- */
  const uberUrl = (a, b) => "https://m.uber.com/ul/?action=setPickup&pickup[latitude]=" + a.lat.toFixed(5) + "&pickup[longitude]=" + a.lon.toFixed(5) + "&pickup[nickname]=" + encodeURIComponent(String(a.name || "Pickup")) + "&dropoff[latitude]=" + b.lat.toFixed(5) + "&dropoff[longitude]=" + b.lon.toFixed(5) + "&dropoff[nickname]=" + encodeURIComponent(String(b.name || "Drop"));
  const shareName = (p) => (p.home && prefs.home && prefs.home.addr) || (p.work && prefs.work && prefs.work.addr) || p.name;
  function tripUrl() {
    const u = new URL(location.href); u.search = ""; u.hash = "";
    const e = (p) => [p.lat.toFixed(5), p.lon.toFixed(5), String(shareName(p) || "").replace(/\|/g, " ")].join("|");
    const q = new URLSearchParams(); q.set("f", e(state.from)); q.set("t", e(state.to));
    if (!isNowMode() && state.whenDay <= 1) { q.set("m", String(Math.round(state.arriveBy != null ? state.arriveBy : state.when))); q.set("d", String(state.whenDay || 0)); if (state.arriveBy != null) q.set("a", "1"); }
    return u.toString() + "?" + q.toString();
  }
  function tripText(r) {
    const t = LX(), sim = r.sim, out = [];
    out.push(`${shareName(state.from)} → ${shareName(state.to)}`);
    if (sim && sim.ok) out.push(`${t.leave} ${S.fmt(sim.start)} → ${t.arriveAt} ${S.fmt(sim.arr)} (${mm(sim.total)} ${t.min})${r.fare.any ? " · " + rs(r.fare.total) : ""}`);
    r.legs.forEach((l, k) => {
      const sl = sim && sim.ok ? sim.legs[k] : null;
      if (l.type === "walk") { if (l.min >= 1) out.push(`🚶 ${t.walk} ${mm(l.min)} ${t.min}`); }
      else if (l.type === "drive") out.push(`${vehIc[l.veh]} ${vehName(l.veh)} ${mm(l.min)} ${t.min}`);
      else out.push(`${icOf(l.route)} ${rname(routeById[l.route])}: ${nm(stopById[l.from])}${sl ? " " + S.fmt(sl.dep) : ""} → ${nm(stopById[l.to])}${sl ? " " + S.fmt(sl.arr) : ""}`);
    });
    return out.join("\n");
  }
  async function shareTrip(text) {
    const url = tripUrl();
    try { if (navigator.share) { await navigator.share({ title: "Amdavad Transit", text, url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(text + "\n" + url); toast(LX().copied); } catch (e) { window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + url), "_blank", "noopener"); }
  }
  function icsEscape(s) { return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
  async function remindTrip(r) {
    const sim = r.sim; if (!sim || !sim.ok) return;
    const b = istNow(), base = Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate() + (state.whenDay || 0));
    const f = (m) => new Date(base + m * 60000 - 19800000).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Amdavad Transit//EN", "BEGIN:VEVENT", "UID:" + Date.now() + "@amdavad-transit", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""),
      "DTSTART:" + f(sim.start), "DTEND:" + f(sim.arr), "SUMMARY:" + icsEscape("Leave for " + shareName(state.to)), "DESCRIPTION:" + icsEscape(tripText(r)),
      "BEGIN:VALARM", "TRIGGER:-PT10M", "ACTION:DISPLAY", "DESCRIPTION:" + icsEscape("Leave in 10 minutes for " + state.to.name), "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const file = new File([ics], "amdavad-trip.ics", { type: "text/calendar" });
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "Amdavad trip" }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    const url = URL.createObjectURL(file), el = document.createElement("a"); el.href = url; el.download = "amdavad-trip.ics"; document.body.appendChild(el); el.click(); el.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast(LX().remindDone);
  }
  function loadSharedTrip() {
    try {
      const q = new URLSearchParams(location.search), f = q.get("f"), t = q.get("t"); if (!f || !t) return false;
      const parse = (s) => { const [la, lo, ...n] = s.split("|"); return { name: n.join(" ") || "Place", lat: +la, lon: +lo }; };
      const A = parse(f), B = parse(t); if (!isFinite(A.lat) || !isFinite(A.lon) || !isFinite(B.lat) || !isFinite(B.lon) || !inArea(A) || !inArea(B)) return false;
      state.from = A; state.to = B;
      if (q.get("m")) { state.whenDay = Math.min(1, +q.get("d") || 0); state.when = +q.get("m"); state.arriveBy = q.get("a") ? +q.get("m") : null; }
      history.replaceState(null, "", location.pathname); return true;
    } catch (e) { return false; }
  }

  // station details for map popups
  const NOTABLE = /hospital|park|school|college|place of worship|attraction|hotel|station|centre|mall|museum|temple|stadium|university/i;
  function stationInfoHtml(sid) {
    const s = stopById[sid]; if (!s || s.mode !== "metro") return "";
    const t = LX(), lines = METRO.filter((r) => r.stops.includes(sid)).map((r) => `<span class="lnb" style="background:var(--${r.id})">${esc(rname(r))}</span>`).join(" ");
    const here = [];
    D.landmarks.forEach((l) => { const d = R.km(s, l) * 1000; if (d < 700) here.push([d, nm(l)]); });
    PLACES.forEach((p) => { if (!NOTABLE.test(p.type)) return; if (Math.abs(p.lat - s.lat) > 0.006 || Math.abs(p.lon - s.lon) > 0.007) return; const d = R.km(s, p) * 1000; if (d < 500) here.push([d, p.name]); });
    const seen = new Set(), names = here.sort((x, y) => x[0] - y[0]).filter((x) => { const k = String(x[1]).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 5).map((x) => esc(x[1]) + " (" + Math.round(x[0] / 10) * 10 + " " + t.m + ")");
    return `<div class="nb">${lines}</div>${names.length ? `<div class="nb"><b>${esc(t.stNearby)}:</b> ${names.join(" · ")}</div>` : ""}`;
  }

  /* ---------- boot / hot-reload state ---------- */
  function save() { try { window.claude && window.claude.hot && window.claude.hot.snapshot(() => ({ lang: state.lang, from: state.from, to: state.to })); } catch (e) {} }
  function start(d) {
    d = d || {};
    try { state.lang = d.lang || localStorage.getItem("amd-lang") || "en"; } catch (e) { state.lang = d.lang || "en"; }
    if (!T[state.lang]) state.lang = "en";
    state.from = d.from || null; state.to = d.to || null;
    const shared = loadSharedTrip();
    applyTheme(); bindSettings(); window.addEventListener("load", applyTheme);
    setSheet("half", true); fitAll(); renderChrome();
    state.results = state.from && state.to ? runPlan() : []; if (state.results.length) { prepare(); ["foot", "bike", "car"].forEach((p) => road(p)); }
    if (shared) syncInputs();
    if (state.results.length) fitRoute();
    renderContent(); draw();
    let userMoved = false; map.on("dragstart zoomstart", () => { if (!settled) return; userMoved = true; });
    let settled = false;
    const refit = () => { map.invalidateSize(); if (!userMoved && !state.from && !state.to) fitAll(); };
    [60, 400, 1200].forEach((ms) => setTimeout(refit, ms)); setTimeout(() => { settled = true; }, 1500);
    window.addEventListener("load", refit);
    if (window.ResizeObserver) new ResizeObserver(() => { map.invalidateSize(); }).observe($("map"));
    setInterval(() => { if (!(state.from && state.to) && !state.assign && !document.hidden && !document.activeElement.closest(".search")) { const y = document.querySelector("#scroll").scrollTop; renderContent(); try { document.querySelector("#scroll").scrollTop = y; } catch (e) {} } }, 60000);
    setInterval(() => { if (isNowMode() && state.results.length && !document.hidden) { const y = document.querySelector("#scroll").scrollTop; prepare(); renderContent(); try { document.querySelector("#scroll").scrollTop = y; } catch (e) {} } }, 60000);
    maybeFirstRun();
    save();
  }
  const hot = window.claude && window.claude.hot;
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})();
