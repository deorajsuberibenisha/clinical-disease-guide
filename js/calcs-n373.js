/* N-373 calculators: sbakicalc, hivdcalc, pdpcalc, hdvacalc, csarcalc. Sources on each page (snakebite AKI cohorts, US OI/SA AHD, ISPD 2022, KDOQI 2019, cutaneous sarcoid reviews). */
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
    sbakicalc(el, U) {
      build(el, U, "Snakebite AKI assessment", [["base", "Baseline/admission creatinine (µmol/L)", "e.g. 90"], ["cr", "Current creatinine (µmol/L)", "e.g. 210"], ["uo", "Urine output last 12 h (mL/kg/h)", "e.g. 0.4"], ["k", "Potassium (mmol/L)", "e.g. 5.8"]], [["noclot", "20WBCT: blood not clotted"], ["asv", "Antivenom already given"], ["dark", "Dark/cola urine or muscle pain"], ["oedema", "Breathless / pulmonary oedema"], ["acid", "Severe acidosis (pH < 7.15 or HCO3 < 12)"]], (v, g) => {
        const b = v("base"), c = v("cr"), u = v("uo"), k = v("k"), L = [];
        if (!n(b) || b < 10 || b > 2000 || !n(c) || c < 10 || c > 3000 || !n(u) || u < 0 || u > 20 || !n(k) || k < 1.5 || k > 10) return null;
        const r = c / b; let st = 0;
        if (r >= 3 || c >= 354 || u < 0.3) st = 3; else if (r >= 2 || u < 0.5) st = 2; else if (r >= 1.5) st = 1;
        L.push(st ? "KDIGO AKI stage " + st + " (creatinine ×" + r.toFixed(1) + ", urine " + u + " mL/kg/h)." : "No AKI by these values — repeat creatinine daily for 3–5 days.");
        if (g("noclot")) L.push(g("asv") ? "Still non-clotting: repeat antivenom dose per protocol; 20WBCT every 6 h." : "Non-clotting blood: give antivenom now per national protocol.");
        if (g("dark")) L.push("Possible rhabdomyolysis/haemolysis: CK, smear; maintain urine output if not overloaded.");
        if (k >= 6.5 || g("oedema") || g("acid") || (st === 3 && u < 0.3)) L.push("Dialysis indication (" + [k >= 6.5 ? "K " + k : "", g("oedema") ? "fluid overload" : "", g("acid") ? "acidosis" : "", st === 3 && u < 0.3 ? "oligo-anuria" : ""].filter(Boolean).join(", ") + "): haemodialysis or peritoneal dialysis — refer/start now.");
        if (k >= 6) L.push("Hyperkalaemia: calcium gluconate 10% 10 mL IV, insulin 10 units + glucose, nebulised salbutamol; ECG.");
        L.push("Avoid NSAIDs, aminoglycosides and IM injections; hourly urine output.");
        return L;
      });
    },
    hivdcalc(el, U) {
      build(el, U, "HIV chronic diarrhoea work-up", [["cd4", "CD4 count (cells/µL)", "e.g. 80"], ["days", "Duration of diarrhoea (days)", "e.g. 21"]], [["art", "On ART > 6 months with suppressed viral load"], ["blood", "Blood in stool or fever"], ["dehyd", "Signs of dehydration"], ["crypto", "Cryptosporidium oocysts on modified ZN"], ["iso", "Cystoisospora or Cyclospora on modified ZN"], ["pi", "On protease inhibitor (e.g. lopinavir)"]], (v, g) => {
        const c = v("cd4"), d = v("days"), L = [];
        if (!n(c) || c < 0 || c > 3000 || !n(d) || d < 0 || d > 3650) return null;
        L.push(d >= 14 ? "Chronic diarrhoea (" + d + " days)." : "Acute diarrhoea (< 14 days): standard work-up; reassess at 14 days.");
        if (g("dehyd")) L.push("Rehydrate: ORS (IV fluids if severe); zinc; check K and creatinine.");
        if (g("iso")) L.push("Cystoisospora/Cyclospora: co-trimoxazole 960 mg twice daily 7–10 days (ciprofloxacin if allergic), then prophylaxis.");
        if (g("crypto")) L.push("Cryptosporidium: start/optimise ART — the definitive treatment; nitazoxanide optional; fluids.");
        if (g("blood")) L.push("Blood/fever: stool culture; " + (c < 50 ? "CD4 < 50 — colonoscopy for CMV colitis; " : "") + "consider Shigella, Salmonella, TB.");
        if (g("pi")) L.push("Protease inhibitor can cause diarrhoea — consider switch (e.g. to dolutegravir-based regimen).");
        if (!g("crypto") && !g("iso") && d >= 14) L.push("Stool microscopy ×3 with modified ZN, culture, C. difficile if antibiotics" + (c < 100 ? "; if negative — colonoscopy with biopsy (CMV, MAC, microsporidia)." : "."));
        if (!g("art")) L.push("Not suppressed on ART: start ART or check adherence/viral load; co-trimoxazole prophylaxis if CD4 < 200.");
        return L;
      });
    },
    pdpcalc(el, U) {
      build(el, U, "PD peritonitis assessment", [["wcc", "Effluent white cells (/µL)", "e.g. 650"], ["pmn", "Neutrophils (%)", "e.g. 80"], ["day", "Days on antibiotics (0 if not started)", "e.g. 0"]], [["pain", "Abdominal pain"], ["cloudy", "Cloudy effluent"], ["cult", "Positive effluent culture/Gram stain"], ["fungal", "Fungi (yeast) seen or grown"], ["sa", "S. aureus, Pseudomonas, enterococcus or Gram-negative"], ["poly", "Multiple gut organisms/anaerobes"], ["tunnel", "Exit-site/tunnel infection with same organism"]], (v, g) => {
        const w = v("wcc"), p = v("pmn"), d = v("day"), L = [];
        if (!n(w) || w < 0 || w > 100000 || !n(p) || p < 0 || p > 100 || !n(d) || d < 0 || d > 60) return null;
        const crit = [g("pain") || g("cloudy"), w > 100 && p > 50, g("cult")].filter(Boolean).length;
        L.push(crit + "/3 ISPD criteria: " + (crit >= 2 ? "PD peritonitis." : "peritonitis not confirmed — repeat count after ≥ 2 h dwell; consider other causes."));
        if (crit < 2) return L;
        if (d === 0) L.push("Start empirical IP vancomycin (or cefazolin) + ceftazidime (or aminoglycoside); antifungal prophylaxis (nystatin/fluconazole).");
        if (g("fungal")) L.push("Fungal peritonitis: remove catheter now; antifungal therapy.");
        if (g("poly")) L.push("Polymicrobial/anaerobes: surgical review, CT for perforation; add metronidazole.");
        if (d >= 5 && (g("cloudy") || w > 100)) L.push("Effluent not clear after " + d + " days: refractory peritonitis — remove catheter.");
        if (g("tunnel")) L.push("Tunnel/exit-site infection with same organism: catheter removal usually needed.");
        L.push("Duration: " + (g("sa") ? "3 weeks (S. aureus/Pseudomonas/enterococcus/Gram-negative)." : "2 weeks for most organisms; adjust to culture."));
        return L;
      });
    },
    hdvacalc(el, U) {
      build(el, U, "Dialysis access problem", [["temp", "Temperature (°C)", "e.g. 38.4"], ["hrs", "Hours since thrill last felt (0 if present)", "e.g. 0"]], [["cvc", "Has a dialysis catheter"], ["rigors", "Rigors during dialysis"], ["exit", "Pus/redness at catheter exit or tunnel"], ["bleedlong", "Prolonged bleeding after needles / high venous pressure"], ["swell", "Arm or face swelling"], ["steal", "Cold, painful, numb hand"], ["aneur", "Aneurysm with shiny thin skin or bleeding"]], (v, g) => {
        const t = v("temp"), h = v("hrs"), L = [];
        if (!n(t) || t < 30 || t > 43 || !n(h) || h < 0 || h > 2000) return null;
        if (g("aneur")) L.push("Aneurysm with thin skin/bleeding: emergency — firm pressure, vascular surgery now.");
        if (h > 0) L.push("No thrill for " + h + " h: access thrombosis — " + (h <= 48 ? "urgent thrombectomy/angioplasty today." : "salvage less likely; urgent referral, bridging catheter."));
        if (g("cvc") && (t >= 38 || g("rigors") || g("exit"))) {
          L.push("Suspected catheter-related bloodstream infection: blood cultures from catheter + periphery, then vancomycin + Gram-negative cover (e.g. gentamicin).");
          if (g("exit")) L.push("Tunnel/exit infection: catheter removal usually required.");
          L.push("Remove catheter if S. aureus, Pseudomonas, Candida, or fever persists 48–72 h; echo if S. aureus.");
        } else if (t >= 38) L.push("Fever without catheter: examine fistula/graft for infection; cultures.");
        if (g("bleedlong") || g("swell")) L.push("Features of stenosis" + (g("swell") ? " (swelling — central vein stenosis)" : "") + ": Doppler/fistulogram, angioplasty.");
        if (g("steal")) L.push("Steal syndrome: surgical review (risk of hand ischaemia).");
        if (L.length === 0) L.push("No acute access problem: keep daily thrill checks; no BP cuff or cannula on access arm.");
        return L;
      });
    },
    csarcalc(el, U) {
      build(el, U, "Cutaneous sarcoidosis plan", [["bsa", "Skin involved (% body surface)", "e.g. 2"]], [["biopsy", "Biopsy: non-caseating granulomas"], ["afb", "AFB stain/culture and leprosy excluded"], ["lp", "Lupus pernio (nose/cheeks/ears)"], ["en", "Erythema nodosum ± fever, ankle arthritis, hilar nodes"], ["sys", "Lung, eye, heart or calcium involvement"], ["fail", "Failed topical/intralesional steroid"], ["preg", "Pregnant or planning pregnancy"]], (v, g) => {
        const b = v("bsa"), L = [];
        if (!n(b) || b < 0 || b > 100) return null;
        if (g("en")) L.push("Erythema nodosum/Löfgren pattern: NSAIDs, rest; usually resolves in months; CXR.");
        if (!g("biopsy") && !g("en")) L.push("Biopsy skin lesion (with AFB/fungal stains and culture) before diagnosing sarcoidosis.");
        else if (g("biopsy") && !g("afb")) L.push("Exclude TB and leprosy (AFB culture, sensory testing) before immunosuppression.");
        L.push("Systemic screen: CXR, PFTs, ECG, eye exam, calcium, urine calcium, LFT, creatinine.");
        if (g("sys")) L.push("Systemic involvement: treat per organ (often prednisolone ± methotrexate) — specialist.");
        if (g("lp") || b > 5 || g("fail")) L.push((g("lp") ? "Lupus pernio (chronic, scarring): " : "Extensive/refractory: ") + (g("preg") ? "intralesional steroid; avoid methotrexate in pregnancy; hydroxychloroquine is an option." : "hydroxychloroquine or methotrexate; TNF inhibitor if resistant."));
        else if (!g("en")) L.push("Limited disease (" + b + "%): potent topical steroid or intralesional triamcinolone.");
        return L;
      });
    }
  });
})();
