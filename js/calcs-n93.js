/* Calculators for batch N-93 (9 Dec 2026): wmplan, lchplan, hlhcrit, hesplan, leadplan.
   Sources as named on each page: Merck macroglobulinaemia; Merck LCH; Merck HLH (HLH-2004 criteria); Merck HES; Merck lead poisoning + WHO. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    wmplan(el, U) {
      el.innerHTML = `<h4>IgM paraprotein: Waldenström macroglobulinaemia — treat now?</h4>
<div class="checks">${chk("igm", "IgM monoclonal protein on immunofixation")}${chk("marrow", "Bone marrow lymphoplasmacytic infiltrate")}${chk("visc", "Hyperviscosity: visual blurring, headache, mucosal bleeding, confusion")}${chk("retina", "'Sausage-link' retinal veins or retinal bleeding")}${chk("anaemia", "Anaemia or other cytopenia")}${chk("nodes", "Bulky nodes, big liver/spleen, fevers, weight loss")}${chk("neuro", "Peripheral neuropathy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("visc") || g("retina")) L.push("<b>Hyperviscosity — urgent plasma exchange</b> (rapidly lowers IgM), then systemic therapy (Merck).");
        if (g("igm") && g("marrow")) L.push("Fits Waldenström macroglobulinaemia (Merck); test MYD88 and CXCR4 (Merck).");
        else if (g("igm")) L.push("IgM paraprotein: bone marrow examination to separate Waldenström from IgM MGUS and other lymphomas (Merck).");
        const need = g("visc") || g("retina") || g("anaemia") || g("nodes") || g("neuro");
        if (g("igm")) L.push(need ? "<b>Symptomatic — haematology for treatment</b>: e.g. bendamustine + rituximab; BTK inhibitors; plasma exchange before rituximab if IgM very high (Merck)." : "No symptoms — often needs no treatment for many years; monitor (Merck).");
        if (g("igm")) L.push("Check cryoglobulins, cold agglutinins, Coombs test, coagulation (Merck).");
        if (!g("igm") && !need) L.push("Tick findings.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lchplan(el, U) {
      el.innerHTML = `<h4>Langerhans cell histiocytosis: extent and risk (Merck)</h4>
<div class="row">${sel("age", "Age", [["lt2", "Under 2 years"], ["c", "2–18 years"], ["a", "Adult"]])}${sel("ext", "Extent", [["single", "Single bone lesion"], ["ss", "One system, several sites"], ["ms", "Several systems"]])}</div>
<div class="checks">${chk("risk", "Liver, spleen or bone marrow involved (risk organs)")}${chk("di", "Excessive thirst/urine (diabetes insipidus)")}${chk("lung", "Lung infiltrates")}${chk("skull", "Skull base, orbit, temporal bone, vertebra lesion")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const e = v("ext");
        if (e === "ms" && g("risk")) L.push("<b>Multisystem with risk-organ involvement — high risk</b> (formerly Letterer-Siwe); chemotherapy, specialist centre (Merck).");
        else if (e === "ms") L.push("<b>Multisystem, no risk organ — low risk</b> (formerly Hand-Schüller-Christian); chemotherapy (Merck).");
        else if (e === "ss") L.push("Single-system multifocal — chemotherapy usually indicated (Merck).");
        else L.push("Single bone lesion — curettage or steroid injection (rarely radiotherapy); specialist decision (Merck).");
        if (v("age") === "lt2" && e === "ms") L.push("Age under 2 with dissemination predicts a poorer prognosis (Merck).");
        if (g("skull") && e === "single") L.push("Skull-base or other CNS-risk site — chemotherapy is indicated even for a single lesion (Merck).");
        if (g("di")) L.push("<b>Possible diabetes insipidus (ADH deficiency, 5–50%) — endocrinology; hormone replacement</b> (Merck).");
        if (g("lung")) L.push("Lung involvement — chest imaging and specialist review (Merck lists lungs among involved organs).");
        L.push("Biopsy: CD1a, CD207 (langerin); test BRAF V600E (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hlhcrit(el, U) {
      el.innerHTML = `<h4>HLH-2004 criteria (≥ 5 of 8, or a known HLH gene) — Merck</h4>
<div class="checks">${chk("f", "Fever > 38.5 °C for > 7 days")}${chk("s", "Spleen palpable > 3 cm below costal margin")}${chk("c", "Cytopenia in ≥ 2 lines (Hb < 9 g/dL, ANC < 0.1 ×10⁹/L, platelets < 100 ×10⁹/L)")}${chk("t", "Triglycerides > 2.0 mmol/L or fibrinogen < 1.5 g/L")}${chk("h", "Haemophagocytosis in marrow, spleen or nodes")}${chk("nk", "Low or absent NK-cell activity")}${chk("fe", "Ferritin > 500 ng/mL")}${chk("cd", "Soluble CD25 > 2400 U/mL")}${chk("gene", "Known HLH gene mutation (PRF1, UNC13D, STX11…)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["f", "s", "c", "t", "h", "nk", "fe", "cd"].filter(g).length;
        L.push(`Criteria met: <b>${n}/8</b>.`);
        if (g("gene") || n >= 5) L.push("<b>HLH diagnosis met — urgent haematology</b>: etoposide + dexamethasone based therapy, immune suppression, cytokine blockade (e.g. anakinra); transplant for familial/refractory (Merck).");
        else if (n >= 3) L.push("Fewer than 5 — complete the missing tests (ferritin, triglycerides, fibrinogen, sCD25, marrow) (Merck criteria).");
        else L.push("Criteria not met.");
        L.push("Search for trigger: EBV, CMV, other infections, lymphoma/leukaemia, lupus, Still's disease (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hesplan(el, U) {
      el.innerHTML = `<h4>High eosinophils: hypereosinophilic syndrome?</h4>
<div class="row">${num("eos", "Eosinophil count (×10⁹/L)", "e.g. 2.4")}${num("wt", "Weight (kg)", "e.g. 60")}</div>
<div class="checks">${chk("twice", "Raised on ≥ 2 occasions ≥ 2 weeks apart (or ≥ 6 months)")}${chk("organ", "Organ damage: heart, lungs, nerves, skin, clots")}${chk("cause", "Secondary cause excluded (worms incl. Strongyloides, drugs, allergy)")}${chk("urgent", "Very ill: stroke, heart failure, breathless, encephalopathy")}${chk("strongy", "Strongyloides exposure possible / not excluded")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const e = parseFloat(v("eos")), w = parseFloat(v("wt"));
        if (v("eos") !== "" && !(e >= 0 && e < 500)) L.push("Check the eosinophil count (×10⁹/L).");
        else if (e > 1.5) {
          L.push(`Eosinophils ${e} ×10⁹/L — <b>hypereosinophilia</b> (> 1.5) (Merck).`);
          if (g("twice") && g("organ") && g("cause")) L.push("<b>Fits hypereosinophilic syndrome</b> (Merck) — haematology: FIP1L1::PDGFRA testing; imatinib if positive (Merck).");
          else if (!g("cause")) L.push("Exclude secondary (non-haematologic) causes first, including Strongyloides (Merck).");
        } else if (e >= 0) L.push("Count not above 1.5 ×10⁹/L — HES criteria not met (Merck).");
        else L.push("Enter the eosinophil count.");
        if (g("urgent")) {
          const d = w > 0 && w <= 300 ? ` (≈ ${Math.round(w)} mg prednisone for ${Math.round(w)} kg)` : "";
          L.push(`<b>Emergency: high-dose glucocorticoid now — prednisone 1 mg/kg${d} up to methylprednisolone 1 g</b>; repeat daily if eosinophils fall ≥ 50% in 24 h (Merck).`);
        }
        if (g("strongy") && (g("urgent") || e > 1.5)) L.push("<b>Consider Strongyloides before high-dose steroids — steroids can trigger fatal hyperinfection</b> (Merck).");
        L.push("Assess organs: troponin, ECG, echocardiogram, chest imaging, liver tests (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    leadplan(el, U) {
      el.innerHTML = `<h4>Blood lead level: what to do (Merck)</h4>
<div class="row">${sel("who", "Patient", [["child", "Child"], ["adult", "Adult"]])}${num("pb", "Whole-blood lead (µg/dL)", "e.g. 25")}</div>
<div class="checks">${chk("enc", "Encephalopathy: seizures, coma, vomiting, ataxia")}${chk("sym", "Symptoms: abdominal colic, constipation, anaemia, neuropathy")}${chk("xr", "Lead flakes/particles on abdominal X-ray")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const p = parseFloat(v("pb")), child = v("who") === "child";
        if (v("pb") !== "" && !(p >= 0 && p < 1000)) { L.push("Enter a blood lead level in µg/dL (0–1000)."); out.innerHTML = ul(L); return; }
        L.push("<b>Find and remove the source</b> — paint dust, ceramic glazes, traditional medicines or cosmetics, battery recycling, work exposure (Merck; WHO).");
        if (g("enc")) L.push("<b>Encephalopathy — ICU; dimercaprol 75 mg/m² (or 4 mg/kg) IM 4-hourly, first dose before edetate calcium disodium 1000–1500 mg/m²/day IV; toxicologist</b> (Merck).");
        if (g("xr")) L.push("Lead in gut — whole-bowel irrigation until X-ray clear (Merck).");
        if (p >= 0) {
          if (child) {
            if (p > 45) L.push("<b>Child > 45 µg/dL — chelation</b>: without encephalopathy, succimer 10 mg/kg orally 8-hourly × 5 days then 12-hourly × 14 days (Merck)." + (p > 70 ? " <b>> 70: admit</b> (Merck)." : ""));
            else if (p >= 3.5) L.push("Child ≥ 3.5 µg/dL — source removal, retest, monitor; check iron and calcium — deficiency increases lead absorption (WHO).");
            else L.push("Below 3.5 µg/dL — but no level is known to be safe (WHO).");
          } else {
            if (p > 70 && (g("sym") || g("enc"))) L.push("<b>Adult > 70 µg/dL with symptoms — chelation</b> (Merck).");
            else if (p > 50) L.push("Adult > 50 µg/dL — symptoms often appear (Merck); remove from exposure; toxicologist.");
            else L.push("Remove from exposure; repeat level; workplace assessment.");
          }
        } else L.push("Enter the blood lead level.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
