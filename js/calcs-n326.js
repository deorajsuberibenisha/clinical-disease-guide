/* N-326 calculators: dishcalc, calctcalc, charcotcalc, egpacalc, entarthcalc. Sources on each page (DISH reviews, calcific tendinopathy NMA/NICE, IWGDF 2023 Charcot, ACR/EULAR EGPA, ECCO IBD-SpA). */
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
    dishcalc(el, U) {
      build(el, U, "DISH tool", [["age", "Age (years)", "e.g. 65"], ["levels", "Contiguous vertebrae with flowing ossification", "e.g. 4"]], [["disc", "Disc spaces relatively preserved"], ["sij", "Sacroiliac erosion/fusion present"], ["ibp", "Inflammatory back pain (onset < 40, morning stiffness)"], ["dysph", "Dysphagia"], ["fall", "Recent fall / trauma with new pain"]], (v, g) => {
        const a = v("age"), lv = v("levels"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(lv) || lv < 0 || lv > 24) return null;
        if (g("fall")) L.push("Trauma with ankylosed spine: CT whole spine (fractures often unstable, missed on X-ray); immobilise.");
        if (g("sij") || g("ibp")) L.push("SIJ changes / inflammatory pain: consider ankylosing spondylitis (axial SpA) rather than DISH.");
        else if (lv >= 4 && g("disc")) L.push("Meets Resnick criteria for DISH: exercise, analgesia, control diabetes/obesity.");
        else L.push("Resnick criteria not met (needs ≥ 4 levels, preserved discs, normal SIJ).");
        if (g("dysph")) L.push("Dysphagia: barium swallow/CT; ENT/spinal surgery if cervical osteophytes obstruct.");
        return L;
      });
    },
    calctcalc(el, U) {
      build(el, U, "Calcific tendinopathy tool", [["weeks", "Symptom duration (weeks)", "e.g. 8"], ["temp", "Temperature (°C)", "e.g. 36.8"]], [["deposit", "Deposit on X-ray/US"], ["acute", "Sudden severe pain (resorptive)"], ["physio", "Completed ≥ 6 weeks physio"], ["inj", "Steroid injection tried"], ["hot", "Hot swollen joint / effusion"]], (v, g) => {
        const w = v("weeks"), t = v("temp"), L = [];
        if (!n(w) || w < 0 || w > 520 || !n(t) || t < 34 || t > 43) return null;
        if (g("hot") || t >= 38) { L.push("Fever/hot joint: aspirate to exclude septic arthritis or crystal arthritis first."); return L; }
        if (!g("deposit")) { L.push("No deposit seen: X-ray (rotation views) and ultrasound."); return L; }
        if (g("acute")) L.push("Resorptive phase: NSAIDs, analgesia, sling briefly; subacromial steroid if severe; usually settles.");
        if (!g("physio")) L.push("Conservative: physio, NSAIDs for 6–12 weeks.");
        else if (!g("inj")) L.push("Persistent despite physio: subacromial steroid injection or ultrasound-guided barbotage.");
        else L.push(w >= 24 ? "Refractory ≥ 6 months: barbotage (preferred) or ESWT; arthroscopic removal if fails." : "Barbotage or ESWT.");
        return L;
      });
    },
    charcotcalc(el, U) {
      build(el, U, "Charcot foot tool", [["dt", "Temperature difference vs other foot (°C)", "e.g. 3"], ["crp", "CRP (mg/L)", "e.g. 10"]], [["neuro", "Peripheral neuropathy"], ["skin", "Skin intact (no ulcer)"], ["xray", "X-ray fracture/dislocation"], ["mri", "MRI bone marrow oedema/fracture"], ["probe", "Probe-to-bone / exposed bone"], ["def", "Unstable deformity"]], (v, g) => {
        const d = v("dt"), c = v("crp"), L = [];
        if (!n(d) || d < 0 || d > 15 || !n(c) || c < 0 || c > 500) return null;
        if (!g("neuro")) { L.push("No neuropathy: Charcot unlikely — consider gout, fracture, infection, DVT."); return L; }
        if (!g("skin") || g("probe") || c > 50) L.push("Ulcer/raised CRP/probe-to-bone: assess for osteomyelitis (MRI, bone biopsy) — diabetic foot infection pathway.");
        const active = d > 2 && (g("xray") || g("mri") || g("skin"));
        if (active) L.push("Likely active Charcot (warmth " + d + " °C" + (g("xray") || g("mri") ? ", imaging changes" : "") + "): immediate knee-high offloading (non-removable total contact cast)." + (!g("xray") && !g("mri") ? " X-ray, then MRI if normal." : ""));
        else if (d <= 2 && (g("xray") || g("mri"))) L.push("Temperature ≤ 2 °C: possible remission — confirm (not on oedema alone); transition to boot then custom footwear.");
        else L.push("Suspicion low-moderate: repeat temperatures, imaging.");
        if (g("def")) L.push("Unstable deformity: foot and ankle surgeon.");
        L.push("No bisphosphonates for active Charcot.");
        return L;
      });
    },
    egpacalc(el, U) {
      build(el, U, "EGPA tool", [["eos", "Blood eosinophils (×10⁹/L)", "e.g. 2.5"], ["cr", "Creatinine (µmol/L)", "e.g. 90"]], [["asthma", "Asthma"], ["sinus", "Sinusitis / nasal polyps"], ["neuro", "Mononeuritis/neuropathy"], ["heart", "Cardiac involvement (troponin/echo/CMR)"], ["gi", "Severe GI involvement"], ["renal", "Haematuria/proteinuria"]], (v, g) => {
        const e = v("eos"), cr = v("cr"), L = [];
        if (!n(e) || e < 0 || e > 100 || !n(cr) || cr < 10 || cr > 2000) return null;
        const pts = (g("asthma") ? 3 : 0) + (e >= 1 ? 5 : 0) + (g("sinus") ? 3 : 0) + (g("neuro") ? 1 : 0) - (g("renal") ? 1 : 0);
        L.push(pts >= 6 ? "Pattern supports EGPA (ACR/EULAR 2022 items as recalled: " + pts + " pts; classification ≥ 6)." : "Features insufficient for EGPA (" + pts + " pts): consider HES, ABPA, parasites.");
        const ffs = (g("heart") ? 1 : 0) + (g("gi") ? 1 : 0) + (cr > 150 ? 1 : 0);
        if (ffs >= 1 || g("neuro") || g("renal")) L.push("Organ-threatening (FFS " + ffs + "): IV methylprednisolone then prednisolone + cyclophosphamide or rituximab.");
        else if (pts >= 6) L.push("Non-severe: prednisolone; mepolizumab for relapsing/refractory or steroid-sparing.");
        L.push("Screen Strongyloides before high-dose steroids; troponin + echo at baseline.");
        return L;
      });
    },
    entarthcalc(el, U) {
      build(el, U, "Enteropathic arthritis tool", [["joints", "Number of swollen joints", "e.g. 2"]], [["large", "Mainly large joints (knee/ankle)"], ["flare", "Coincides with IBD flare"], ["axial", "Inflammatory back pain / sacroiliitis"], ["swell", "Objective swelling (not just pain)"], ["steroidw", "Recent steroid taper"], ["active", "IBD currently active"]], (v, g) => {
        const j = v("joints"), L = [];
        if (!n(j) || j < 0 || j > 60) return null;
        if (!g("swell") && !g("axial")) { L.push("No objective synovitis: arthralgia" + (g("steroidw") ? " (consider steroid-withdrawal arthralgia)." : " — analgesia, physio; avoid long NSAIDs.")); return L; }
        if (g("axial")) L.push("Axial IBD-SpA: MRI SIJ; physio; anti-TNF monoclonal (infliximab/adalimumab — not etanercept).");
        if (g("swell") && j > 0) {
          if (j < 5 && g("large")) L.push("Type 1 (pauciarticular large-joint)" + (g("flare") ? ", flare-related" : "") + ": treat IBD; joint injection; usually self-limiting.");
          else if (j >= 5) L.push("Type 2 (polyarticular): sulfasalazine or methotrexate; anti-TNF mAb if refractory.");
          else L.push("Peripheral arthritis: aspirate to exclude sepsis/crystals; local steroid.");
        }
        if (g("active")) L.push("Active IBD: optimise gut therapy (anti-TNF treats both).");
        L.push("NSAIDs: short course only (may flare IBD).");
        return L;
      });
    }
  });
})();
