/* Approximate Gujarati / Hindi spellings for English place names (machine transliteration).
   A dictionary of common words (written in Devanagari; Gujarati is derived by Unicode block shift)
   plus simple phonetic rules for the rest. Spellings can be imperfect, so they are shown for convenience only. */
(function (root) {
  const D = {
    society: "सोसायटी", road: "रोड", gam: "गाम", mandir: "मंदिर", park: "पार्क", cross: "क्रॉस", farm: "फार्म", school: "स्कूल", bunglows: "बंगलोज़", bungalows: "बंगलोज़", residency: "रेसिडेंसी",
    station: "स्टेशन", chowk: "चौक", hospital: "हॉस्पिटल", circle: "सर्कल", mahadev: "महादेव", patiya: "पाटिया", rasta: "रास्ता", nagar: "नगर", approach: "अप्रोच", char: "चार", railway: "रेलवे",
    complex: "कॉम्प्लेक्स", colony: "कॉलोनी", ring: "रिंग", apartment: "अपार्टमेंट", mills: "मिल्स", mill: "मिल", vidyalay: "विद्यालय", vidhyalay: "विद्यालय", office: "ऑफिस", darwaja: "दरवाजा", stand: "स्टैंड",
    college: "कॉलेज", ashram: "आश्रम", estate: "एस्टेट", house: "हाउस", city: "सिटी", industrial: "इंडस्ट्रियल", swaminarayan: "स्वामीनारायण", party: "पार्टी", plot: "प्लॉट", patel: "पटेल", new: "न्यू",
    hall: "हॉल", police: "पुलिस", industries: "इंडस्ट्रीज़", industry: "इंडस्ट्री", talav: "तलाव", talavdi: "तलावडी", chokdi: "चોકડી", municipal: "म्युनिसिपल", crossroad: "क्रॉसरोड", crossroads: "क्रॉसरोड", chali: "चाली",
    gujarat: "गुजरात", metro: "मेट्रो", flats: "फ्लैट्स", flat: "फ्लैट", high: "हाई", shri: "श्री", shree: "श्री", tower: "टावर", tenament: "टेनामेंट", tenaments: "टेनामेंट्स", dham: "धाम", naroda: "नरोडा", quarters: "क्वार्टर्स",
    bhavan: "भवन", club: "क्लब", vatva: "वटवा", hotel: "होटल", jain: "जैन", crossing: "क्रॉसिंग", matanu: "माताનુं", ni: "नी", nu: "नु", kuvo: "कुवो", corner: "कॉर्नर", sardar: "सरदार", bridge: "ब्रिज", khodiyar: "खोडियार",
    odhav: "ओढव", housing: "हाउसिंग", sanand: "साणंद", kendra: "केंद्र", gate: "गेट", homes: "होम्स", motors: "मोटर्स", shyam: "श्याम", cinema: "सिनेमा", bopal: "बोपल", sarkhej: "सरखेज", bazar: "बाज़ार", shrinath: "श्रीनाथ",
    krushna: "कृष्णा", krishna: "कृष्णा", university: "यूनिवर्सिटी", market: "मार्केट", nikol: "निकोल", township: "टाउनशिप", mata: "माता", gokul: "गोकुल", ltd: "लिमिटेड", ganesh: "गणेश", telephone: "टेलीफोन", vadaj: "वाडज",
    sarkari: "सरकारी", canal: "कैनाल", heights: "हाइट्स", plaza: "प्लाज़ा", kalol: "कलोल", indiranagar: "इंदिरानगर", highway: "हाईवे", brts: "बीआरटीएस", garden: "गार्डन", sola: "सोला", bakrol: "बाकरोल", arvind: "अरविंद",
    overbridge: "ओवरब्रिज", maruti: "मारुति", vihar: "विहार", shakti: "शक्ति", chandkheda: "चांदखेड़ा", baliyadev: "बळियादेव", umiya: "उमिया", dr: "डॉ.", silver: "सिल्वर", gandhinagar: "गांधीनगर", maninagar: "मणिनगर", bus: "बस",
    sector: "सेक्टर", wadi: "वाडी", turning: "टर्निंग", radhe: "राधे", swagat: "स्वागत", sahajanand: "सहजानंद", ramol: "रामोल", gopal: "गोपाल", nilkanth: "नीलकंठ", nava: "नवा", avenue: "एवेन्यू", bapunagar: "बापूनगर",
    board: "बोर्ड", factory: "फैक्टरी", karnavati: "कर्णावती", vastral: "वस्त्राल", thaltej: "थलतेज", chowki: "चौकी", exchange: "एक्सचेंज", garnala: "गरनाळा", jay: "जय", ranip: "रानिप", power: "पावर", engg: "इंजीनियरिंग",
    juna: "जूना", vijay: "विजय", gandhi: "गांधी", workshop: "वर्कशॉप", kutir: "कुटीर", green: "ग्रीन", galaxy: "गैलेक्सी", villa: "विला", vallabh: "वल्लभ", vasahat: "वसाहत", grid: "ग्रिड", amba: "अंबा", derasar: "देरासर",
    vatika: "वाटिका", plant: "प्लांट", muktidham: "मुक्तिधाम", vad: "वड", sankul: "संकुल", nirma: "निरमा", narayan: "नारायण", prathamik: "प्राथमिक", no: "नं.", prakash: "प्रकाश", narol: "नरोल", anand: "आनंद", gota: "गोता",
    madhav: "माधव", centre: "सेंटर", center: "सेंटर", pharma: "फार्मा", vadsar: "वडसर", brt: "बीआरटी", kalupur: "कालुपुर", hanuman: "हनुमान", bharat: "भारत", somnath: "सोमनाथ", chakla: "चकला", limda: "लીમડા", lal: "लाल",
    rt: "आरटी", staff: "स्टाफ", vishwakarma: "विश्वकर्मा", ashok: "अशोक", fire: "फायर", press: "प्रेस", ram: "राम", bhavani: "भवानी", awas: "आवास", seva: "सेवा", kathwada: "कठवाडा", xaviers: "ज़ेवियर्स", government: "गवर्नमेंट",
    tanki: "टंकी", taanki: "टंकी", dev: "देव", siddhi: "सिद्धि", ware: "वेयर", bangla: "बंगला", royal: "रॉयल", suez: "स्वेज़", vrundavan: "वृंदावन", lat: "लैट", pvt: "प्रा.", viratnagar: "विराटनगर", dahegam: "दहेगाम",
    ramnagar: "रामनगर", ambedkar: "आंबेडकर", stadium: "स्टेडियम", institute: "इंस्टीट्यूट", ghuma: "घुमा", vas: "वास", bavla: "बावळा", gram: "ग्राम", naranpura: "नारणपुरा", international: "इंटरनेशनल", dharti: "धरती",
    ind: "इंड.", icon: "आइकन", panini: "पाणिनी", khatraj: "खातराज", sanathal: "सणथल", mall: "मॉल", sky: "स्काई", prem: "प्रेम", camp: "कैंप", aradhana: "आराधना", mangal: "मंगल", delhi: "दिल्ली", tax: "टैक्स",
    usmanpura: "उस्मानपुरा", sabarmati: "साबरमती", prerna: "प्रेरणा", swastik: "स्वस्तिक", roza: "रोज़ा", memco: "मेमको", shahibag: "शाहीबाग", underbridge: "अंडरब्रिज", tulsi: "तुलसी", shukan: "शुकन", ashwamegh: "अश्वमेध",
    arcade: "आर्केड", shivshakti: "शिवशक्ति", adalaj: "अडालज", asarwa: "असारवा", chandola: "चंडोला", jamalpur: "जमालपुर", pirana: "पिराणा", bombay: "बॉम्बे", post: "पोस्ट", vasna: "वासणा", bhaththa: "भट्ठा", mahalakshmi: "महालक्ष्मी",
    baug: "बाग", smruti: "स्मृति", isanpur: "इसनपुर", jawahar: "जवाहर", eye: "आई", vidya: "विद्या", india: "इंडिया", thakkarnagar: "ठक्करनगर", margha: "मार्ग", sanskar: "संस्कार", and: "एंड", nirman: "निर्माण", sattadhar: "सत्ताधार",
    ramdev: "रामदेव", khodiyarnagar: "खोडियारनगर", chandlodiya: "चांदलोडिया", science: "साइंस", panjarapol: "पांजरापोळ", zydus: "ज़ाइडस", parijat: "पारिजात", ayodhya: "अयोध्या", nirant: "निरांत", kanbha: "कणभा", ambe: "अंबे",
    gayatri: "गायत्री", kiran: "किरण", vijaynagar: "विजयनगर", parisar: "परिसर", bhavda: "भावडा", flora: "फ्लोरा", vinobabhavenagar: "विनोबाभावेनगर", saibaba: "साईबाबा", jivraj: "जीवराज", cadila: "कैडिला", chanakyapuri: "चाणक्यपुरी",
    square: "स्क्वायर", vibhag: "विभाग", sharda: "शारदा", gidc: "जीआईडीसी", steel: "स्टील", dantali: "दंताली", moti: "मोती", satva: "सत्व", shilaj: "शीलज", prime: "प्राइम", santej: "सांतेज", vamaj: "वामज", sardarnagar: "सरदारनगर",
    dairy: "डेयरी", gurukul: "गुरुकुल", koba: "कोबा", mandal: "मंडल", bag: "बाग", bhuvan: "भुवन", tollnaka: "टोलनाका", bhulabhai: "भुलाभाई", astodiya: "अस्तोडिया", shahpur: "शाहपुर", vidyapith: "विद्यापीठ", depo: "डिपो", depot: "डिपो",
    rajendra: "राजेंद्र", narmada: "नर्मदा", akshardham: "अक्षरधाम", commerce: "कॉमर्स", hostel: "हॉस्टल", nagari: "नगरी", town: "टाउन", raipur: "रायपुर", sarangpur: "सारंगपुर", nutan: "नूतन", chal: "चाल", krushnanagar: "कृष्णानगर",
    campus: "कैंपस", chaitanya: "चैतन्य", sai: "साईं", tirthbhumi: "तीर्थभूमि", prerana: "प्रेरणा", saurashtra: "सौराष्ट्र", ahmedabad: "अहमदाबाद", meldi: "मेलडी", works: "वर्क्स", chiloda: "चिलोडा", radha: "राधा", chandralok: "चंद्रलोक",
    gruh: "गृह", rabari: "रबारी", textile: "टेक्सटाइल", textiles: "टेक्सटाइल्स", gomtipur: "गोमतीपुर", sukhramnagar: "सुखरामनगर", pani: "पानी", cotton: "कॉटन", kankariya: "कांकरिया", kankaria: "कांकरिया", hirabhai: "हीराभाई",
    shriram: "श्रीराम", jivan: "जीवन", satsang: "सत्संग", koteshwar: "कोटेश्वर", sangath: "संगठ", sneh: "स्नेह", motera: "मोटेरा", shrushti: "सृष्टि", sakar: "साकार", auto: "ऑटो", zundal: "झुंडाल", central: "सेंट्रल", corporation: "कॉर्पोरेशन",
    trimandir: "त्रिमंदिर", garnalu: "गरनाळू", naka: "नाका", ghanti: "घंटी", rameshwar: "रामेश्वर", saijpur: "सैजपुर", arjun: "अर्जुन", octroi: "ऑक्ट्रॉय", octroinaka: "ऑक्ट्रॉयनाका", karai: "करई", the: "द", river: "रिवर", shivam: "शिवम",
    dani: "दानी", transport: "ट्रांसपोर्ट", anjali: "अंजलि", bhairavnath: "भैरवनाथ", paldi: "पालडी", miroli: "मिरोली", kadva: "कडवा", jetalpur: "जेतलपुर", shastri: "शास्त्री", vinzol: "विंझोल", hathijan: "हाथीजण", wanch: "वांच", anmol: "अनमोल",
    nenpur: "नेनपुर", jalaram: "जलाराम", sitarambapa: "सीताराम बापा", kashi: "काशी", zonal: "ज़ोनल", vinayak: "विनायक", paras: "पारस", dastan: "दस्तान", pardhol: "पारधोल", vahelal: "वहेलाल", navi: "नवी", bhagol: "भागोळ", kush: "कुश",
    vimal: "विमल", vraj: "व्रज", radhaswami: "राधास्वामी", karoli: "करोली", ranasan: "राणासण", shyamal: "श्यामल", devbhumi: "देवभूमि", tiles: "टाइल्स", abad: "आबाद", lake: "लेक", purushottamnagar: "पुरुषोत्तमनगर", shilp: "शिल्प",
    ankur: "अंकुर", junction: "जंक्शन", ghodasar: "घोडासर", court: "कोर्ट", kuva: "कुवा", lambha: "लांभा", indira: "इंदिरा", anaj: "अनाज", raj: "राज", tilak: "तिलक", panchvati: "पंचवटी", bhagwat: "भागवत", ramji: "रामजी", oganaj: "ओगणज",
    of: "ऑफ", star: "स्टार", jodhpur: "जोधपुर", iskon: "इस्कॉन", ambli: "आंबली", tubewell: "ट्यूबवेल", soham: "सोहम", spring: "स्प्रिंग", panchayat: "पंचायत", ghanshyam: "घनश्याम", chowkdi: "चोकडी", devdi: "देवडी", paints: "पेंट्स",
    surdhara: "सुरधारा", mahadevnagar: "महादेवनगर", way: "वे", pasunj: "पासुंज", radheshyam: "राधेश्याम", sanjay: "संजय", sahyog: "सहयोग", sarovar: "सरोवर", kamdar: "कामदार", nirnaynagar: "निर्णयनगर", shopping: "शॉपिंग",
    vivekanand: "विवेकानंद", vivekanandnagar: "विवेकानंदनगर", choki: "चौकी", satyam: "सत्यम", bhadaj: "भाडज", tirupati: "तिरुपति", status: "स्टेटस", gurukrupa: "गुरुकृपा", limited: "लिमिटेड", private: "प्राइवेट", surya: "सूर्या",
    sankalp: "संकल्प", shyamaprasad: "श्यामाप्रसाद", floor: "फ्लोर", samarpan: "समर्पण", yash: "यश", rajnagar: "राजनगर", vastrapur: "वस्त्रापुर", sarthi: "सारथी", vejalpur: "वेजलपुर", tragad: "त्रागड", aslali: "असलाली",
    lines: "लाइन्स", bareja: "बारेजा", bidaj: "बिदज", ramapir: "रामापीर", platinum: "प्लैटिनम", pol: "पोळ", sports: "स्पोर्ट्स", telav: "तेलाव", shela: "शेला", gyaspur: "ज्ञासपुर", airforce: "एयरफोर्स", ongc: "ओएनजीसी", gala: "गाला",
    passport: "पासपोर्ट", gujarati: "गुजराती", friend: "फ्रेंड", shaifali: "शैफाली", magnet: "मैग्नेट", impression: "इम्प्रेशन", tekara: "टेकरा", gulbai: "गुलबाई", natraj: "नटराज", nataraj: "नटराज", akhbarnagar: "अखबारनगर", digvijaynagar: "दिग्विजयनगर", jhansi: "झांसी", rani: "रानी", thol: "थोळ", saradar: "सरदार", nehrunagar: "नेहरूनगर", shopping: "शॉपिंग", vadodara: "वडोदरा", surat: "सूरत", rajkot: "राजकोट", maternity: "मैटरनिटी", home: "होम", petrol: "पेट्रोल", pump: "पंप", bank: "बैंक", temple: "मंदिर", masjid: "मस्जिद", church: "चर्च", gurudwara: "गुरुद्वारा", east: "ईस्ट", west: "वेस्ट",
    north: "नॉर्थ", south: "साउथ", line: "लाइन", blue: "ब्लू", red: "रेड", yellow: "येलो", violet: "वायलेट", airport: "एयरपोर्ट", bhavnagar: "भावनगर", paldi_: "पालडी", ellisbridge: "एलिसब्रिज", navrangpura: "नवरंगपुरा", satellite: "सैटेलाइट",
    ghatlodiya: "घाटलोडिया", memnagar: "मेमनगर", ognaj: "ओगणज", sg: "एसजी", ring_: "रिंग", ranakpur: "राणकपुर", sachin: "सचिन", aarti: "आरती", abhay: "अभय", anand_: "आनंद", kalyan: "कल्याण", bhatt: "भट्ट", ganga: "गंगा", jamuna: "जमुना",
    sarita: "सरिता", saraswati: "सरस्वती", lakshmi: "लक्ष्मी", laxmi: "लक्ष्मी", durga: "दुर्गा", vishnu: "विष्णु", shiv: "शिव", shiva: "शिव", jagannath: "जगन्नाथ", ambaji: "अंबाजी", bhatiyar: "भटियार", chamunda: "चामुंडा", mogal: "मोगल",
    one: "वन", two: "टू", first: "फर्स्ट", main: "मेन", gate_: "गेट", exit: "एक्ज़िट", entry: "एंट्री", parking: "पार्किंग", petrolpump: "पेट्रोल पंप", bunglow: "बंगलो", row: "रो", houses: "हाउसेज़", sociaty: "सोसायटी", soc: "सोसा."
  };
  const L = { a: "ए", b: "बी", c: "सी", d: "डी", e: "ई", f: "एफ", g: "जी", h: "एच", i: "आई", j: "जे", k: "के", l: "एल", m: "एम", n: "एन", o: "ओ", p: "पी", q: "क्यू", r: "आर", s: "एस", t: "टी", u: "यू", v: "वी", w: "डब्ल्यू", x: "एक्स", y: "वाई", z: "ज़ेड" };
  const C = { chh: "छ", ksh: "क्ष", shr: "श्र", sh: "श", ch: "च", kh: "ख", gh: "घ", jh: "झ", th: "थ", dh: "ध", ph: "फ", bh: "भ", k: "क", g: "ग", c: "क", j: "ज", t: "त", d: "द", n: "न", p: "प", b: "ब", m: "म", y: "य", r: "र", l: "ल", v: "व", w: "व", s: "स", h: "ह", f: "फ", z: "ज़", q: "क", x: "क्स" };
  const MV = { aa: "ा", ai: "ै", au: "ौ", ee: "ी", ii: "ी", oo: "ू", i: "ि", u: "ु", e: "े", o: "ो" };
  const IV = { aa: "आ", ai: "ऐ", au: "औ", ee: "ई", ii: "ई", oo: "ऊ", a: "अ", i: "इ", u: "उ", e: "ए", o: "ओ" };
  const isV = (ch) => "aeiou".indexOf(ch) >= 0;
  function rule(w) {
    w = w.replace(/ia/g, "iya").replace(/([bcdfgjklmnpqrstvwxz])\1+/g, "$1"); let i = 0, out = "", prevC = false; const n = w.length;
    const vow = () => { for (const k of ["aa", "ai", "au", "ee", "ii", "oo"]) if (w.startsWith(k, i)) return k; return isV(w[i]) ? w[i] : null; };
    while (i < n) {
      const v = vow();
      if (v) {
        if (prevC) {
          if (v === "a") { if (i === n - 1) out += "ा"; }          // word-final a is long; inner a is the inherent vowel
          else if (v === "i" && i === n - 1) out += "ी";
          else if (v === "u" && i === n - 1) out += "ू";
          else out += MV[v];
        } else out += IV[v];
        i += v.length; prevC = false; continue;
      }
      let key = null; for (const k of ["chh", "ksh", "shr", "sh", "ch", "kh", "gh", "jh", "th", "dh", "ph", "bh"]) if (w.startsWith(k, i)) { key = k; break; }
      if (!key) key = w[i];
      const dev = C[key]; if (!dev) { i++; continue; }
      const nextI = i + key.length, nx = w[nextI];
      // anusvara for n/m before another consonant (Gandhi, Mandir)
      if ((key === "n" || key === "m") && !prevC && out && nx && !isV(nx) && nx !== "y" && nx !== "h" && nx !== w[i]) { out += "ं"; i = nextI; prevC = false; continue; }
      if (prevC && (key === "r" || key === "y" || key === "sh" && false)) out += "्";   // conjuncts like tr, pr, ty; otherwise the inherent vowel is kept
      out += dev; i = nextI; prevC = true;
      if (nextI >= n) { /* final consonant, inherent a silent */ }
    }
    // a consonant directly followed by another consonant leaves a halant; remove a trailing one
    return out.replace(/्$/, "");
  }
  const cache = { hi: new Map(), gu: new Map() };
  const toGu = (s) => s.replace(/[\u0900-\u097F]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x180));
  function word(w, lang) {
    const lw = w.toLowerCase();
    if (/^\d+$/.test(w)) return w;
    let d = D[lw];
    if (!d) {
      if (w.length === 1) d = L[lw] || w;
      else if (/^[A-Z]{2,4}$/.test(w)) d = w.split("").map((c) => L[c.toLowerCase()] || c).join("");   // acronyms (GIDC, ONGC)
      else d = rule(lw);
    }
    return lang === "gu" ? toGu(d) : d;
  }
  function tr(name, lang) {
    if (!name || (lang !== "gu" && lang !== "hi") || /[\u0900-\u0DFF]/.test(name)) return name;
    const c = cache[lang]; if (c.has(name)) return c.get(name);
    const out = name.replace(/[A-Za-z]+/g, (w) => word(w, lang));
    c.set(name, out); return out;
  }
  const api = { tr, DICT_SIZE: Object.keys(D).length };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AMDTL = api;
})(typeof window !== "undefined" ? window : globalThis);
