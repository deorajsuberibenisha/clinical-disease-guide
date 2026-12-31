/* N-375 calculators: tofcalc, coacalc, tgacalc, phvcalc, chtcalc. Sources on each page (MSD/WikEM TOF, coarctation reviews, TGA cohorts, ESC valve antithrombotic, ESPE CH). */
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
    tofcalc(el, U) {
      build(el, U, "Tet spell doses", [["wt", "Weight (kg)", "e.g. 6"], ["spo2", "SpO₂ now (%)", "e.g. 55"]], [["iv", "IV access available"], ["morph", "Morphine already given"], ["fluid", "Fluid bolus already given"], ["persist", "Still spelling after above"], ["neonate", "Neonate (< 4 weeks) with duct-dependent lungs"]], (v, g) => {
        const w = v("wt"), s = v("spo2"), L = [];
        if (!n(w) || w < 1 || w > 40 || !n(s) || s < 10 || s > 100) return null;
        const r1 = x => Math.round(x * 100) / 100;
        L.push("1. Calm child on parent's lap, knee-chest position, oxygen" + (s < 70 ? " (SpO₂ " + s + "% — severe)." : "."));
        if (!g("fluid")) L.push("2. Saline 10–20 mL/kg = " + Math.round(w * 10) + "–" + Math.round(w * 20) + " mL IV/IO.");
        if (!g("morph")) L.push("3. Morphine 0.1–0.2 mg/kg = " + r1(w * 0.1) + "–" + r1(w * 0.2) + " mg " + (g("iv") ? "IV" : "IM/SC") + (g("iv") ? "." : " (or intranasal midazolam/fentanyl)."));
        if (g("persist")) L.push("4. Refractory: phenylephrine infusion or IV propranolol 0.1–0.2 mg/kg = " + r1(w * 0.1) + "–" + r1(w * 0.2) + " mg over 5 min (or esmolol); ketamine; PICU, consider intubation.");
        if (g("neonate")) L.push("Neonate with duct-dependent pulmonary flow: start PGE1 infusion; urgent cardiology.");
        L.push("Prevention until surgery: oral propranolol 0.25–1 mg/kg 6-hourly = " + r1(w * 0.25) + "–" + r1(w) + " mg; check iron; one significant spell → expedite repair.");
        return L;
      });
    },
    coacalc(el, U) {
      build(el, U, "Coarctation: arm–leg gradient", [["arm", "Right arm systolic BP (mmHg)", "e.g. 140"], ["leg", "Leg systolic BP (mmHg)", "e.g. 105"], ["pre", "Pre-ductal SpO₂ (right hand, %; 0 if not done)", "e.g. 0"], ["post", "Post-ductal SpO₂ (foot, %; 0 if not done)", "e.g. 0"]], [["neo", "Neonate (< 4 weeks)"], ["shock", "Poor perfusion, acidosis, grey/collapsed"], ["fem", "Weak or absent femoral pulses"], ["turner", "Turner syndrome or bicuspid aortic valve"]], (v, g) => {
        const a = v("arm"), l = v("leg"), p1 = v("pre"), p2 = v("post"), L = [];
        if (!n(a) || a < 30 || a > 260 || !n(l) || l < 20 || l > 260 || !n(p1) || p1 < 0 || p1 > 100 || !n(p2) || p2 < 0 || p2 > 100) return null;
        const d = a - l;
        L.push("Arm–leg gradient " + d + " mmHg: " + (d > 20 ? "significant — coarctation likely." : d > 10 ? "borderline — echo if femoral pulses weak." : "not significant (collaterals or open duct can hide it)."));
        if (p1 > 0 && p2 > 0 && p1 - p2 > 3) L.push("Pre–post ductal SpO₂ difference " + (p1 - p2) + "%: duct-dependent lesion or PPHN — echo urgently.");
        if (g("neo") && (g("shock") || (g("fem") && d > 20))) L.push("Neonatal critical coarctation: start PGE1 infusion now, resuscitate, correct acidosis, transfer to cardiac centre.");
        else if (d > 20 || g("fem")) L.push("Echo and CT/MR angiography; refer for surgical or catheter repair; treat hypertension.");
        if (g("turner")) L.push("Turner/bicuspid valve: screen aorta, lifelong imaging.");
        return L;
      });
    },
    tgacalc(el, U) {
      build(el, U, "Cyanotic newborn: TGA pathway", [["pre", "Pre-ductal SpO₂ (%)", "e.g. 70"], ["post", "Post-ductal SpO₂ (%)", "e.g. 74"], ["po2", "PaO₂ on 100% O₂ (kPa; 0 if not done)", "e.g. 5"], ["lac", "Lactate (mmol/L; 0 if not done)", "e.g. 3"]], [["murmur", "Loud murmur"], ["resp", "Marked respiratory distress"], ["pge", "PGE1 already running"], ["echo", "Echo confirms TGA"], ["restrict", "Echo: restrictive atrial septum"]], (v, g) => {
        const a = v("pre"), b = v("post"), o = v("po2"), la = v("lac"), L = [];
        if (!n(a) || a < 10 || a > 100 || !n(b) || b < 10 || b > 100 || !n(o) || o < 0 || o > 80 || !n(la) || la < 0 || la > 30) return null;
        if (b - a >= 3) L.push("Post-ductal SpO₂ higher than pre-ductal (reverse differential): classic for TGA with PPHN or coarctation.");
        if (o > 0) L.push("Hyperoxia test PaO₂ " + o + " kPa: " + (o < 20 ? "fails to rise — cardiac cyanosis likely." : "rises > 20 kPa — lung disease more likely."));
        if (g("resp") && o >= 20) L.push("Respiratory distress with good O₂ response: treat lung disease; still echo if doubt.");
        if (!g("pge") && (o > 0 && o < 20 || a < 85)) L.push("Start PGE1 infusion (watch for apnoea; ventilation ready).");
        if (g("echo") && (g("restrict") || a < 70 || la > 4)) L.push("TGA with poor mixing (SpO₂ " + a + "%, lactate " + la + "): urgent balloon atrial septostomy.");
        if (g("echo")) L.push("Plan arterial switch in first 1–2 weeks; transfer to cardiac surgical centre.");
        if (L.length === 0) L.push("Repeat oximetry; echo if SpO₂ < 95% or difference > 3%.");
        return L;
      });
    },
    phvcalc(el, U) {
      build(el, U, "Prosthetic valve anticoagulation", [["inr", "Current INR", "e.g. 2.1"]], [["mech", "Mechanical valve (untick = bioprosthetic)"], ["mitral", "Mitral or tricuspid position"], ["oldvalve", "Older ball-cage or single tilting-disc valve"], ["af", "AF, previous embolism, LV EF < 35% or mitral stenosis"], ["bleed", "Active bleeding"], ["symp", "New breathlessness, embolism or muffled clicks"], ["fever", "Fever without clear source"]], (v, g) => {
        const i = v("inr"), L = [];
        if (!n(i) || i < 0.8 || i > 20) return null;
        if (g("mech")) {
          let t = 2.5;
          if (g("mitral") || g("af")) t = 3.0;
          if (g("oldvalve")) t = (g("mitral") || g("af")) ? 4.0 : 3.5;
          L.push("Mechanical valve INR target ≈ " + t.toFixed(1) + " (range ± 0.5). Warfarin only — DOACs contraindicated.");
          if (i < t - 0.5) L.push("INR " + i + " below range: increase warfarin; " + (g("mitral") || g("af") || i < 1.8 ? "bridge with LMWH/heparin until in range." : "recheck in 1 week."));
          else if (i > t + 0.5) L.push("INR " + i + " above range: " + (g("bleed") ? "bleeding — hold warfarin, vitamin K IV, PCC; specialist." : i >= 8 ? "hold warfarin, small oral vitamin K (1–2 mg), recheck next day." : "omit/reduce dose, recheck in 2–3 days."));
          else L.push("INR " + i + " in range.");
        } else L.push("Bioprosthetic valve: VKA or aspirin for 3 months, then aspirin long-term (anticoagulate if AF — DOAC acceptable after 3 months).");
        if (g("symp")) L.push("Possible valve thrombosis/dysfunction: urgent echo (TTE/TEE) and fluoroscopy; cardiology today.");
        if (g("fever")) L.push("Fever: blood cultures ×3 BEFORE antibiotics; echo for endocarditis.");
        return L;
      });
    },
    chtcalc(el, U) {
      build(el, U, "Congenital hypothyroidism plan", [["wt", "Weight (kg)", "e.g. 3.2"], ["days", "Age (days)", "e.g. 10"], ["tsh", "Serum TSH (mU/L)", "e.g. 60"], ["ft4", "Serum free T4 (pmol/L)", "e.g. 8"]], [["preterm", "Preterm or sick neonate"], ["mat", "Mother on antithyroid drugs or has thyroid disease"]], (v, g) => {
        const w = v("wt"), d = v("days"), t = v("tsh"), f = v("ft4"), L = [];
        if (!n(w) || w < 0.5 || w > 15 || !n(d) || d < 0 || d > 730 || !n(t) || t < 0 || t > 1000 || !n(f) || f < 0.5 || f > 100) return null;
        const lo = Math.round(w * 10 / 12.5) * 12.5, hi = Math.round(w * 15 / 12.5) * 12.5;
        const low4 = f < 12;
        if (t > 20 || (low4 && t > 6)) {
          L.push("TSH " + t + (low4 ? ", free T4 low" : "") + ": congenital hypothyroidism — start levothyroxine today.");
          L.push("Dose 10–15 µg/kg/day ≈ " + Math.max(lo, 12.5) + "–" + hi + " µg once daily (nearest ½ of 25 µg tablet), crushed in a little water/milk.");
          L.push("Recheck TSH and free T4 in 1–2 weeks; aim TSH < 5, free T4 upper half of range.");
          if (d > 14) L.push("Age " + d + " days: already past the 2-week target — do not delay further.");
        } else if (t > 6) L.push("Borderline TSH " + t + " with normal free T4: treat and retest, or retest in 1–2 weeks (ESPE 2020).");
        else if (low4) L.push("Low free T4 with normal/low TSH: consider central hypothyroidism or prematurity/illness — check cortisol, endocrinology.");
        else L.push("Normal results.");
        if (g("preterm")) L.push("Preterm/sick: repeat screening (delayed TSH rise).");
        if (g("mat")) L.push("Maternal drugs/antibodies: possibly transient — still treat if criteria met; re-evaluate at 3 years.");
        return L;
      });
    }
  });
})();
