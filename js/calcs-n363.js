/* N-363 calculators: shigcalc, legcalc, mycocalc, whipcalc, ntscalc. Sources on each page (WHO/CDC shigella, CDC Legionella, MRMP reviews, MSD Whipple, CDC Yellow Book NTS). */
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
    shigcalc(el, U) {
      build(el, U, "Dysentery (shigella) plan", [["age", "Age (years)", "e.g. 3"], ["wt", "Weight (kg)", "e.g. 14"]], [["blood", "Visible blood in stool"], ["severe", "Severe: toxic, unable to drink, or severe dehydration"], ["sam", "Severe malnutrition"], ["hus", "Reduced urine, pallor or bruising"], ["fail", "No improvement after 48 h of antibiotic"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 1 || w > 250) return null;
        L.push("ORS: " + Math.round(w * 75) + " mL over 4 h if some dehydration; continue feeding" + (a < 5 && a >= 0.5 ? "; zinc " + (a < 0.5 ? 10 : 20) + " mg daily 10–14 days." : "."));
        if (g("hus")) L.push("Possible HUS: FBC, film, creatinine, urine — admit, avoid nephrotoxins.");
        if (g("severe")) L.push("Admit: IV fluids, ceftriaxone " + (a < 16 ? Math.min(2000, Math.round(w * 50)) + " mg" : "1–2 g") + " daily.");
        else if (g("blood") || g("sam")) L.push("Oral antibiotic (by local resistance): azithromycin " + (a < 16 ? Math.min(500, Math.round(w * 10)) + " mg day 1 then " + Math.min(250, Math.round(w * 5)) + " mg 4 days" : "500 mg daily 3 days") + " or ciprofloxacin " + (a < 16 ? Math.min(500, Math.round(w * 15)) + " mg" : "500 mg") + " twice daily 3 days.");
        else L.push("Watery diarrhoea without blood: no antibiotic; fluids and hygiene.");
        if (g("fail")) L.push("Treatment failure: stool culture/sensitivity; switch class; consider amoebiasis or XDR.");
        return L;
      });
    },
    legcalc(el, U) {
      build(el, U, "Legionella suspicion", [["age", "Age (years)", "e.g. 62"], ["na", "Sodium (mmol/L)", "e.g. 130"], ["temp", "Temperature (°C)", "e.g. 39.5"]], [["conf", "Confusion"], ["diarr", "Diarrhoea"], ["lft", "Raised ALT/AST"], ["expo", "Travel, hotel, hot tub or cooling tower exposure"], ["immuno", "Immunosuppressed / smoker / chronic lung disease"], ["fail", "Not improving on beta-lactam"]], (v, g) => {
        const a = v("age"), na = v("na"), t = v("temp"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(na) || na < 100 || na > 180 || !n(t) || t < 30 || t > 44) return null;
        let s = (na < 133 ? 1 : 0) + (t > 39.4 ? 1 : 0) + (a >= 50 ? 1 : 0);
        ["conf", "diarr", "lft", "expo", "immuno", "fail"].forEach(k => { if (g(k)) s++; });
        L.push("Clue count " + s + "/9: " + (s >= 4 ? "high suspicion — urine antigen + sputum PCR; levofloxacin or azithromycin now." : s >= 2 ? "moderate — include atypical cover (azithromycin); send urine antigen." : "low — standard CAP management; reassess if not improving."));
        if (na < 130) L.push("Na " + na + ": correct cautiously; check for SIADH.");
        if (g("expo")) L.push("Notify public health for source investigation.");
        return L;
      });
    },
    mycocalc(el, U) {
      build(el, U, "Mycoplasma antibiotic choice", [["age", "Age (years)", "e.g. 9"], ["wt", "Weight (kg)", "e.g. 28"], ["days", "Days on azithromycin", "e.g. 0"]], [["fever", "Still febrile"], ["severe", "Hypoxia, effusion or necrotising changes"], ["muco", "Mouth/eye ulceration or rash"], ["neuro", "Neurological symptoms"]], (v, g) => {
        const a = v("age"), w = v("wt"), d = v("days"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 2 || w > 250 || !n(d) || d < 0 || d > 30) return null;
        if (d === 0) L.push("Start azithromycin " + Math.min(500, Math.round(w * 10)) + " mg day 1, then " + Math.min(250, Math.round(w * 5)) + " mg days 2–5.");
        else if (d >= 3 && g("fever")) L.push("Fever after " + d + " days of macrolide: likely resistant — " + (a >= 8 ? "doxycycline " + Math.min(100, Math.round(w * 2)) + " mg twice daily 7–10 days." : a >= 16 ? "levofloxacin." : "doxycycline short course (specialist) or levofloxacin per local policy.") );
        else L.push("Day " + d + " of azithromycin: continue; reassess at 72 h.");
        if (g("severe")) L.push("Severe pneumonia: admit; consider corticosteroids per specialist (severe MRMP).");
        if (g("muco")) L.push("Mucositis/rash: MIRM or SJS — ophthalmology, supportive care.");
        if (g("neuro")) L.push("Neuro symptoms: encephalitis/GBS — MRI, LP, neurology.");
        return L;
      });
    },
    whipcalc(el, U) {
      build(el, U, "Whipple disease suspicion", [["age", "Age (years)", "e.g. 55"], ["yrs", "Years of joint symptoms", "e.g. 5"]], [["diarr", "Chronic diarrhoea/malabsorption"], ["wl", "Weight loss"], ["fever", "Fever/lymphadenopathy"], ["neuro", "Cognitive change, eye movement disorder"], ["tnf", "Worsened on anti-TNF/immunosuppression"], ["pas", "Duodenal biopsy PAS-positive or PCR-positive"]], (v, g) => {
        const a = v("age"), y = v("yrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(y) || y < 0 || y > 60) return null;
        if (g("pas")) { L.push("Confirmed: ceftriaxone 2 g IV daily 2–4 weeks (longer if CNS), then co-trimoxazole 960 mg twice daily ≥ 12 months; CSF PCR; nutritional support."); return L; }
        let s = (y >= 1 ? 1 : 0); ["diarr", "wl", "fever", "neuro", "tnf"].forEach(k => { if (g(k)) s++; });
        L.push("Features " + s + "/6: " + (s >= 3 ? "high suspicion — OGD with multiple duodenal biopsies (PAS, PCR); stop anti-TNF." : s >= 2 ? "possible — consider OGD and T. whipplei PCR." : "low — Whipple unlikely; pursue other causes."));
        return L;
      });
    },
    ntscalc(el, U) {
      build(el, U, "Salmonella antibiotic decision", [["age", "Age (years; infants as decimal e.g. 0.2)", "e.g. 25"]], [["bact", "Positive blood culture or septic"], ["scd", "Sickle cell disease"], ["immuno", "HIV, immunosuppressed or malnourished"], ["graft", "Vascular graft, aneurysm or prosthetic joint"], ["bone", "Bone pain/possible osteomyelitis"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 110) return null;
        const hr = a < 0.25 || a >= 65 || g("scd") || g("immuno") || g("graft");
        if (g("bact")) L.push("Invasive NTS: blood cultures, IV ceftriaxone (adjust to sensitivity); 10–14 days (longer if focal).");
        else if (hr) L.push("High-risk host (" + (a < 0.25 ? "infant < 3 months" : a >= 65 ? "age ≥ 65" : "risk factor") + "): blood culture; treat — oral azithromycin or ciprofloxacin 3–7 days (14 if immunosuppressed).");
        else L.push("Uncomplicated gastroenteritis: no antibiotics (prolong shedding); ORS and hygiene.");
        if (g("bone")) L.push("Osteomyelitis: MRI; cover Salmonella and Staph aureus; 4–6 weeks.");
        if (g("graft")) L.push("Endovascular infection risk: imaging; prolonged therapy with vascular surgery.");
        return L;
      });
    }
  });
})();
