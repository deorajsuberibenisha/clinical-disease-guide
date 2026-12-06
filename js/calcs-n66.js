/* Calculators for batch N-66 (6 Dec 2026): dhdapsone, pgcheck, sweetcrit, gacheck, emcheck.
   Rules and doses from Merck Manual Professional (2025–2026) and MedlinePlus, as cited on each page. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const f = v => (Math.round(v * 10) / 10).toLocaleString("en");
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    dhdapsone(el, U) {
      el.innerHTML = `<h4>Dermatitis herpetiformis: dapsone start</h4><div class="row">${num("age", "Age (years)", "e.g. 35")}${num("wt", "Weight (kg)", "e.g. 60")}</div><div class="checks">${chk("g6", "G6PD deficiency known or not yet tested")}${chk("anae", "Anaemia or liver disease")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const v = k => { const s = U.$(`[data-k=${k}]`, el).value.trim(); return s === "" ? null : Number(s); };
        const age = v("age"), wt = v("wt"), L = [];
        if (age === null || wt === null || !(age >= 0) || !(wt > 0)) { out.innerHTML = ul(["Enter age and weight."]); return; }
        if (U.$("[data-k=g6]", el).checked) L.push("<b>Test G6PD before dapsone</b> — haemolysis risk.");
        if (age < 18) L.push(`Child: dapsone 0.5 mg/kg = <b>${f(0.5 * wt)} mg</b> once daily (NEML 50 mg tablet — round to a practical dose).`);
        else L.push("Adult: dapsone <b>50 mg once daily</b>; if no improvement, increase weekly (most need 50–150 mg/day; max 300 mg/day).");
        if (U.$("[data-k=anae]", el).checked) L.push("Baseline anaemia/liver disease: close FBC and liver monitoring; consider alternatives (sulfapyridine/sulfasalazine).");
        L.push("Monitor FBC and liver tests; watch for methaemoglobinaemia, hypersensitivity syndrome, neuropathy. Lifelong gluten-free diet is the definitive treatment.");
        out.innerHTML = ul(L);
      });
    },

    pgcheck(el, U) {
      el.innerHTML = `<h4>Ulcer: could this be pyoderma gangrenosum?</h4><div class="checks">${chk("fast", "Rapid enlargement, painful")}${chk("border", "Raised violaceous undermined border")}${chk("path", "Started at minor injury or worsened after debridement")}${chk("ibd", "IBD, RA or blood disorder")}${chk("pus", "Pus with positive culture, responds to antibiotics")}${chk("ven", "Varicose veins / poor pulses typical of venous or arterial ulcer")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, n = ["fast", "border", "path", "ibd"].filter(g).length, L = [];
        if (g("pus")) L.push("Infection fits better — treat and reassess.");
        if (g("ven")) L.push("Consider venous/arterial ulcer first.");
        L.push(`${n} of 4 PG features.`);
        if (n >= 2) L.push("<b>Suspect PG</b>: stop debridement; biopsy edge + culture to exclude other causes; moist dressings, potent topical steroid; prednisolone 60–80 mg or ciclosporin 3 mg/kg for severe; dermatology.");
        else L.push("PG less likely — investigate other causes of ulceration.");
        out.innerHTML = ul(L);
      });
    },

    sweetcrit(el, U) {
      el.innerHTML = `<h4>Sweet syndrome criteria</h4><p style="margin:4px 0">Major (both needed):</p><div class="checks">${chk("m1", "Abrupt painful red/violet plaques or nodules")}${chk("m2", "Biopsy: dense neutrophilic dermal infiltrate")}</div><p style="margin:8px 0 4px">Minor (≥ 2):</p><div class="checks">${chk("n1", "Fever > 38 °C")}${chk("n2", "Associated infection, IBD, pregnancy, cancer or drug (e.g. G-CSF)")}${chk("n3", "Excellent response to steroids or potassium iodide")}${chk("n4", "Raised ESR/CRP, leucocytosis or neutrophilia")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, maj = ["m1", "m2"].filter(g).length, min = ["n1", "n2", "n3", "n4"].filter(g).length, L = [`Major ${maj}/2, minor ${min}/4.`];
        if (maj === 2 && min >= 2) L.push("<b>Criteria met</b>: prednisolone 0.5–1.5 mg/kg/day tapered over 3 weeks (or colchicine 0.5 mg tds / KI 300 mg tds); treat the cause; FBC for haematologic cancer.");
        else L.push(maj < 2 ? "Not yet: both major criteria needed (biopsy)." : "Not yet: need ≥ 2 minor criteria.");
        out.innerHTML = ul(L);
      });
    },

    gacheck(el, U) {
      el.innerHTML = `<h4>Ring-shaped rash sorter</h4><div class="checks">${chk("scale", "Scaly edge")}${chk("itch", "Very itchy")}${chk("numb", "Reduced sensation over the patch")}${chk("smooth", "Smooth papules forming a ring, backs of hands/feet")}${chk("tick", "Recent tick bite, expanding red ring")}${chk("anti", "No response to 4 weeks of antifungal")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("numb")) L.push("<b>Numb patch</b>: leprosy work-up (nerve exam, slit-skin smear).");
        if (g("tick")) L.push("Erythema migrans (Lyme) — see Lyme disease.");
        if ((g("scale") || g("itch")) && !g("anti")) L.push("Scale/itch: <b>tinea</b> likely — skin scraping, antifungal.");
        if (g("smooth") || g("anti")) L.push("Fits <b>granuloma annulare</b>: reassure (may take years to fade); potent topical steroid if bothersome; biopsy if unsure; consider glucose/thyroid tests.");
        if (!L.length) L.push("Tick the features present.");
        out.innerHTML = ul(L);
      });
    },

    emcheck(el, U) {
      el.innerHTML = `<h4>Erythromelalgia: work-up and plan</h4><div class="checks">${chk("hb", "High haemoglobin or platelets")}${chk("drug", "On nifedipine or bromocriptine")}${chk("dm", "Diabetes, gout, RA, SLE or neurological disease")}${chk("child", "Symptoms since childhood / family history")}${chk("troph", "Shiny thin skin, hair loss, after an injury")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = ["Avoid warmth; rest, elevate, cool (avoid prolonged ice-water soaking)."];
        if (g("troph")) L.push("Trophic changes after injury suggest <b>complex regional pain syndrome</b> instead.");
        if (g("hb")) L.push("<b>Myeloproliferative disorder</b> likely: haematology; low-dose aspirin often helps.");
        else L.push("Check FBC now and repeat periodically (erythromelalgia may precede MPN by years).");
        if (g("drug")) L.push("Stop or swap the causative drug.");
        if (g("dm")) L.push("Treat the underlying disease.");
        if (g("child")) L.push("Primary/hereditary form: SCN9A testing; topical lidocaine, oral carbamazepine or mexiletine.");
        L.push("Symptomatic: gabapentin, venlafaxine or sertraline.");
        out.innerHTML = ul(L);
      });
    }
  });
})();
