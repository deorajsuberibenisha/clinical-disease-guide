/* N-228 calculators: csectcalc, avbcalc, gbscalc, permcalc, hypoptcalc */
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
  const build2 = (el, U, title, nums, checks, fn) => build(el, U, title, nums, checks, (vf, gf) => { const v = {}, g = {}; nums.forEach(a => { const x = vf(a[0]); v[a[0]] = isNaN(x) ? null : x; }); checks.forEach(a => { g[a[0]] = gf(a[0]); }); return fn(v, g); });
window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
  csectcalc: function (el, U) {
    build2(el, U, "Caesarean section plan", [["bmi", "BMI (kg/m²)", "e.g. 32"]], [["cat1", "Immediate threat to life of woman or fetus (cord prolapse, abruption, bradycardia)"], ["cat2", "Maternal/fetal compromise, not immediately life-threatening"], ["labour", "In labour / emergency CS"], ["prevcs", "Previous caesarean (≥ 2)"], ["praevia", "Placenta praevia / suspected accreta"], ["pcnall", "Penicillin anaphylaxis"]], (v, g) => {
      const b = v.bmi; if (b != null && (b < 12 || b > 80)) return null; const L = [];
      if (g.cat1) L.push("Category 1: deliver within 30 minutes; consider GA if regional not quick."); else if (g.cat2) L.push("Category 2: deliver within 75 minutes."); else if (g.labour) L.push("Category 3: early delivery, no compromise."); else L.push("Category 4 (elective): ideally ≥ 39 weeks; consider antenatal steroids if earlier.");
      L.push(g.pcnall ? "Antibiotic before incision: clindamycin (+ gentamicin) per protocol." : "Antibiotic before skin incision: cefazolin 2 g IV" + (b != null && b >= 40 ? " (3 g if weight ≥ 120 kg)." : "."));
      L.push("Oxytocin 5 IU slow IV after birth (or carbetocin 100 µg).");
      let v2 = 0; if (g.labour) v2++; if (b != null && b >= 30) v2++; if (g.prevcs) v2++;
      L.push(v2 >= 1 ? "VTE: LMWH prophylaxis (" + (g.labour ? "emergency CS" : "risk factors") + ") — usually 10 days, 6 weeks if high risk." : "VTE: early mobilisation, hydration; reassess risk.");
      if (g.praevia || g.prevcs) L.push("High bleeding risk: senior obstetrician and anaesthetist, crossmatch 2–4 units, cell salvage if available.");
      return L;
    });
  },
  avbcalc: function (el, U) {
    build2(el, U, "Assisted vaginal birth prerequisites", [["palp", "Fifths of head palpable abdominally", "e.g. 0"], ["gest", "Gestation (weeks)", "e.g. 39"]], [["full", "Cervix fully dilated"], ["rom", "Membranes ruptured"], ["spines", "Leading bony part at/below ischial spines"], ["pos", "Position known exactly"], ["anal", "Adequate analgesia, bladder empty"], ["cons", "Consent obtained, operator competent"], ["rot", "Rotation needed (OP/OT)"]], (v, g) => {
      const p = v.palp, ge = v.gest; if (p == null || p < 0 || p > 5 || (ge != null && (ge < 22 || ge > 44))) return null; const L = []; const miss = [];
      if (p > 1) miss.push("head > 1/5 palpable"); if (!g.full) miss.push("not fully dilated"); if (!g.rom) miss.push("membranes intact"); if (!g.spines) miss.push("above spines"); if (!g.pos) miss.push("position unknown"); if (!g.anal) miss.push("analgesia/bladder"); if (!g.cons) miss.push("consent/operator");
      if (miss.length) { L.push("Prerequisites NOT met: " + miss.join(", ") + "."); L.push(p > 1 || !g.full || !g.spines ? "Do not attempt — caesarean section if delivery needed." : "Correct missing items before proceeding."); return L; }
      L.push("Prerequisites met.");
      if (ge != null && ge < 32) L.push("< 32 weeks: no vacuum — forceps or CS."); else if (ge != null && ge < 36) L.push("32–36 weeks: vacuum with caution.");
      L.push(g.rot ? "Rotational birth: experienced operator only, consider trial in theatre." : "Non-rotational: vacuum or forceps per operator.");
      L.push("Abandon if no descent with each pull or not delivered after 3 pulls.");
      L.push("After birth: single-dose prophylactic antibiotic (ANODE); examine for OASI; consider mediolateral episiotomy; neonatal check for subgaleal haemorrhage.");
      return L;
    });
  },
  gbscalc: function (el, U) {
    build2(el, U, "GBS intrapartum prophylaxis", [["rom", "Hours since membrane rupture", "e.g. 20"], ["temp", "Maternal temperature (°C)", "e.g. 37.2"]], [["pos", "GBS detected this pregnancy (swab/urine)"], ["neg", "Negative swab at 36–37 weeks (within 5 weeks)"], ["prev", "Previous baby with GBS disease"], ["preterm", "Preterm labour < 37 weeks"], ["plcs", "Planned CS, not in labour, membranes intact"], ["lowal", "Penicillin allergy — low risk (rash)"], ["highal", "Penicillin allergy — anaphylaxis"]], (v, g) => {
      const r = v.rom, t = v.temp; if (r == null || r < 0 || r > 720 || (t != null && (t < 34 || t > 43))) return null; const L = [];
      if (t != null && t >= 38) { L.push("Intrapartum fever ≥ 38 °C: treat as possible chorioamnionitis — broad-spectrum IV antibiotics (e.g. ampicillin + gentamicin); inform neonatal team."); return L; }
      if (g.plcs && !g.pos) { L.push("Planned CS before labour with intact membranes: IAP not needed."); return L; }
      let ind = g.pos || g.prev || g.preterm || (!g.neg && r >= 18);
      if (g.neg && !g.pos && !g.prev) ind = g.preterm && false;
      if (!ind) { L.push("IAP not indicated on these findings; routine neonatal observation."); return L; }
      L.push("IAP indicated (" + [g.pos ? "GBS this pregnancy" : "", g.prev ? "previous affected baby" : "", g.preterm ? "preterm" : "", !g.neg && r >= 18 ? "ROM ≥ 18 h, unknown status" : ""].filter(Boolean).join(", ") + ").");
      if (g.highal) L.push("Anaphylaxis: clindamycin 900 mg IV 8-hourly if susceptible, otherwise vancomycin."); else if (g.lowal) L.push("Low-risk allergy: cefazolin 2 g IV then 1 g 8-hourly."); else L.push("Benzylpenicillin 3 g IV then 1.5 g 4-hourly until birth (or ampicillin 2 g then 1 g 4-hourly).");
      L.push("Adequate if started ≥ 4 h before birth; otherwise observe the baby ≥ 24 h.");
      return L;
    });
  },
  permcalc: function (el, U) {
    build2(el, U, "Permanent contraception counselling", [["age", "Age (years)", "e.g. 34"], ["kids", "Number of children", "e.g. 2"]], [["male", "Vasectomy (male)"], ["unstable", "Relationship unstable / recent change"], ["crisis", "Decision during pregnancy, postpartum or termination"], ["pressure", "Pressure from partner/family"], ["sal", "Female: salpingectomy planned"]], (v, g) => {
      const a = v.age, k = v.kids; if (a == null || a < 15 || a > 70 || (k != null && (k < 0 || k > 20))) return null; const L = []; const r = [];
      if (a < 30) r.push("age < 30"); if (k === 0) r.push("no children"); if (g.unstable) r.push("relationship instability"); if (g.crisis) r.push("decision at a time of crisis/pregnancy"); if (g.pressure) r.push("external pressure");
      L.push(r.length ? "Higher regret risk: " + r.join(", ") + " — extended counselling, strongly discuss LARC (IUD/implant), allow time." : "No major regret risk factors identified.");
      if (g.pressure) L.push("Ensure the decision is the person's own; see alone.");
      if (g.male) { L.push("Vasectomy failure ~1 in 2000 after clearance; use contraception until semen analysis shows azoospermia (~12 weeks)."); L.push("Risks: haematoma, infection, chronic scrotal pain 1–2%."); }
      else { L.push(g.sal ? "Salpingectomy: very low failure, may reduce ovarian cancer risk." : "Tubal occlusion: failure ~1 in 200 lifetime; pregnancy after failure — exclude ectopic."); L.push("Pregnancy test beforehand; continue contraception until the next period."); }
      L.push("No STI protection; reversal not guaranteed.");
      return L;
    });
  },
  hypoptcalc: function (el, U) {
    build2(el, U, "Hypocalcaemia / hypoparathyroidism", [["ca", "Albumin-adjusted calcium (mmol/L)", "e.g. 1.85"], ["pth", "PTH (pmol/L) if known", "e.g. 0.8"], ["mg", "Magnesium (mmol/L) if known", "e.g. 0.6"]], [["sym", "Symptoms: tetany, seizures, laryngospasm"], ["ecg", "ECG: prolonged QTc / arrhythmia"], ["postop", "Within days of thyroid/parathyroid surgery"]], (v, g) => {
      const c = v.ca, p = v.pth, m = v.mg; if (c == null || c < 0.8 || c > 4 || (p != null && (p < 0 || p > 200)) || (m != null && (m < 0.1 || m > 5))) return null; const L = [];
      if (c >= 2.2) { L.push("Calcium " + c + " mmol/L: not hypocalcaemic."); return L; }
      const sev = c < 1.9 || g.sym || g.ecg;
      L.push("Calcium " + c + " mmol/L: " + (sev ? "severe/symptomatic." : "mild–moderate."));
      if (sev) L.push("IV calcium gluconate 10% 10–20 mL over 10 min (cardiac monitoring), then infusion (e.g. 100 mL 10% in 1 L over 24 h, titrate).");
      else L.push("Oral calcium (1–2 g elemental/day in divided doses) ± calcitriol 0.25–0.5 µg/day if PTH low.");
      if (m != null && m < 0.7) L.push("Mg " + m + ": correct magnesium first (impairs PTH secretion/action).");
      if (p != null) { if (p < 1.05) L.push("PTH " + p + " pmol/L: low/inappropriate — hypoparathyroidism" + (g.postop ? "; post-surgical (permanent if > 12 months)." : ".")); else if (p > 7) L.push("PTH raised: secondary cause (vitamin D deficiency, CKD, PTH resistance)."); else L.push("PTH inappropriately normal for low calcium — consistent with hypoparathyroidism."); }
      if (g.postop && p == null) L.push("Check PTH: > 1.05 pmol/L (10 pg/mL) at 12–24 h virtually excludes long-term hypoparathyroidism.");
      L.push("Chronic target: calcium low-normal, asymptomatic, avoid hypercalciuria; PTH replacement if inadequate control.");
      return L;
    });
  }
});
})();
