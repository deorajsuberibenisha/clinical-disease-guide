/* N-356 calculators: handdiffcalc, svtchildcalc, toecalc, wlchildcalc, hsmcalc. Sources on each page (hand surgery reviews, RCH/NHS paediatric SVT, lesser toe guidance, weight loss guides, paediatric splenomegaly reviews). */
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
    handdiffcalc(el, U) {
      build(el, U, "Hand difference tool", [["age", "Age (months)", "e.g. 1"]], [["post", "Extra little-finger-side digit"], ["stalk", "Narrow skin stalk, no bone"], ["pre", "Thumb duplication or small/absent thumb"], ["synd", "Joined fingers"], ["bone", "Bone or nail fusion (complex)"], ["other", "Heart murmur, other anomalies or dysmorphism"], ["fam", "Family history of same"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 216) return null;
        if (g("pre") || g("other")) L.push("Radial/syndromic features: echo, FBC (Fanconi/TAR), renal ultrasound, spine X-ray; genetics.");
        if (g("post")) L.push(g("stalk") ? "Narrow-stalked postaxial nubbin: can be removed early (excision preferred over tying to avoid neuroma)." : "Bony postaxial digit: hand surgeon — excision/reconstruction, often before age 3.");
        if (g("pre")) L.push("Thumb difference: hand surgeon — reconstruction typically 12–24 months.");
        if (g("synd")) L.push("Syndactyly: hand surgeon — release " + (g("bone") ? "earlier (complex/border digits)" : "around 12–24 months") + ".");
        if (g("fam") && g("post") && !g("other")) L.push("Familial isolated postaxial polydactyly: reassure about associations.");
        if (L.length === 0) L.push("Describe the difference (extra, joined, small or absent digits) to guide referral.");
        return L;
      });
    },
    svtchildcalc(el, U) {
      build(el, U, "Child SVT tool", [["age", "Age (years; 0 for infant)", "e.g. 0"], ["wt", "Weight (kg)", "e.g. 6"], ["hr", "Heart rate (bpm)", "e.g. 260"]], [["shock", "Poor perfusion, hypotension or reduced consciousness"], ["narrow", "Narrow QRS, regular, no P waves visible"], ["fever", "Fever, dehydration or pain"], ["broad", "Broad QRS"]], (v, g) => {
        const a = v("age"), w = v("wt"), h = v("hr"), L = [];
        if (!n(a) || a < 0 || a > 18 || !n(w) || w < 1 || w > 150 || !n(h) || h < 40 || h > 400) return null;
        if (g("broad")) { L.push("Broad complex tachycardia: treat as VT — senior/cardiology; cardioversion if unstable."); return L; }
        const svtRate = a < 1 ? h > 220 : h > 180;
        if (!svtRate || g("fever")) L.push("Rate/causes suggest sinus tachycardia possible: treat cause, check variability on monitor.");
        if (svtRate && g("narrow")) {
          if (g("shock")) L.push("Unstable SVT: synchronised cardioversion " + Math.round(w) + "–" + Math.round(2 * w) + " J (1–2 J/kg); adenosine only if IV access immediate.");
          else {
            L.push(a < 1 ? "Vagal: ice-cold water/bag to face for up to 10 s." : "Vagal: modified Valsalva (blow into syringe) or ice to face.");
            const d1 = Math.min(0.1 * w, 6).toFixed(2), d2 = Math.min(0.2 * w, 12).toFixed(2);
            L.push("Adenosine " + d1 + " mg rapid IV + flush; if no effect " + d2 + " mg (max 12 mg); continuous ECG.");
            if (a < 1) L.push("Avoid verapamil under 1 year.");
          }
          L.push("After conversion: 12-lead ECG for WPW; paediatric cardiology.");
        } else if (svtRate && !g("fever")) L.push("Rate in SVT range: get a 12-lead ECG now — narrow regular without P waves = SVT; broad = treat as VT.");
        return L;
      });
    },
    toecalc(el, U) {
      build(el, U, "Toe deformity tool", [["age", "Age (years)", "e.g. 3"]], [["pain", "Pain, blisters or nail problems"], ["shoe", "Difficulty with footwear"], ["prog", "Progressive clawing or high arch"], ["neuro", "Weakness, sensory change or back signs"], ["fifth", "Overlapping fifth toe"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 18) return null;
        if (g("prog") || g("neuro")) { L.push("Progressive clawing/cavus or neuro signs: neurological assessment (CMT, spinal) — refer."); return L; }
        const sym = g("pain") || g("shoe");
        if (sym && a >= 5) L.push("Symptomatic at " + a + " years: orthopaedic referral — " + (g("fifth") ? "soft-tissue correction for overlapping fifth toe." : "flexor tenotomy for curly toe."));
        else if (sym) L.push("Symptomatic but young: roomy shoes, padding; review after age 5.");
        else L.push("Asymptomatic: reassure — often improves; no taping or splinting needed.");
        return L;
      });
    },
    wlchildcalc(el, U) {
      build(el, U, "Child weight loss tool", [["prev", "Previous weight (kg)", "e.g. 50"], ["now", "Current weight (kg)", "e.g. 45"], ["hr", "Resting heart rate (bpm)", "e.g. 70"]], [["poly", "Thirst, polyuria or bedwetting"], ["restr", "Restricting food, body image concern"], ["gi", "Diarrhoea, abdominal pain, blood in stool"], ["mood", "Low mood or withdrawal"], ["sys", "Fever, night sweats, cough or nodes"], ["heat", "Tremor, heat intolerance, increased appetite"]], (v, g) => {
        const p = v("prev"), c = v("now"), h = v("hr"), L = [];
        if (!n(p) || p < 5 || p > 200 || !n(c) || c < 5 || c > 200 || !n(h) || h < 25 || h > 220) return null;
        const pct = (p - c) / p * 100;
        L.push("Weight change " + (-pct).toFixed(1) + "%" + (pct >= 5 ? " — significant." : "."));
        if (g("poly")) L.push("Polyuria/thirst: same-day glucose and ketones — new type 1 diabetes.");
        if (h < 50) L.push("HR " + h + ": bradycardia — urgent medical assessment (eating disorder risk).");
        if (g("restr")) L.push("Eating disorder features: specialist ED referral; lying/standing BP, ECG, electrolytes.");
        if (g("gi")) L.push("GI symptoms: coeliac serology, calprotectin, CRP — IBD/coeliac.");
        if (g("heat")) L.push("Hyperthyroid features: TFT.");
        if (g("sys")) L.push("Systemic features: CXR, TB tests, HIV, FBC/film (lymphoma/leukaemia).");
        if (g("mood")) L.push("Mood: HEADSS, depression screen.");
        if (pct >= 5 && L.length === 1) L.push("No pointer: FBC, CRP, U&E, LFT, TSH, glucose, coeliac serology; plot centiles; psychosocial history.");
        return L;
      });
    },
    hsmcalc(el, U) {
      build(el, U, "Hepatosplenomegaly tool", [["hb", "Haemoglobin (g/L)", "e.g. 85"], ["plt", "Platelets (×10⁹/L)", "e.g. 150"], ["wbc", "White cells (×10⁹/L)", "e.g. 8"]], [["fever", "Fever"], ["travel", "Malaria/kala-azar area exposure"], ["jaund", "Jaundice, family history of anaemia"], ["blasts", "Blasts on film"], ["delay", "Developmental delay or bone pain"], ["ferr", "Ferritin very high (> 500)"], ["nodes", "Lymphadenopathy"]], (v, g) => {
        const hb = v("hb"), p = v("plt"), w = v("wbc"), L = [];
        if (!n(hb) || hb < 20 || hb > 220 || !n(p) || p < 0 || p > 2000 || !n(w) || w < 0 || w > 500) return null;
        const cyt = [hb < 100, p < 100, w < 4].filter(Boolean).length;
        if (g("blasts") || (cyt >= 2 && !g("travel"))) L.push("Blasts/multiple cytopenias: urgent haematology (leukaemia).");
        if (g("fever") && g("ferr") && cyt >= 2) L.push("Fever + cytopenias + high ferritin: consider HLH — triglycerides, fibrinogen, haematology.");
        if (g("travel") && g("fever")) L.push("Endemic exposure: malaria test; rK39 for kala-azar if prolonged fever.");
        if (g("jaund") || (hb < 100 && cyt === 1)) L.push("Haemolysis possible: reticulocytes, bilirubin, LDH, Hb electrophoresis, DAT.");
        if (g("delay")) L.push("Delay/bone pain: storage disorder — enzyme assays (Gaucher, Niemann-Pick), metabolic referral.");
        if (g("nodes") && g("fever")) L.push("Fever + nodes: EBV/CMV, TB, HIV; lymphoma if persistent.");
        if (L.length === 0) L.push("Start: FBC, film, retics, LFT, LDH, malaria test, abdominal ultrasound.");
        return L;
      });
    }
  });
})();
