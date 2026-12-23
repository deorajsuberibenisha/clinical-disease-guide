/* N-258 calculators: neohypocalc, ivhcalc, neofluidcalc, neoanaemiacalc, neorashcalc. Sources on each page (BAPM 2017/2024, Papile, NICE NG29, BSH/NICE NG24, neonatal dermatology). */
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
    neohypocalc(el, U) {
      build(el, U, "Neonatal hypoglycaemia", [["glu", "Blood glucose (mmol/L)", "e.g. 1.6"], ["wt", "Weight (kg)", "e.g. 3.2"], ["hrs", "Age (hours)", "e.g. 4"], ["cycles", "Gel + feed cycles already given", "e.g. 0"]], [["signs", "Clinical signs (jittery, lethargy, poor tone, apnoea, seizure)"], ["seiz", "Seizure / coma"]], (v, g) => {
        const gl = v("glu"), w = v("wt"), h = v("hrs"), cy = v("cycles"), L = [];
        if (!n(gl) || gl < 0 || gl > 30 || !n(w) || w < 0.3 || w > 7 || !n(h) || h < 0 || h > 720 || !n(cy) || cy < 0 || cy > 10) return null;
        const gel = (w * 0.5).toFixed(1), bol = (w * 2).toFixed(1), inf = (w * 60 / 24).toFixed(1);
        const thr = h <= 48 ? 2.0 : 3.0;
        if (gl < 1.0 || (g("signs") && gl < 2.5) || g("seiz") || (gl < thr && cy >= 2)) {
          L.push("ADMIT neonatal unit: IV 10% dextrose bolus " + bol + " mL (2 mL/kg), then infusion ≈ " + inf + " mL/h (60 mL/kg/day, GIR ~4 mg/kg/min); recheck in 30 min.");
          if (g("seiz")) L.push("Seizure: treat hypoglycaemia first; consider other causes (HIE, sepsis, calcium).");
          L.push("Send hypoglycaemia screen during low glucose if persistent; GIR > 8 mg/kg/min suggests hyperinsulinism.");
        } else if (gl < thr) {
          L.push("Glucose " + gl + " (< " + thr.toFixed(1) + "), well: 40% dextrose gel " + gel + " mL (200 mg/kg) into cheek + feed; recheck 30–60 min.");
        } else {
          L.push("Glucose " + gl + " ≥ " + thr.toFixed(1) + ": acceptable — continue feeding, pre-feed checks until 3 consecutive normal values" + (h > 48 ? " (after 48 h aim ≥ 3.0; persistent low suggests hyperinsulinism/endocrine cause)." : "."));
        }
        L.push("Keep warm, skin-to-skin, frequent breastfeeding.");
        return L;
      });
    },
    ivhcalc(el, U) {
      build(el, U, "Preterm IVH", [["ga", "Gestation at birth (weeks)", "e.g. 27"], ["day", "Day of life", "e.g. 3"], ["vi", "Ventricular index above 97th centile (mm, 0 if normal)", "e.g. 0"]], [["gm", "Germinal matrix haemorrhage"], ["ivh", "Blood in ventricle"], ["dil", "Ventricular dilatation (> 50% filled/distended)"], ["par", "Parenchymal (periventricular) haemorrhagic infarct"], ["ofc", "Head circumference rising > 2 cm/week or bulging fontanelle"]], (v, g) => {
        const ga = v("ga"), d = v("day"), vi = v("vi"), L = [];
        if (!n(ga) || ga < 22 || ga > 42 || !n(d) || d < 0 || d > 200 || !n(vi) || vi < 0 || vi > 40) return null;
        const grade = g("par") ? 4 : g("dil") ? 3 : g("ivh") ? 2 : g("gm") ? 1 : 0;
        L.push(grade ? "Papile grade " + grade + (grade >= 3 ? " — SEVERE IVH (higher risk of cerebral palsy/neurodevelopmental impairment)." : " — mild IVH (generally good prognosis).") : "No IVH on this scan.");
        if (ga < 32) L.push("Screening schedule (< 32 wk): cranial US day 1–3, day 7–10, then periodically to term-equivalent age.");
        if (grade >= 3 || vi > 0 || g("ofc")) L.push("Monitor for post-haemorrhagic ventricular dilatation: serial US (ventricular index, AHW) and OFC; " + (vi > 4 || g("ofc") ? "progressive dilatation — neurosurgical referral (taps/reservoir; early intervention improves outcome)." : "twice-weekly surveillance."));
        if (d <= 3) L.push("First 72 h: minimal handling, midline head, avoid BP/CO₂ swings and rapid boluses; correct coagulopathy/thrombocytopenia.");
        if (grade) L.push("Neurodevelopmental follow-up to at least 2 years corrected age.");
        return L;
      });
    },
    neofluidcalc(el, U) {
      build(el, U, "Neonatal maintenance fluids", [["wt", "Weight (kg)", "e.g. 2.8"], ["day", "Day of life (1 = first 24 h)", "e.g. 2"], ["ga", "Gestation (weeks)", "e.g. 38"], ["feeds", "Enteral feeds (mL/kg/day)", "e.g. 0"]], [["restrict", "HIE / meningitis / renal failure (restrict)"], ["warmer", "Radiant warmer or extra losses"]], (v, g) => {
        const w = v("wt"), d = v("day"), ga = v("ga"), fe = v("feeds"), L = [];
        if (!n(w) || w < 0.3 || w > 7 || !n(d) || d < 1 || d > 60 || d % 1 !== 0 || !n(ga) || ga < 22 || ga > 44 || !n(fe) || fe < 0 || fe > 250) return null;
        const pre = ga < 37;
        const table = pre ? [70, 90, 110, 130, 150] : [60, 80, 100, 120, 150];
        let vol = table[Math.min(d, 5) - 1];
        if (g("warmer")) vol += pre ? 20 : 10;
        if (g("restrict")) vol = Math.round(vol * 0.75);
        const iv = Math.max(vol - fe, 0), rate = (iv * w / 24);
        L.push("Total fluid target ≈ " + vol + " mL/kg/day (" + (pre ? "preterm" : "term") + ", day " + d + (g("restrict") ? ", restricted" : "") + ").");
        L.push("IV (after " + fe + " mL/kg/day feeds): " + iv + " mL/kg/day = " + rate.toFixed(1) + " mL/h of 10% dextrose.");
        L.push(d >= 2 ? "Add Na 2–3 and K 1–2 mmol/kg/day once diuresis started and Na falling." : "Day 1: no sodium/potassium usually.");
        L.push("Monitor: daily weight, U&E, glucose, urine output (> 1–2 mL/kg/h); count drug/flush volumes.");
        return L;
      });
    },
    neoanaemiacalc(el, U) {
      build(el, U, "Neonatal anaemia", [["hb", "Haemoglobin (g/L)", "e.g. 95"], ["wt", "Weight (kg)", "e.g. 1.4"], ["week", "Postnatal week", "e.g. 3"], ["retic", "Reticulocytes (%; optional)", "e.g. 1"]], [["support", "On respiratory support (ventilation/CPAP/high-flow)"], ["shock", "Shock / acute blood loss"], ["dat", "DAT positive / jaundice early"], ["scalp", "Boggy scalp swelling crossing sutures"]], (v, g) => {
        const hb = v("hb"), w = v("wt"), wk = v("week"), r = v("retic"), L = [];
        if (!n(hb) || hb < 20 || hb > 260 || !n(w) || w < 0.3 || w > 7 || !n(wk) || wk < 1 || wk > 20 || (n(r) && (r < 0 || r > 50))) return null;
        if (g("shock") || g("scalp")) L.push("EMERGENCY: " + (g("scalp") ? "possible subgaleal haemorrhage — " : "") + "O-negative blood " + (w * 10).toFixed(0) + "–" + (w * 20).toFixed(0) + " mL (10–20 mL/kg) + volume; senior help.");
        const thr = wk === 1 ? (g("support") ? 110 : 100) : wk === 2 ? (g("support") ? 100 : 85) : (g("support") ? 85 : 70);
        L.push("Restrictive threshold (week " + wk + (g("support") ? ", on support" : ", no support") + ") ≈ " + thr + " g/L: " + (hb < thr ? "TRANSFUSE packed cells " + (w * 15).toFixed(0) + " mL (15 mL/kg) over 3–4 h." : "no transfusion needed now."));
        if (n(r)) L.push(r > 4 ? "High retics: loss or haemolysis." : "Low retics: underproduction (prematurity, infection, parvovirus).");
        if (g("dat")) L.push("Haemolysis: blood group/DAT, bilirubin, G6PD; phototherapy/exchange per bilirubin.");
        L.push("Prevention: delayed cord clamping, minimise sampling; preterm iron 2–3 mg/kg/day from 2–6 weeks.");
        return L;
      });
    },
    neorashcalc(el, U) {
      build(el, U, "Newborn rash", [["day", "Age (days)", "e.g. 2"], ["temp", "Temperature (°C)", "e.g. 36.9"]], [["blotch", "Blotchy red patches with small yellow-white papules/pustules"], ["birthpus", "Pustules present at birth leaving brown macules"], ["vesic", "Clustered vesicles"], ["purp", "Petechiae/purpura or blueberry-muffin lesions"], ["bull", "Bullae / peeling / spreading pustules"], ["unwell", "Lethargy, poor feeding"], ["bruise", "Bruise in non-mobile infant"]], (v, g) => {
        const d = v("day"), t = v("temp"), L = [];
        if (!n(d) || d < 0 || d > 60 || !n(t) || t < 32 || t > 42) return null;
        const fever = t >= 38 || t < 36;
        if (g("vesic")) L.push("CLUSTERED VESICLES: treat as neonatal HSV — swabs/PCR, blood, LP, IV aciclovir now.");
        if (g("purp")) L.push("Petechiae/purpura: FBC, cultures, coagulation — sepsis, NAIT, congenital infection (CMV/rubella/toxo) or leukaemia.");
        if (g("bull")) L.push("Bullae/spreading pustules: staphylococcal infection/SSSS — swab, IV anti-staphylococcal antibiotic.");
        if (g("bruise")) L.push("Bruising in a non-mobile infant: safeguarding assessment (unless documented blue spot/birth injury).");
        if ((g("unwell") || fever) && !L.length) L.push("Unwell/abnormal temperature: sepsis evaluation regardless of rash type.");
        if (!L.length) {
          if (g("blotch") && d <= 7) L.push("Erythema toxicum neonatorum likely — benign, resolves within a week; reassure.");
          else if (g("birthpus")) L.push("Transient neonatal pustular melanosis — benign; macules fade over months.");
          else L.push("Likely benign newborn skin finding (milia, miliaria, neonatal acne, blue spot, salmon patch) — reassure; review if baby becomes unwell.");
        }
        return L;
      });
    }
  });
})();
