/* Calculators for batch N-92 (9 Dec 2026): pjpplan, ichplan, gitelplan, cppdplan, albcare.
   Sources as named on each page: Merck PJP + Kim 2026 (PMC13791204); Merck ichthyosis + DermNet; Merck Bartter/Gitelman + Wang 2026;
   Merck CPPD; Merck albinism + DermNet. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    pjpplan(el, U) {
      el.innerHTML = `<h4>Pneumocystis pneumonia: TMP-SMX dose and steroid decision</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 55")}${num("pao2", "PaO₂ on room air (mmHg)", "e.g. 65")}${num("spo2", "SpO₂ on room air (%)", "e.g. 90")}</div>
<div class="checks">${chk("hiv", "HIV infection")}${chk("sulfa", "Sulfonamide allergy")}${chk("g6pd", "G6PD deficiency")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const w = parseFloat(v("wt")), p = parseFloat(v("pao2")), s = parseFloat(v("spo2"));
        if (g("sulfa")) L.push("<b>Sulfonamide allergy</b> — alternatives for 21 days: trimethoprim + dapsone, clindamycin + primaquine, pentamidine, or atovaquone (mild) (Merck)." + (g("g6pd") ? " <b>G6PD deficiency: avoid primaquine (haemolysis)</b> (Kim 2026)." : " Exclude G6PD deficiency before primaquine (Kim 2026)."));
        else if (w > 0 && w <= 300) { const lo = Math.round(15 * w), hi = Math.round(20 * w); L.push(`TMP-SMX (first line, Merck): trimethoprim <b>${lo}–${hi} mg/day</b> (15–20 mg/kg/day) in 3–4 divided doses (every 6–8 h), IV or oral, for 21 days (Kim 2026).`); }
        else if (v("wt") !== "") L.push("Enter a weight between 1 and 300 kg.");
        else L.push("Enter weight for the TMP-SMX dose.");
        const pOk = p > 0 && p < 200, sOk = s > 0 && s <= 100;
        if ((v("pao2") !== "" && !pOk) || (v("spo2") !== "" && !sOk)) L.push("Check PaO₂ (mmHg) and SpO₂ (%) values.");
        const hypox = (pOk && p < 70) || (sOk && s < 92);
        if (pOk || sOk) {
          if (hypox) L.push(g("hiv") ? "<b>PaO₂ &lt; 70 mmHg or SpO₂ &lt; 92%: add oral prednisone, tapered over 21 days</b> (Merck)." : "<b>Hypoxaemic, HIV-negative: corticosteroids are used selectively — senior decision</b> (Kim 2026; Merck threshold PaO₂ &lt; 70).");
          else L.push("No hypoxaemia threshold met — corticosteroids not indicated by Merck criteria.");
        } else L.push("Enter PaO₂ or SpO₂ to decide on corticosteroids.");
        if (g("hiv")) L.push("Start ART within 2 weeks of diagnosis; secondary prophylaxis with TMP-SMX after treatment (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ichplan(el, U) {
      el.innerHTML = `<h4>Ichthyosis: type and care plan</h4>
<div class="row">${sel("onset", "Onset", [["child", "Childhood, fine scale, extensor limbs"], ["birth", "Birth or infancy, large dark scale (boy)"], ["collodion", "Newborn with shiny membrane (collodion baby)"], ["adult", "New in adulthood"]])}</div>
<div class="checks">${chk("atopy", "Eczema, asthma or hay fever in patient/family")}${chk("severe", "Thick scale despite moisturisers")}${chk("female", "Woman who could become pregnant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const o = v("onset");
        if (o === "child") L.push("Fits <b>ichthyosis vulgaris</b> (filaggrin; about 1 in 250) — often with atopy (DermNet; Merck).");
        if (o === "birth") L.push("Fits <b>X-linked ichthyosis</b> (steroid sulfatase); large dark scale, flexures spared (Merck).");
        if (o === "collodion") L.push("<b>Collodion baby — neonatal unit care</b>; dermatology and genetic counselling (Merck).");
        if (o === "adult") L.push("<b>Acquired ichthyosis — look for a cause</b>: hypothyroidism, lymphoma, late HIV, myeloma, leprosy, SLE (Merck).");
        L.push("Daily: moisturiser immediately after bathing; urea, lactic acid or propylene glycol to thin scale (Merck).");
        if (g("severe")) L.push("Severe inherited forms: specialist — oral retinoid (acitretin; isotretinoin in lamellar) (Merck)." + (g("female") ? " <b>Retinoids are teratogenic; avoid acitretin in women who could become pregnant</b> (Merck)." : ""));
        if (g("atopy") && o === "child") L.push("Treat coexisting eczema (DermNet).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    gitelplan(el, U) {
      el.innerHTML = `<h4>Low potassium with alkalosis: Bartter or Gitelman? (Merck)</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 50")}${sel("onset", "Onset", [["late", "Late childhood/adult"], ["early", "Antenatal / infancy"]])}${sel("uca", "Urine calcium", [["low", "Low"], ["high", "Normal or high / nephrocalcinosis"], ["na", "Not measured"]])}${sel("mg", "Serum magnesium", [["low", "Low"], ["norm", "Normal"], ["na", "Not measured"]])}</div>
<div class="checks">${chk("bp", "Blood pressure normal or low")}${chk("diur", "Diuretic or laxative use / vomiting excluded")}${chk("preg", "Pregnant or planning pregnancy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!g("diur")) L.push("<b>First exclude hidden diuretic or laxative use and vomiting</b> — they mimic both syndromes.");
        if (!g("bp")) L.push("High blood pressure points away from Bartter/Gitelman (normal-low BP expected — Merck).");
        const gs = v("uca") === "low" || v("mg") === "low" || v("onset") === "late";
        const bs = v("uca") === "high" || v("onset") === "early";
        if (v("uca") === "low" && v("onset") === "late") L.push("<b>Gitelman pattern</b>: distal tubule (thiazide-like), low urine calcium, low magnesium, cramps/tetany (Merck).");
        else if (v("uca") === "high" && v("onset") === "early") L.push("<b>Bartter pattern</b>: loop of Henle (loop-diuretic-like), normal/high urine calcium, nephrocalcinosis, growth failure (Merck).");
        else L.push(gs && !bs ? "Leans to Gitelman (Merck)." : bs && !gs ? "Leans to Bartter (Merck)." : "Mixed picture — measure urine calcium/creatinine ratio and magnesium (Merck).");
        const w = parseFloat(v("wt"));
        if (w > 0 && w <= 300) L.push(`Potassium chloride, Gitelman start: about <b>${Math.round(w)}–${Math.round(3 * w)} mmol/day</b> (1–3 mmol/kg/day) in divided doses; Bartter: titrate to K ≥ 3 mmol/L (Merck). Magnesium salts if low (Merck).`);
        else if (v("wt") !== "") L.push("Enter a weight between 1 and 300 kg.");
        else L.push("Enter weight for the potassium chloride starting range.");
        if (v("uca") === "high" || v("onset") === "early") L.push("Bartter: NSAIDs (indomethacin, ibuprofen) may be used, with acid suppression (Merck).");
        if (g("preg")) L.push("Pregnancy: preconception planning, regular electrolytes, renal + maternity team; preterm birth is the commonest adverse outcome (Wang 2026).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cppdplan(el, U) {
      el.innerHTML = `<h4>Acute hot joint: CPP crystal arthritis (pseudogout)?</h4>
<div class="row">${sel("age", "Age", [["old", "60 or older"], ["young", "Under 60"]])}${sel("joint", "Joint", [["knee", "Knee"], ["wrist", "Wrist"], ["big", "Big toe"], ["other", "Other"]])}${sel("xtal", "Joint fluid crystals", [["na", "Not yet tapped"], ["cpp", "Rhomboid/rod, weak or no birefringence"], ["msu", "Needle-shaped, strongly negative"], ["none", "None seen"]])}</div>
<div class="checks">${chk("fever", "Fever, very ill, or fluid looks like pus")}${chk("xray", "Cartilage calcification on X-ray")}${chk("gi", "Peptic ulcer, kidney disease or on anticoagulant")}${chk("recur", "Repeated flares")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("fever")) L.push("<b>Septic arthritis must be excluded — aspirate, Gram stain and culture before steroid injection.</b>");
        const x = v("xtal");
        if (x === "na") L.push("<b>Aspirate the joint</b>: crystals confirm the diagnosis; X-ray calcification supports but does not exclude gout or infection (Merck).");
        if (x === "msu") L.push("Needle-shaped negatively birefringent crystals = gout — see gout page.");
        if (x === "none") L.push("No crystals: consider infection, other arthritis.");
        if (x === "cpp" || (x === "na" && g("xray"))) {
          if (x === "cpp") L.push("<b>CPP crystal arthritis confirmed</b> (Merck).");
          L.push("Treat flare: drain + intra-articular glucocorticoid (e.g. 40 mg prednisolone acetate into a knee), or NSAID, oral glucocorticoid, or colchicine (Merck).");
          if (g("gi")) L.push("Ulcer/kidney disease/anticoagulant: prefer joint injection or oral glucocorticoid over NSAIDs (Merck: oral glucocorticoids useful when NSAIDs and colchicine unsuitable).");
          if (g("recur")) L.push("Recurrent flares: colchicine 0.6 mg once or twice daily may reduce frequency (Merck).");
          if (v("age") === "young") L.push("<b>Under 60: check for a cause</b> — hyperparathyroidism, haemochromatosis, low magnesium, hypophosphatasia, Gitelman syndrome (Merck).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    albcare(el, U) {
      el.innerHTML = `<h4>Albinism care checklist (Merck; DermNet)</h4>
<div class="row">${sel("age", "Age group", [["child", "Child"], ["teen", "Teenager"], ["adult", "Adult"]])}</div>
<div class="checks">${chk("sun", "Uses SPF 50+ sunscreen, hat and long sleeves daily")}${chk("eye", "Eye/vision review in the past year")}${chk("skin", "Skin check in the past year")}${chk("lesion", "A sore, scaly or growing spot that won't heal")}${chk("bleed", "Easy bruising or bleeding")}${chk("school", "School told about low vision")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("lesion")) L.push("<b>Non-healing or growing spot — biopsy to exclude skin cancer (squamous cell carcinoma commonest; melanoma often non-pigmented)</b> (Merck; DermNet).");
        if (g("bleed")) L.push("<b>Bruising/bleeding — consider Hermansky-Pudlak or Chédiak-Higashi syndrome; platelet tests</b> (Merck).");
        if (!g("sun")) L.push("Start strict sun protection: SPF 50+ broad-spectrum sunscreen, UPF 50+ clothing, hat, UV-filter sunglasses (Merck; DermNet).");
        if (!g("eye")) L.push("Arrange eye review: reduced acuity, nystagmus, strabismus, photophobia; glasses and low-vision aids (Merck; DermNet).");
        if (!g("skin")) L.push("Regular skin examinations by a trained person (Merck; DermNet).");
        if (v("age") !== "adult" && !g("school")) L.push("Tell the school about the low vision so support can be arranged.");
        if (L.length === 0) L.push("All core care in place — continue yearly eye and skin checks.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
