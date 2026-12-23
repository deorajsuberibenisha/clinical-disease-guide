/* N-243 calculators: vmscalc, facecalc, handcalc, analcalc, amylipcalc. Sources on each page: NICE NG23; ACEi angioedema reviews; recalled references (hand, anal, amylase). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    vmscalc(el, U) {
      build(el, U, "Hot flushes", [["age", "Age (years)", "e.g. 51"]], [["male", "Male"], ["uterus", "Uterus present"], ["bc", "Breast cancer / oestrogen-sensitive cancer"], ["vte", "Previous VTE, BMI > 30 or migraine with aura"], ["tamox", "On tamoxifen"], ["fever", "Fever, weight loss, night sweats with lymph nodes"], ["diarr", "Flushing with diarrhoea/wheeze"], ["palp", "Episodic headache, palpitations, hypertension"], ["thyroid", "Tremor, weight loss, heat intolerance"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 16 || a > 100) return null;
        if (g("fever")) L.push("Red flags: investigate infection (TB), lymphoma — FBC, CRP, CXR.");
        if (g("diarr")) L.push("Consider carcinoid: urine 5-HIAA / chromogranin.");
        if (g("palp")) L.push("Consider phaeochromocytoma: plasma metanephrines.");
        if (g("thyroid")) L.push("Check TFT (hyperthyroidism).");
        if (g("male")) { L.push("Flushing in men: drugs (androgen deprivation), thyroid, carcinoid, infection — investigate."); return L; }
        if (a < 40) L.push("Under 40: FSH × 2 (4–6 weeks apart) for premature ovarian insufficiency — HRT until natural menopause age.");
        else if (a < 45) L.push("Age 40–45: consider FSH if diagnosis uncertain.");
        else L.push("Over 45 with typical symptoms: clinical diagnosis — no FSH needed.");
        if (g("bc")) L.push("Breast cancer: avoid systemic HRT — " + (g("tamox") ? "venlafaxine or gabapentin (avoid paroxetine/fluoxetine with tamoxifen)." : "venlafaxine/SSRI, gabapentin, clonidine or fezolinetant; oncology advice."));
        else {
          L.push("HRT is most effective: " + (g("uterus") ? "oestrogen + progestogen." : "oestrogen alone (no uterus).") + (g("vte") ? " Use TRANSDERMAL oestrogen (lower VTE/stroke risk)." : " Transdermal or oral."));
          if (a >= 60) L.push("Age ≥ 60: individualise — higher baseline risks; lowest effective dose, transdermal preferred.");
        }
        L.push("Also offer menopause-specific CBT and lifestyle measures; review at 3 months.");
        return L;
      });
    },
    facecalc(el, U) {
      build(el, U, "Facial swelling", [["age", "Age (years)", "e.g. 58"], ["hrs", "Hours since onset", "e.g. 6"]], [["airway", "Tongue/floor of mouth swelling, stridor, drooling, hoarse voice"], ["urt", "Urticaria or itch"], ["anaph", "Hypotension, wheeze or vomiting after trigger"], ["acei", "On ACE inhibitor (e.g. enalapril)"], ["fam", "Family history / recurrent abdominal pain attacks"], ["dental", "Dental pain, trismus, fever"], ["eye", "Proptosis, painful eye movements or reduced vision"], ["parotid", "Swelling over angle of jaw"], ["morning", "Periorbital swelling, frothy urine"], ["neckveins", "Distended neck veins, arm swelling, facial plethora"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(h) || h < 0 || h > 5000) return null;
        if (g("airway")) L.push("AIRWAY THREAT: senior anaesthetic/ENT help now; prepare difficult airway; do not leave unattended.");
        if (g("anaph")) L.push("ANAPHYLAXIS: IM adrenaline 0.5 mg (repeat every 5 min), oxygen, fluids, then antihistamine/steroid.");
        if (g("urt") && !g("anaph")) L.push("Histaminergic angioedema: non-sedating antihistamine, short prednisolone; identify trigger.");
        if (!g("urt")) {
          if (g("acei")) L.push("Bradykinin (ACE inhibitor) angioedema: stop ACE inhibitor permanently; antihistamine/adrenaline unlikely to help; airway monitoring; icatibant/FFP if severe and available.");
          if (g("fam")) L.push("Possible hereditary angioedema: C4, C1-INH level/function; C1-INH concentrate or icatibant for attacks; immunology.");
          if (!g("acei") && !g("fam") && !g("dental") && !g("eye") && !g("parotid") && !g("morning") && !g("neckveins")) L.push("Angioedema without urticaria: check C4 (acquired C1-INH deficiency, lymphoma) and drug history (NSAIDs, gliptins).");
        }
        if (g("dental")) L.push("Dental infection: if floor of mouth involved = Ludwig angina — IV antibiotics, airway, surgical drainage; else antibiotics and dental drainage.");
        if (g("eye")) L.push("Orbital cellulitis: EMERGENCY — IV antibiotics, CT orbits, ophthalmology/ENT.");
        if (g("parotid")) L.push("Parotitis: mumps (vaccination history) or bacterial (hydrate, antibiotics, sialagogues).");
        if (g("morning")) L.push("Generalised oedema: urinalysis/PCR (nephrotic), albumin, TFT.");
        if (g("neckveins")) L.push("SVC obstruction: CXR/CT chest — malignancy likely; oncology emergency.");
        return L;
      });
    },
    handcalc(el, U) {
      build(el, U, "Hand and wrist pain", [["age", "Age (years)", "e.g. 55"], ["stiff", "Morning stiffness (minutes)", "e.g. 15"]], [["dip", "DIP/PIP bony nodes or thumb-base pain"], ["mcp", "MCP/wrist swelling, positive squeeze test"], ["nails", "Psoriasis/nail pits, sausage digit"], ["radial", "Radial wrist pain, positive Finkelstein"], ["lock", "Finger catching/locking"], ["night", "Night tingling thumb–middle finger, shaking relieves"], ["ulnar", "Tingling ring/little finger"], ["colour", "White–blue–red colour change in cold"], ["fall", "Fall on outstretched hand, snuffbox tender"], ["sheath", "Swollen finger, pain on passive extension, fever"], ["burn", "Burning pain, swelling, colour change after injury"]], (v, g) => {
        const a = v("age"), s = v("stiff"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(s) || s < 0 || s > 1440) return null;
        if (g("sheath")) L.push("Flexor tenosynovitis (Kanavel): EMERGENCY — IV antibiotics, hand surgery.");
        if (g("fall")) L.push("Suspected scaphoid fracture: immobilise in splint; X-ray scaphoid views; MRI/repeat imaging if normal.");
        if (g("mcp") || (s >= 30 && !g("dip"))) L.push("Inflammatory (RA pattern): CRP/ESR, RF, anti-CCP, X-rays — refer rheumatology early.");
        if (g("nails")) L.push("Psoriatic arthritis pattern: rheumatology.");
        if (g("dip") && !g("mcp")) L.push("Hand osteoarthritis: education, exercises, topical NSAID, thumb-base splint.");
        if (g("radial")) L.push("De Quervain tenosynovitis: thumb spica splint, NSAID, steroid injection.");
        if (g("lock")) L.push("Trigger finger: steroid injection; surgical release if recurrent.");
        if (g("night")) L.push("Carpal tunnel syndrome: night wrist splint, steroid injection; NCS and release if persistent/weakness/wasting. Check glucose, TFT, pregnancy.");
        if (g("ulnar")) L.push("Ulnar neuropathy (elbow/wrist): avoid elbow leaning; NCS if persistent.");
        if (g("colour")) L.push("Raynaud phenomenon: keep warm; nifedipine if severe; ANA/capillaroscopy if secondary features.");
        if (g("burn")) L.push("Possible CRPS: early physiotherapy, analgesia, specialist pain input.");
        if (L.length === 0) L.push("Localise: joint, tendon, nerve or vascular — examine and X-ray as needed.");
        return L;
      });
    },
    analcalc(el, U) {
      build(el, U, "Anal pain", [["age", "Age (years)", "e.g. 34"], ["hrs", "Hours since onset", "e.g. 48"]], [["defec", "Pain on/after defecation with bright blood"], ["lateral", "Fissure not in midline / multiple"], ["lump", "Sudden painful bluish perianal lump"], ["throb", "Constant throbbing pain, swelling"], ["fever", "Fever"], ["brief", "Sudden severe pain lasting seconds–minutes, normal exam"], ["ache", "Dull ache ≥ 20 min, tender puborectalis"], ["ulcer", "Ulcers, discharge, receptive anal sex"], ["red", "Persistent pain with mass, weight loss or change in bleeding"], ["cleft", "Natal cleft swelling"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(h) || h < 0 || h > 50000) return null;
        if (g("throb") || (g("fever") && !g("ulcer"))) L.push("Perianal abscess likely: urgent incision and drainage (antibiotics alone insufficient); consider fistula later.");
        if (g("cleft")) L.push("Pilonidal abscess: incision and drainage.");
        if (g("lump")) L.push("Thrombosed external haemorrhoid: " + (h <= 72 ? "excision under local anaesthetic (within ~72 h) or conservative." : "conservative — analgesia, stool softeners, sitz baths (resolves over 1–2 weeks)."));
        if (g("defec")) L.push(g("lateral") ? "Atypical fissure: investigate Crohn, HIV, syphilis, TB, cancer — EUA/biopsy." : "Anal fissure: fibre, fluids, lactulose, sitz baths, topical diltiazem 2% or GTN 0.4% for 6–8 weeks; botulinum/sphincterotomy if chronic.");
        if (g("ulcer")) L.push("STI/proctitis: HSV PCR, syphilis serology, NAAT (gonorrhoea, chlamydia/LGV), HIV test.");
        if (g("brief")) L.push("Proctalgia fugax: reassurance; salbutamol inhaler at onset may help.");
        if (g("ache")) L.push("Levator ani syndrome: biofeedback, pelvic floor physiotherapy, warm baths.");
        if (g("red") || a >= 50 && g("defec")) L.push("Red flags/age: examination under anaesthesia or proctoscopy and lower GI investigation (exclude anal/rectal cancer).");
        if (L.length === 0) L.push("Gentle inspection first; classify by timing, lump and fever.");
        return L;
      });
    },
    amylipcalc(el, U) {
      build(el, U, "Raised amylase or lipase", [["val", "Amylase or lipase result (U/L)", "e.g. 450"], ["uln", "Upper limit of normal (U/L)", "e.g. 100"], ["egfr", "eGFR (mL/min, optional)", "e.g. 75"]], [["lipase", "Result is lipase (not amylase)"], ["pain", "Typical epigastric pain radiating to back"], ["periton", "Rigid abdomen / peritonism / shock"], ["dka", "DKA present"], ["parotid", "Parotid swelling"], ["preg", "Possible pregnancy with pain/bleeding"], ["well", "Asymptomatic, persistently raised"], ["urine", "Urine amylase low (if measured)"]], (v, g) => {
        const x = v("val"), u = v("uln"), e = v("egfr"), L = [];
        if (!n(x) || x < 0 || x > 100000 || !n(u) || u < 5 || u > 2000 || (n(e) && (e < 1 || e > 200))) return null;
        const r = x / u, nm = g("lipase") ? "Lipase" : "Amylase";
        L.push(nm + " " + r.toFixed(1) + " × ULN.");
        if (g("periton")) L.push("Peritonism/shock: exclude perforation, ischaemia, obstruction — erect CXR, CT, surgical review.");
        if (g("preg")) L.push("Pregnancy test — exclude ruptured ectopic.");
        if (r >= 3 && g("pain")) L.push("ACUTE PANCREATITIS (revised Atlanta). Severity by organ failure/BISAP, not enzyme level; ultrasound for gallstones; calcium, triglycerides, alcohol history; IV fluids, analgesia, early feeding.");
        else if (r >= 3) L.push("≥ 3 × ULN without typical pain: imaging (CT) to confirm or find alternative cause.");
        else L.push("< 3 × ULN: non-diagnostic — consider other abdominal causes, CKD, salivary disease, DKA, drugs.");
        if (g("dka")) L.push("DKA can raise amylase/lipase without pancreatitis — image only if pain persists after DKA correction.");
        if (n(e) && e < 30) L.push("eGFR " + e + ": reduced clearance raises enzymes (usually < 3 × ULN).");
        if (g("parotid") && !g("lipase")) L.push("Salivary source likely (parotitis/mumps) — lipase normal supports this.");
        if (g("well")) L.push(g("urine") && !g("lipase") ? "High serum with low urine amylase: MACROAMYLASAEMIA — benign, no further imaging." : "Persistent asymptomatic rise: urine amylase/ACCR (< 1% = macroamylasaemia), renal function; avoid repeated imaging.");
        return L;
      });
    }
  });
})();
