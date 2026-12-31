/* N-392 calculators: ofxcalc, wascalc, rettcalc, orgacalc, btdcalc */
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
    ofxcalc(el, U) {
      build(el, U, "Orbital floor fracture", [["age", "Age (years)", "e.g. 25"], ["hr", "Heart rate (/min)", "e.g. 80"], ["eno", "Enophthalmos (mm, after swelling settles)", "e.g. 1"], ["days", "Days since injury", "e.g. 1"]], [["entrap", "Restricted eye movement / CT muscle entrapment"], ["ocr", "Nausea, vomiting or faintness with eye movement"], ["white", "White, quiet eye with little bruising"], ["dip", "Diplopia in primary or reading gaze"], ["big", "Floor defect over 50% on CT"], ["globe", "Reduced vision, RAPD or tense orbit"]], (v, g) => {
        const a = v("age"), h = v("hr"), e = v("eno"), d = v("days"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(h) || h < 20 || h > 250 || !n(e) || e < 0 || e > 15 || !n(d) || d < 0 || d > 3650) return null;
        if (g("globe")) L.push("Globe/optic nerve concern: urgent ophthalmology; tense orbit = canthotomy now.");
        const brady = h < (a < 12 ? 70 : 50);
        if (g("entrap") && (g("ocr") || brady || (a < 18 && g("white")))) { L.push("Entrapment with oculocardiac reflex" + (brady ? " (HR " + h + ")" : "") + " / white-eyed trapdoor: surgery within hours."); return L; }
        if (g("entrap")) L.push("Entrapment: urgent maxillofacial/oculoplastic review (within 24–48 h).");
        if (g("big")) L.push("Large floor defect: early repair often advised to prevent enophthalmos.");
        if (d >= 7 && (e > 2 || g("dip"))) L.push("After swelling: " + (e > 2 ? "enophthalmos " + e + " mm" : "persistent diplopia") + " — plan repair (usually within 2 weeks).");
        L.push("No nose blowing 2–3 weeks, ice, head up; antibiotic if sinus involved (practice varies).");
        if (d < 7 && !g("entrap")) L.push("Review at 7–14 days when swelling settles.");
        return L;
      });
    },
    wascalc(el, U) {
      build(el, U, "Wiskott–Aldrich assessment", [["wt", "Weight (kg)", "e.g. 8"], ["plt", "Platelets (×10⁹/L)", "e.g. 30"], ["mpv", "Mean platelet volume (fL)", "e.g. 5.5"]], [["male", "Boy"], ["ecz", "Eczema"], ["inf", "Recurrent infections"], ["bleed", "Active bleeding"], ["conf", "WAS confirmed (WASP/gene)"]], (v, g) => {
        const w = v("wt"), p = v("plt"), m = v("mpv"), L = [];
        if (!n(w) || w < 1 || w > 150 || !n(p) || p < 0 || p > 1500 || !n(m) || m < 2 || m > 20) return null;
        if (p < 150 && m < 7.5) L.push("Thrombocytopenia with small platelets (MPV " + m + " fL): " + (g("male") ? "suspect Wiskott–Aldrich/X-linked thrombocytopenia — WASP flow cytometry and WAS gene." : "small platelets — haematology review (WAS is rare in girls).") );
        else if (p < 150) L.push("Thrombocytopenia with normal/large platelets: ITP or other causes more likely.");
        if (g("bleed") && p < 50) L.push("Active bleeding: platelet transfusion (irradiated); avoid aspirin/NSAIDs/IM injections.");
        if (g("conf") || (g("male") && g("ecz") && g("inf") && m < 7.5)) {
          L.push("IVIG about " + Math.round(w * 0.4 * 10) / 10 + "–" + Math.round(w * 0.6 * 10) / 10 + " g every 3–4 weeks; co-trimoxazole PJP prophylaxis; no live vaccines.");
          L.push("Refer early for stem cell transplant (HLA typing of patient and siblings).");
        }
        if (!L.length) L.push("Platelets normal: WAS unlikely.");
        return L;
      });
    },
    rettcalc(el, U) {
      build(el, U, "Rett syndrome criteria (2010)", [["age", "Age (months)", "e.g. 30"], ["qtc", "QTc on ECG (ms, 0 if not done)", "e.g. 430"]], [["reg", "Regression then stabilisation"], ["hand", "Lost purposeful hand skills"], ["lang", "Lost spoken language"], ["gait", "Gait abnormality"], ["stereo", "Hand stereotypies"], ["excl", "Brain injury, metabolic disease, or abnormal first 6 months"], ["sz", "Seizures or spells"]], (v, g) => {
        const a = v("age"), q = v("qtc"), L = [];
        if (!n(a) || a < 1 || a > 900 || !n(q) || q < 0 || q > 700) return null;
        const main = ["hand", "lang", "gait", "stereo"].filter(k => g(k)).length;
        if (g("excl")) L.push("Exclusion criterion present: typical Rett unlikely — look for the other cause.");
        else if (g("reg") && main === 4) L.push("Meets criteria for typical Rett syndrome: MECP2 testing, multidisciplinary care.");
        else if (g("reg") && main >= 2) L.push("Possible atypical Rett (" + main + "/4 main criteria with regression): MECP2, CDKL5, FOXG1 testing.");
        else L.push("Rett criteria not met (" + main + "/4 main" + (g("reg") ? "" : ", no regression") + ").");
        if (q === 0) L.push("Do an ECG for QTc.");
        else if (q >= 450) L.push("QTc " + q + " ms prolonged: avoid QT-prolonging drugs, cardiology review.");
        if (g("sz")) L.push("Seizures/spells: video EEG to separate epileptic from non-epileptic events.");
        if (a >= 60 && !g("excl")) L.push("Check spine (scoliosis), bones (vitamin D), nutrition yearly.");
        return L;
      });
    },
    orgacalc(el, U) {
      build(el, U, "Organic acidaemia crisis", [["wt", "Weight (kg)", "e.g. 3.5"], ["nh3", "Ammonia (µmol/L)", "e.g. 180"], ["glu", "Glucose (mmol/L)", "e.g. 6"], ["ph", "pH", "e.g. 7.15"]], [["enceph", "Drowsy, coma or seizures"], ["mma", "Known/suspected MMA"], ["dial", "Dialysis available on site"]], (v, g) => {
        const w = v("wt"), a = v("nh3"), gl = v("glu"), p = v("ph"), L = [];
        if (!n(w) || w < 0.5 || w > 150 || !n(a) || a < 0 || a > 5000 || !n(gl) || gl < 0.5 || gl > 60 || !n(p) || p < 6.5 || p > 7.8) return null;
        const maint = w <= 10 ? w * 100 : w <= 20 ? 1000 + (w - 10) * 50 : 1500 + (w - 20) * 20, rate = Math.round(maint * 1.5 / 24 * 10) / 10;
        L.push("Stop protein; 10% glucose (with electrolytes) at about " + rate + " mL/h (1.5 × maintenance)" + (w <= 10 ? " ≈ " + Math.round(rate * 0.1 * 1000 / 60 / w * 10) / 10 + " mg/kg/min" : "") + ".");
        if (gl > 12) L.push("Glucose " + gl + ": start insulin infusion rather than reducing glucose.");
        if (gl < 3) L.push("Hypoglycaemia: 2 mL/kg 10% glucose bolus = " + Math.round(w * 2) + " mL, then infusion.");
        L.push("IV L-carnitine 100 mg/kg/day = " + Math.round(w * 100) + " mg/day; add IV lipid once stable.");
        if (p < 7.2) L.push("pH " + p + ": severe acidosis — PICU, consider bicarbonate per metabolic advice.");
        if (a >= 250 || (a >= 150 && g("enceph"))) L.push("Ammonia " + a + ": carglumic acid ± sodium benzoate; " + (g("dial") ? "start haemodialysis/haemofiltration." : "arrange urgent transfer for dialysis.") );
        else if (a > 100) L.push("Ammonia " + a + ": carglumic acid; recheck every 3–4 h.");
        if (g("mma")) L.push("MMA: hydroxocobalamin 1 mg IM daily (B12 responsiveness).");
        L.push("Call metabolic team; reintroduce protein within 24–48 h.");
        return L;
      });
    },
    btdcalc(el, U) {
      build(el, U, "Biotinidase deficiency", [["act", "Biotinidase activity (% of mean normal; 0 if not yet known)", "e.g. 5"], ["age", "Age (months)", "e.g. 4"]], [["sz", "Seizures/infantile spasms"], ["skin", "Periorificial rash or alopecia"], ["hear", "Hearing concern"], ["eye", "Poor vision/optic atrophy"], ["acid", "Lactic/metabolic acidosis"]], (v, g) => {
        const ac = v("act"), a = v("age"), L = [];
        if (!n(ac) || ac < 0 || ac > 200 || !n(a) || a < 0 || a > 600) return null;
        const sus = g("sz") || g("skin") || g("acid");
        if (ac === 0) L.push(sus ? "Suspected: send biotinidase activity and start oral biotin 5–10 mg daily now (do not wait)." : "Send serum biotinidase activity if clinical suspicion.");
        else if (ac < 10) L.push("Profound deficiency (" + ac + "%): lifelong oral biotin 5–10 mg daily; screen siblings; BTD gene testing.");
        else if (ac <= 30) L.push("Partial deficiency (" + ac + "%): biotin advised (lower dose acceptable); watch during illness.");
        else L.push("Activity " + ac + "%: not biotinidase deficiency" + (sus ? " — consider holocarboxylase synthetase deficiency, zinc deficiency." : "."));
        if (g("hear") || ac > 0 && ac < 10) L.push("Audiology now (hearing loss may not recover).");
        if (g("eye")) L.push("Ophthalmology: optic atrophy.");
        if (g("sz") && a < 24) L.push("Antiseizure drug while biotin acts; seizures often stop within hours.");
        return L;
      });
    }
  });
})();
