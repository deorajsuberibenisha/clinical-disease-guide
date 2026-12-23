/* N-257 calculators: antigbmcalc, kbxcalc, ckmcalc, crscalc, flccastcalc. Sources on each page (KDIGO 2021, UKKA biopsy, NICE NG107, HFA 2019, IMWG 2016). */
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
    antigbmcalc(el, U) {
      build(el, U, "Anti-GBM disease", [["cr", "Creatinine (µmol/L)", "e.g. 420"], ["cres", "Crescents on biopsy (%; blank if no biopsy)", "e.g. 60"]], [["agbm", "Anti-GBM antibody positive / linear IgG"], ["anca", "ANCA positive"], ["lung", "Pulmonary haemorrhage"], ["dial", "Dialysis-dependent at presentation"], ["scler", "> 50% global glomerulosclerosis"]], (v, g) => {
        const c = v("cr"), p = v("cres"), L = [];
        if (!n(c) || c < 20 || c > 3000 || (n(p) && (p < 0 || p > 100))) return null;
        if (!g("agbm")) { L.push("Anti-GBM not confirmed: send anti-GBM + ANCA urgently; if RPGN suspected, start IV methylprednisolone and plan biopsy."); return L; }
        const withhold = g("dial") && ((n(p) && p >= 100) || g("scler")) && !g("lung");
        L.push(withhold ? "KDIGO exception met (dialysis-dependent + 100% crescents or > 50% sclerosis, no lung haemorrhage): kidney recovery unlikely — immunosuppression may be withheld (individualise)." : "TREAT NOW: plasma exchange daily (~14 days/until antibody negative) + IV methylprednisolone then oral prednisolone + cyclophosphamide (rituximab alternative).");
        if (g("lung")) L.push("Pulmonary haemorrhage: always treat; oxygen/airway support, avoid fluid overload, stop smoking.");
        if (g("anca")) L.push("Double-positive (ANCA): relapse risk — maintenance immunosuppression as for ANCA vasculitis.");
        L.push("Kidney prognosis: " + (c > 500 || g("dial") ? "poor (creatinine > 500 or dialysis)." : "better with early treatment.") + " PCP prophylaxis with co-trimoxazole.");
        return L;
      });
    },
    kbxcalc(el, U) {
      build(el, U, "Kidney biopsy readiness", [["size", "Kidney length on ultrasound (cm)", "e.g. 11"], ["sbp", "Systolic BP (mmHg)", "e.g. 145"], ["plt", "Platelets (×10⁹/L)", "e.g. 220"], ["inr", "INR", "e.g. 1.1"], ["urea", "Urea (mmol/L)", "e.g. 18"], ["hb", "Haemoglobin (g/L)", "e.g. 115"]], [["aspirin", "On aspirin/P2Y12 inhibitor"], ["anticoag", "On anticoagulant"], ["solitary", "Solitary native kidney"]], (v, g) => {
        const s = v("size"), b = v("sbp"), p = v("plt"), i = v("inr"), u = v("urea"), h = v("hb"), L = [];
        if (!n(s) || s < 4 || s > 20 || !n(b) || b < 60 || b > 260 || !n(p) || p < 1 || p > 1500 || !n(i) || i < 0.5 || i > 10 || !n(u) || u < 1 || u > 100 || !n(h) || h < 30 || h > 200) return null;
        const stop = [];
        if (s < 9) stop.push("small kidneys (" + s + " cm) — chronic disease, low yield, higher risk");
        if (b > 160) stop.push("BP " + b + " — control first");
        if (p < 100) stop.push("platelets " + p + " — correct");
        if (i > 1.4) stop.push("INR " + i + " — correct");
        if (g("anticoag")) stop.push("hold anticoagulant per protocol");
        if (g("aspirin")) stop.push("stop antiplatelet ~5–7 days if safe");
        if (g("solitary")) stop.push("solitary kidney — consider transjugular/open route");
        L.push(stop.length ? "Address before biopsy: " + stop.join("; ") + "." : "No major contraindication identified.");
        if (u > 20) L.push("Urea " + u + ": give desmopressin 0.3 µg/kg IV pre-biopsy.");
        L.push("Bleeding risk " + (h < 100 || u > 20 || b > 140 ? "higher (low Hb, uraemia or BP)" : "standard") + ": observe BP, pulse, urine colour 6–24 h; Hb at ~6 h.");
        return L;
      });
    },
    ckmcalc(el, U) {
      build(el, U, "Conservative kidney management discussion", [["age", "Age (years)", "e.g. 84"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 11"], ["cfs", "Clinical Frailty Scale (1–9)", "e.g. 6"]], [["surprise", "Would not be surprised if died within 12 months"], ["dementia", "Dementia"], ["cvd", "Severe heart disease / multimorbidity"], ["wish", "Patient prefers to avoid dialysis"], ["k", "K > 6.0 or symptomatic uraemia now"]], (v, g) => {
        const a = v("age"), e = v("egfr"), f = v("cfs"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(e) || e < 1 || e > 60 || !n(f) || f < 1 || f > 9 || f % 1 !== 0) return null;
        if (g("k")) L.push("Acute issue (K > 6 / uraemic symptoms): treat urgently now, then continue planning.");
        const fav = (a >= 80 ? 1 : 0) + (f >= 6 ? 1 : 0) + (g("surprise") ? 1 : 0) + (g("dementia") ? 1 : 0) + (g("cvd") ? 1 : 0);
        L.push(e <= 15 ? "CKD stage 5 (eGFR " + e + "): decision on dialysis vs CKM needed." : "eGFR " + e + ": plan ahead — discuss options before stage 5.");
        L.push(fav >= 3 ? "Dialysis may offer little survival benefit with substantial burden — present CKM as a strong option alongside dialysis." : fav >= 1 ? "Mixed factors: present all options with honest prognosis." : "Fewer factors favouring CKM: dialysis/transplant likely to benefit, but choice remains the patient's.");
        if (g("wish")) L.push("Patient prefers CKM: document, advance care plan, continue BP/fluid/K/anaemia care and symptom control; dialysis remains possible if they change their mind.");
        L.push("Symptom care: itch (emollient, low-dose gabapentin), nausea (low-dose haloperidol), pain (fentanyl/buprenorphine — avoid morphine), breathlessness (diuretic, opioid, fan).");
        return L;
      });
    },
    crscalc(el, U) {
      build(el, U, "Cardiorenal: decongestion check", [["cr0", "Admission creatinine (µmol/L)", "e.g. 120"], ["cr1", "Current creatinine (µmol/L)", "e.g. 145"], ["una", "Spot urine sodium 2 h after loop dose (mmol/L)", "e.g. 45"], ["uo", "Urine output first 6 h (mL/h)", "e.g. 90"], ["k", "Potassium (mmol/L)", "e.g. 4.8"], ["sbp", "Systolic BP (mmHg)", "e.g. 110"]], [["cong", "Still congested (oedema, JVP, lung B-lines)"], ["cold", "Cold peripheries / hypoperfusion"], ["thiaz", "Already on loop + thiazide/acetazolamide"]], (v, g) => {
        const a = v("cr0"), b = v("cr1"), na = v("una"), uo = v("uo"), k = v("k"), s = v("sbp"), L = [];
        if (!n(a) || a < 20 || a > 2000 || !n(b) || b < 20 || b > 2000 || !n(na) || na < 0 || na > 300 || !n(uo) || uo < 0 || uo > 2000 || !n(k) || k < 1.5 || k > 10 || !n(s) || s < 40 || s > 260) return null;
        const pc = (b - a) / a * 100;
        L.push("Creatinine change " + (pc >= 0 ? "+" : "") + pc.toFixed(0) + "%.");
        if (g("cold") || s < 85) L.push("Hypoperfusion/low BP: consider low-output state — inotrope/specialist review; reduce vasodilators.");
        const resp = na >= 50 || uo >= 100;
        if (g("cong")) {
          L.push(pc <= 30 ? "Still congested with modest creatinine rise: CONTINUE decongestion (rise is usually acceptable)." : "Creatinine rise > 30% while congested: review for over-diuresis, obstruction, nephrotoxins; usually continue cautious decongestion.");
          L.push(resp ? "Diuretic response adequate (urine Na " + na + ", " + uo + " mL/h)." : "INADEQUATE response: double loop dose" + (g("thiaz") ? "; already combination — consider ultrafiltration/dialysis." : "; then add thiazide (metolazone) or acetazolamide; SGLT2 inhibitor."));
        } else L.push("Euvolaemic: switch to oral maintenance diuretic; creatinine rise may reflect over-diuresis — reduce dose.");
        L.push(k > 6 ? "K " + k + ": hold MRA/RAAS temporarily, treat hyperkalaemia." : "Continue GDMT (RAAS/ARNI, MRA, SGLT2i) unless hypotension or true AKI.");
        return L;
      });
    },
    flccastcalc(el, U) {
      build(el, U, "Myeloma cast nephropathy", [["flc", "Involved serum free light chain (mg/L)", "e.g. 1800"], ["ratio", "κ/λ ratio", "e.g. 25"], ["cr", "Creatinine (µmol/L)", "e.g. 380"], ["ca", "Corrected calcium (mmol/L)", "e.g. 2.9"]], [["nsaid", "NSAID / contrast / nephrotoxin exposure"], ["nephr", "Nephrotic-range albuminuria"], ["dial", "Needs dialysis"]], (v, g) => {
        const f = v("flc"), r = v("ratio"), c = v("cr"), ca = v("ca"), L = [];
        if (!n(f) || f < 0 || f > 100000 || !n(r) || r <= 0 || r > 10000 || !n(c) || c < 20 || c > 3000 || !n(ca) || ca < 1 || ca > 5) return null;
        const abn = r > 1.65 * 2 || r < 0.26;
        if (!abn) { L.push("κ/λ ratio " + r + " (renal range 0.37–3.1): no clear monoclonal excess — look for other AKI causes."); return L; }
        if (f >= 500 && c > 150) L.push("Involved FLC " + f + " mg/L with AKI: CAST NEPHROPATHY highly likely — haematology emergency.");
        else if (g("nephr")) L.push("Monoclonal FLC with nephrotic albuminuria: suspect AL amyloid/LCDD — kidney biopsy.");
        else L.push("Monoclonal FLC " + f + " mg/L: biopsy if diagnosis uncertain (FLC < 500).");
        L.push("Now: dexamethasone 40 mg daily ×4 days; urgent bortezomib-based therapy; IV fluids (urine > 3 L/day if not overloaded).");
        if (ca > 2.65) L.push("Hypercalcaemia " + ca + ": fluids, dose-adjusted bisphosphonate or denosumab, steroids.");
        if (g("nsaid")) L.push("Stop NSAIDs/nephrotoxins; avoid contrast.");
        if (g("dial")) L.push("Dialysis as needed; still treat myeloma — recovery possible. High-cutoff HD/plasma exchange not routine.");
        return L;
      });
    }
  });
})();
