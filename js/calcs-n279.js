/* N-279 calculators: drcalc, cordcalc, paescalc, vestibcalc, subchoriocalc. Sources on each page (DRA reviews/EHS 2021, cord abnormality literature, PAES reviews, NICE CKS boils, NICE NG126/PRISM). */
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
    drcalc(el, U) {
      build(el, U, "Diastasis recti assessment", [["ird", "Inter-rectus distance above umbilicus (cm, ultrasound/calipers)", "e.g. 2.8"], ["wk", "Weeks since birth (0 if not postpartum)", "e.g. 10"]], [["hernia", "Discrete lump/cough impulse/painful bulge (possible hernia)"], ["sympt", "Bothersome symptoms (back pain, function, cosmesis)"], ["family", "Family complete (no further pregnancies planned)"]], (v, g) => {
        const d = v("ird"), w = v("wk"), L = [];
        if (!n(d) || d < 0 || d > 20 || !n(w) || w < 0 || w > 1000) return null;
        const sev = d <= 2.2 ? "within commonly used normal limits (≤ 2.2 cm)" : d <= 3 ? "mild" : d <= 5 ? "moderate" : "severe";
        L.push("IRD " + d + " cm: " + sev + " (no consensus cut-off; ~1.5–2.2 cm used).");
        if (g("hernia")) L.push("Possible coexisting umbilical/epigastric hernia — ultrasound and surgical review.");
        if (d > 2.2) {
          if (w > 0 && w < 8) L.push("Early postpartum (" + w + " wk): much natural recovery in first 8 weeks — education, gentle core/pelvic floor work, review.");
          else L.push("Physiotherapy: transversus abdominis and pelvic floor training, graded return to activity; reassess in 3 months.");
          if (w >= 26 && g("sympt")) L.push(g("family") ? "Persistent symptomatic diastasis ≥ 6 months: consider surgical opinion (plication) after adequate physiotherapy (≥ 6–12 months)." : "Persistent but further pregnancies planned: continue physiotherapy; defer surgery.");
        } else L.push("No treatment needed beyond general exercise advice.");
        return L;
      });
    },
    cordcalc(el, U) {
      build(el, U, "Umbilical cord abnormality helper", [["ga", "Gestational age (weeks)", "e.g. 20"]], [["sua", "Single umbilical artery"], ["other", "Other structural anomaly or soft markers"], ["velam", "Velamentous insertion"], ["marg", "Marginal insertion"], ["lowpl", "Low-lying placenta / insertion near cervix"], ["cyst", "Persistent cord cyst"], ["twins", "Multiple pregnancy / IVF"], ["fgr", "EFW < 10th centile"]], (v, g) => {
        const ga = v("ga"), L = [];
        if (!n(ga) || ga < 10 || ga > 42) return null;
        if (g("sua")) L.push(g("other") || g("cyst") ? "SUA with other anomalies: detailed scan, fetal echocardiography, offer diagnostic testing (microarray) — trisomy 18 risk." : "Isolated SUA: usually benign; confirm no other anomalies (heart, kidneys); consider third-trimester growth scans.");
        else if (g("cyst")) L.push("Persistent cord cyst: detailed scan; offer diagnostic testing if other anomalies.");
        if (g("velam")) L.push("Velamentous insertion: TVS colour Doppler to exclude vasa praevia" + (g("lowpl") ? " (high risk with low-lying placenta)" : "") + "; growth surveillance.");
        else if (g("marg")) L.push("Marginal insertion: usually benign; consider growth scan.");
        if (g("twins") && (g("velam") || g("marg"))) L.push("Twins/IVF: abnormal insertion more common; monitor growth discordance.");
        if (g("fgr")) L.push("FGR: umbilical artery Doppler, serial growth per FGR pathway.");
        if (!L.length) L.push("No cord abnormality ticked — routine care; delayed cord clamping ≥ 1 min at birth.");
        return L;
      });
    },
    paescalc(el, U) {
      build(el, U, "PAES suspicion tool", [["age", "Age (years)", "e.g. 24"], ["abi", "Resting ABI", "e.g. 1.1"], ["abip", "ABI with active plantarflexion", "e.g. 0.7"]], [["exert", "Exertional calf/foot pain or paraesthesia"], ["risk", "Atherosclerotic risk factors (smoking, diabetes, age > 50)"], ["cecs", "Raised compartment pressures"], ["pulse", "Pulse loss with plantarflexion/dorsiflexion"], ["acute", "Acute cold, pale, painful foot"]], (v, g) => {
        const a = v("age"), r = v("abi"), p = v("abip"), L = [];
        if (!n(a) || a < 10 || a > 90 || !n(r) || r < 0.1 || r > 2 || !n(p) || p < 0 || p > 2) return null;
        if (g("acute")) { L.push("ACUTE LIMB ISCHAEMIA: emergency vascular referral (thrombolysis/thrombectomy, then release)."); return L; }
        let s = 0;
        if (a < 40) s++; if (g("exert")) s++; if (!g("risk")) s++; if (g("pulse")) s++;
        const drop = r > 0 ? (r - p) / r : 0;
        if (drop >= 0.2) s++;
        L.push("Provocative ABI drop " + Math.round(drop * 100) + "%" + (drop >= 0.2 ? " (significant)." : "."));
        if (r < 0.9) L.push("Resting ABI < 0.9: fixed arterial lesion — urgent vascular imaging (damage/occlusion).");
        if (g("cecs")) L.push("Raised compartment pressures favour CECS (may coexist).");
        L.push(s >= 4 ? "HIGH suspicion of PAES: provocative duplex + CTA/MRA (dynamic), vascular surgery referral for release." : s >= 2 ? "POSSIBLE PAES: provocative duplex; remember up to ~50% of normal people compress — confirm with anatomical imaging." : "Low suspicion: consider CECS, MTSS, stress fracture, atherosclerosis.");
        return L;
      });
    },
    vestibcalc(el, U) {
      build(el, U, "Nasal vestibulitis helper", [["temp", "Temperature (°C)", "e.g. 37.2"], ["days", "Duration (days)", "e.g. 3"]], [["boil", "Pustule/boil (furuncle)"], ["cell", "Spreading redness to tip/upper lip/cheek"], ["eye", "Eye swelling, proptosis, double vision or painful eye movements"], ["head", "Severe headache, confusion or cranial nerve signs"], ["septal", "Septal swelling/blocked nose with fluctuance"], ["mrsa", "MRSA risk/previous MRSA"], ["recur", "Recurrent episodes"], ["dm", "Diabetes or immunosuppression"]], (v, g) => {
        const t = v("temp"), d = v("days"), L = [];
        if (!n(t) || t < 34 || t > 43 || !n(d) || d < 0 || d > 365) return null;
        if (g("eye") || g("head")) { L.push("RED FLAGS: possible orbital cellulitis or cavernous sinus thrombosis — admit, IV antibiotics, urgent CT/MRI with venography, ENT/ophthalmology."); return L; }
        if (g("septal")) L.push("Possible septal abscess/haematoma — same-day ENT for drainage.");
        if (t >= 38 || (g("cell") && g("dm"))) L.push("Systemic features" + (t >= 38 ? " (T " + t + ")" : "") + ": consider admission and IV antibiotics.");
        if (g("boil") || g("cell")) L.push("Oral anti-staphylococcal antibiotic 5–10 days (flucloxacillin/cefalexin or co-amoxiclav" + (g("mrsa") ? "; MRSA risk → doxycycline or co-trimoxazole" : "") + "), warm compresses, analgesia; do NOT squeeze.");
        else L.push("Superficial vestibulitis: warm compresses, topical mupirocin or fusidic acid 2–3×/day for 5–7 days; stop picking/plucking.");
        if (g("recur")) L.push("Recurrent: swab, decolonisation (nasal mupirocin + chlorhexidine wash), check glucose, treat rhinitis.");
        if (d > 21) L.push("Non-healing > 3 weeks: consider biopsy (carcinoma, granulomatous disease).");
        return L;
      });
    },
    subchoriocalc(el, U) {
      build(el, U, "Subchorionic haematoma tool", [["ga", "Gestational age (weeks)", "e.g. 8"], ["pct", "Haematoma size (% of gestational sac)", "e.g. 30"], ["age", "Maternal age (years)", "e.g. 30"]], [["fh", "Fetal heartbeat seen (live intrauterine pregnancy)"], ["heavy", "Heavy bleeding, clots, or haemodynamic compromise"], ["prev", "Previous miscarriage"], ["rhneg", "RhD-negative"], ["pain", "Significant pain"]], (v, g) => {
        const ga = v("ga"), p = v("pct"), a = v("age"), L = [];
        if (!n(ga) || ga < 4 || ga > 24 || !n(p) || p < 0 || p > 100 || !n(a) || a < 12 || a > 60) return null;
        if (g("heavy")) L.push("HEAVY BLEEDING/compromise: urgent assessment, IV access, Hb, group and save; gynaecology review.");
        if (!g("fh")) L.push("No fetal heartbeat confirmed: follow PUL/miscarriage pathway (repeat scan, hCG; exclude ectopic).");
        const size = p > 50 ? "large" : p >= 20 ? "moderate" : "small";
        let risk = (size === "large" ? 2 : size === "moderate" ? 1 : 0) + (ga < 9 ? 1 : 0) + (a >= 35 ? 1 : 0) + (g("heavy") ? 1 : 0);
        L.push("Haematoma " + size + " (" + p + "% of sac); risk level " + (risk >= 3 ? "HIGHER" : risk >= 1 ? "moderate" : "low") + " for miscarriage/abruption/preterm birth.");
        if (g("fh")) L.push("Live IUP: reassure (good prognosis), normal activity (bed rest not recommended), return for heavy bleeding, pain, fever or fainting.");
        if (g("prev") && ga < 16) L.push("Bleeding + previous miscarriage: vaginal micronised progesterone 400 mg twice daily until 16 weeks (NICE/PRISM).");
        if (g("rhneg")) L.push(ga < 12 ? "RhD-negative: no anti-D for threatened miscarriage up to 11+6 weeks (NICE, June 2026)." : ga < 13 ? "RhD-negative, 12+0 to 12+6 weeks: consider anti-D, at least 250 IU, if bleeding is heavy or recurrent (NICE, June 2026)." : "RhD-negative, 13 weeks or more: anti-D within 72 h of a bleed; see the Rh isoimmunisation chapter for the dose.");
        if (size !== "small") L.push("Repeat ultrasound in 1–2 weeks; consider later growth and placental surveillance.");
        return L;
      });
    }
  });
})();
