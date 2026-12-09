/* Calculators for batch N-95 (9 Dec 2026): gistrisk, cryptocare, fascplan, paragoplan, trichplan.
   Sources as named on each page: Merck GIST + Asian consensus 2025 (modified NIH table); Merck cryptosporidiosis; Merck fascioliasis +
   WHO; Merck paragonimiasis + Singh 2012 (India) + WHO; Merck trichinosis + Lebanon outbreak 2026. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    gistrisk(el, U) {
      el.innerHTML = `<h4>GIST recurrence risk after surgery — modified NIH (Asian consensus 2025)</h4>
<div class="row">${sel("site", "Site", [["stomach", "Stomach"], ["other", "Other (small bowel, duodenum, rectum…)"]])}${num("size", "Tumour size (cm)", "e.g. 6")}${num("mit", "Mitoses per 50 HPF", "e.g. 3")}</div>
<div class="checks">${chk("rup", "Tumour rupture")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, L = [];
        const s = parseFloat(v("size")), m = parseFloat(v("mit")), st = v("site") === "stomach", rup = U.$("[data-k=rup]", el).checked;
        if (v("size") === "" || v("mit") === "") { out.innerHTML = ul(["Enter tumour size and mitotic count."]); return; }
        if (!(s > 0 && s < 100) || !(m >= 0 && m < 1000)) { out.innerHTML = ul(["Check the values: size 0–100 cm, mitoses 0–1000."]); return; }
        let r = null;
        if (rup) r = "High (rupture)";
        else if (s > 10) r = "High";
        else if (m <= 5) r = s < 2 ? "Very low" : s <= 5 ? "Low" : (st ? "Intermediate" : "High");
        else if (m <= 10) r = (s <= 5) ? (st ? "Intermediate" : "High") : "High";
        if (r === null) L.push("Mitotic count > 10 per 50 HPF — outside the table rows read; classify with the oncology team.");
        else {
          L.push(`Recurrence risk: <b>${r}</b> (modified NIH; Asian consensus 2025).`);
          if (/High/.test(r)) L.push("<b>Adjuvant imatinib for 3 years is strongly recommended for high-risk GIST after resection</b> (Asian consensus 2025; Merck: ~3 years).");
          else L.push("Adjuvant imatinib is for high-risk disease (Merck; Asian consensus) — follow-up per oncology.");
        }
        L.push("Mutation analysis guides drugs: PDGFRA D842V resists imatinib (avapritinib — Merck); KIT exon 9 may need higher dose (Asian consensus).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cryptocare(el, U) {
      el.innerHTML = `<h4>Watery diarrhoea: cryptosporidiosis (Merck)</h4>
<div class="checks">${chk("hiv", "HIV or other immunosuppression")}${chk("long", "Diarrhoea > 2 weeks")}${chk("dehyd", "Signs of dehydration")}${chk("child", "Young child / undernourished")}${chk("pool", "Contaminated water, animal (calf) contact, day-care outbreak")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        L.push("Supportive care: oral or parenteral rehydration (Merck).");
        if (g("dehyd")) L.push("<b>Dehydration — correct now</b>; in children follow the dehydration plan (see ge-child).");
        if (g("long") || g("hiv")) L.push("Stool test: acid-fast stain, antigen test or PCR — routine 'ova and parasites' is unreliable; repeat samples (Merck).");
        if (g("hiv")) L.push("<b>HIV: start or optimise antiretroviral therapy — immune recovery is key</b>; nitazoxanide may help symptoms but does not reliably cure (Merck).");
        else if (g("long")) L.push("Immunocompetent with persistent illness: oral nitazoxanide (Merck).");
        else L.push("Immunocompetent: usually self-limited in 2–3 weeks (Merck).");
        if (g("child")) L.push("Children: linked to undernutrition and stunting (Merck; Sebastian 2026) — nutrition follow-up.");
        if (g("pool")) L.push("Prevention: boil water 1 minute (3 minutes above 2000 m); chlorine does not kill oocysts (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    fascplan(el, U) {
      el.innerHTML = `<h4>Liver fluke (Fasciola) — suspect and treat (Merck; WHO)</h4>
<div class="checks">${chk("plant", "Ate watercress / raw aquatic plants or vegetables from contaminated water")}${chk("pain", "Right-upper abdominal pain, big liver, fever")}${chk("eos", "Eosinophilia")}${chk("bil", "Jaundice, cholangitis, gallstone-like pain")}${chk("age6", "Patient ≥ 6 years")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["plant", "pain", "eos", "bil"].filter(g).length;
        if (g("plant") && n >= 2) L.push("<b>Suspect fascioliasis</b> — stool for eggs and Fasciola serology (Merck).");
        else if (n) L.push("Ask about watercress and raw aquatic plants (Merck).");
        else L.push("Tick findings.");
        if (n) L.push("Serology helps early (eggs appear only 3–4 months after exposure) and when egg output is low (Merck). Imaging: ultrasound/CT; ERCP if biliary (Merck).");
        if (n >= 2) L.push(g("age6") ? "<b>Treat: triclabendazole, 2 doses 12 h apart with food</b> (Merck; WHO); praziquantel is not recommended (Merck)." : "Under 6 years: specialist advice — Merck's triclabendazole regimen is for ≥ 6 years.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    paragoplan(el, U) {
      el.innerHTML = `<h4>Haemoptysis: could it be lung fluke (Paragonimus)?</h4>
<div class="checks">${chk("crab", "Ate raw, pickled or undercooked freshwater crab or crayfish")}${chk("cough", "Chronic cough, rusty/bloody sputum")}${chk("afb", "Sputum AFB/TB test negative or no response to TB treatment")}${chk("eos", "Eosinophilia")}${chk("eff", "Pleural effusion")}${chk("cns", "Seizures, weakness, visual or speech problems")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["crab", "cough", "afb", "eos", "eff"].filter(g).length;
        if (g("crab") && (g("cough") || g("eff"))) L.push("<b>Suspect paragonimiasis — it mimics tuberculosis</b> (Merck; Singh 2012, India).");
        else if (n) L.push("Ask about eating crabs or crayfish (Merck).");
        else L.push("Tick findings.");
        if (n) L.push("Tests: sputum and stool microscopy for eggs (several samples), pleural fluid, serology (Merck).");
        if (g("crab") && n >= 2) L.push("<b>Treat: praziquantel 3 times daily for 2 days</b> (Merck); triclabendazole is an alternative where available (Merck; WHO).");
        if (g("cns")) L.push("<b>Cerebral paragonimiasis — brain imaging; short glucocorticoid course with praziquantel</b> (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    trichplan(el, U) {
      el.innerHTML = `<h4>Fever, swollen eyelids, muscle pain after eating meat: trichinosis? (Merck)</h4>
<div class="checks">${chk("meat", "Undercooked pork, wild boar or bear meat in past weeks")}${chk("eye", "Swelling around the eyes/face")}${chk("my", "Muscle pain, fever")}${chk("eos", "Eosinophilia / raised CK")}${chk("sev", "Chest pain, breathlessness, confusion, seizures (heart/brain)")}${chk("others", "Others who shared the meat are ill")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["eye", "my", "eos"].filter(g).length;
        if (g("meat") && n >= 2) L.push("<b>Suspect trichinosis</b> — clinical diagnosis; serology may be negative for 3–5 weeks, repeat weekly (Merck).");
        else if (n) L.push("Ask about undercooked pork or wild-animal meat (Merck).");
        else L.push("Tick findings.");
        if (g("meat") && n >= 2) L.push("Albendazole or mebendazole to clear adult worms; analgesia for muscle pain (Merck).");
        if (g("sev")) L.push("<b>Heart or brain involvement — admit; prednisone 3–4 days then taper over 10–14 days</b> (Merck: myocarditis or encephalitis can be fatal).");
        if (g("others")) L.push("Several ill from the same meat — outbreak; public health investigation of the meat source (Lebanon 2026).");
        L.push("Prevention: cook pork and wild-animal meat until brown, > 71 °C throughout; smoking, salting or microwaving do not reliably kill larvae (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
