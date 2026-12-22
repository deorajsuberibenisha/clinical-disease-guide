/* Calculators for batch N-140 (22 Dec 2026): tirads, adrinc, diwork, prlwork, steroidcalc.
   Sources as named on each page: ACR TI-RADS white paper 2017 (points: composition 0/1/2; echogenicity 0/1/2/3; shape 0/3; margin 0/2/3;
   echogenic foci 0/1/2/3 additive; TR1 0–1, TR2 2, TR3 3, TR4 4–6, TR5 ≥ 7; FNA TR3 ≥ 2.5 cm, TR4 ≥ 1.5, TR5 ≥ 1.0; follow TR3 ≥ 1.5,
   TR4 ≥ 1.0, TR5 ≥ 0.5 — point table from white paper as recalled, marked); ESE 2023 adrenal incidentaloma (DST ≤ 50 nmol/L; ≤ 10 HU benign;
   &gt; 4 cm + &gt; 20 HU surgery); AVP deficiency reviews 2023/2024 (osmolality cut-offs expert); Endocrine Society 2011 hyperprolactinaemia;
   ESE/ES 2024 glucocorticoid-induced adrenal insufficiency (≥ 3–4 weeks, &gt; 15–25 mg hydrocortisone-equivalent; equivalence expert). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    tirads(el, U) {
      el.innerHTML = `<h4>ACR TI-RADS</h4>
<div class="row">${sel("c", "Composition", [["0", "Cystic / spongiform (0)"], ["1", "Mixed cystic-solid (1)"], ["2", "Solid / almost solid (2)"]])}${sel("e", "Echogenicity", [["0", "Anechoic (0)"], ["1", "Hyper/isoechoic (1)"], ["2", "Hypoechoic (2)"], ["3", "Very hypoechoic (3)"]])}</div>
<div class="row">${sel("s", "Shape", [["0", "Wider-than-tall (0)"], ["3", "Taller-than-wide (3)"]])}${sel("m", "Margin", [["0", "Smooth / ill-defined (0)"], ["2", "Lobulated / irregular (2)"], ["3", "Extrathyroidal extension (3)"]])}${num("sz", "Max diameter (cm)", "e.g. 1.8")}</div>
<div class="checks">${chk("f1", "Macrocalcifications (+1)")}${chk("f2", "Peripheral (rim) calcification (+2)")}${chk("f3", "Punctate echogenic foci (+3)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseInt(U.$(`[data-k=${k}]`, el).value, 10), g = k => U.$(`[data-k=${k}]`, el).checked, sz = parseFloat(U.$("[data-k=sz]", el).value);
        const pts = v("c") + v("e") + v("s") + v("m") + (g("f1") ? 1 : 0) + (g("f2") ? 2 : 0) + (g("f3") ? 3 : 0);
        const tr = pts <= 1 ? 1 : pts === 2 ? 2 : pts === 3 ? 3 : pts <= 6 ? 4 : 5;
        const L = [`Points <b>${pts}</b> → <b>TR${tr}</b> ${["", "benign", "not suspicious", "mildly suspicious", "moderately suspicious", "highly suspicious"][tr]}.`];
        if (!isNaN(sz) && (sz <= 0 || sz > 15)) { out.innerHTML = ul(["Check size (cm)."]); return; }
        const th = { 3: [2.5, 1.5], 4: [1.5, 1.0], 5: [1.0, 0.5] }[tr];
        if (!th) L.push("No FNA or follow-up needed (ACR 2017).");
        else if (isNaN(sz)) L.push(`FNA if ≥ ${th[0]} cm; ultrasound follow-up if ≥ ${th[1]} cm.`);
        else L.push(sz >= th[0] ? `<b>FNA recommended</b> (≥ ${th[0]} cm).` : sz >= th[1] ? `Ultrasound follow-up (≥ ${th[1]} cm, below FNA threshold).` : "Below follow-up threshold — no action by size.");
        L.push("Check TSH first; high-risk history (neck irradiation, MEN2) may justify FNA below thresholds.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    adrinc(el, U) {
      el.innerHTML = `<h4>Adrenal incidentaloma pathway</h4>
<div class="row">${num("sz", "Size (cm)", "e.g. 2.5")}${num("hu", "Unenhanced CT (HU)", "e.g. 8")}${num("dst", "Cortisol after 1 mg DST (nmol/L)", "e.g. 40")}</div>
<div class="checks">${chk("homo", "Homogeneous")}${chk("met", "Metanephrines raised")}${chk("htn", "Hypertension or low potassium")}${chk("cush", "Overt Cushing features")}${chk("frail", "Frail, limited life expectancy")}${chk("ca", "Known extra-adrenal cancer")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const sz = n("sz"), hu = n("hu"), d = n("dst");
        if ((!isNaN(sz) && (sz <= 0 || sz > 30)) || (!isNaN(hu) && (hu < -150 || hu > 150)) || (!isNaN(d) && (d < 0 || d > 2000))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("met")) L.push("<b>Raised metanephrines</b>: phaeochromocytoma — no biopsy; alpha-blockade, surgery.");
        if (g("cush")) L.push("Overt Cushing: confirm and refer for adrenalectomy.");
        if (!isNaN(d)) L.push(d <= 50 ? "DST cortisol ≤ 50 nmol/L: no cortisol excess." : d <= 138 ? "DST 51–138 nmol/L: possible mild autonomous cortisol secretion — screen for diabetes, hypertension, osteoporosis (continuous variable)." : "DST &gt; 138 nmol/L: autonomous cortisol secretion — specialist review (138 cut-off from ESE 2016; 2023 reads DST as continuous).");
        else if (!g("frail")) L.push("Do a 1 mg overnight DST and metanephrines (all patients unless frail).");
        if (g("htn")) L.push("Aldosterone/renin ratio (primary aldosteronism).");
        if (!isNaN(hu)) {
          if (hu <= 10 && g("homo")) L.push("<b>Homogeneous ≤ 10 HU</b>: benign — no further imaging, any size (ESE 2023).");
          else if (!isNaN(sz) && sz > 4 && hu > 20 && !g("homo")) L.push("<b>&gt; 4 cm, &gt; 20 HU, inhomogeneous</b>: surgery usually indicated (carcinoma risk).");
          else L.push("Indeterminate: multidisciplinary review; repeat imaging (e.g. 6–12 months) or surgery.");
        }
        if (g("ca")) L.push("Known cancer: consider metastasis — PET/biopsy only after excluding phaeo.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    diwork(el, U) {
      el.innerHTML = `<h4>Polyuria / diabetes insipidus work-up</h4>
<div class="row">${num("vol", "24 h urine (L)", "e.g. 5")}${num("wt", "Weight (kg)", "e.g. 60")}${num("na", "Serum sodium (mmol/L)", "e.g. 146")}${num("uo", "Urine osmolality (mOsm/kg)", "e.g. 150")}</div>
<div class="checks">${chk("glu", "Glucose high / glycosuria")}${chk("ca", "Calcium high or potassium low")}${chk("li", "Lithium use")}${chk("surg", "Recent pituitary surgery or head injury")}${chk("psy", "Psychiatric history / habitual drinking")}${chk("ddavp", "Urine osmolality rose &gt; 50% after desmopressin")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const vol = n("vol"), wt = n("wt"), na = n("na"), uo = n("uo");
        if ((!isNaN(vol) && (vol < 0 || vol > 30)) || (!isNaN(wt) && (wt < 2 || wt > 250)) || (!isNaN(na) && (na < 100 || na > 190)) || (!isNaN(uo) && (uo < 30 || uo > 1500))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(vol)) { const mlkg = !isNaN(wt) ? vol * 1000 / wt : NaN; L.push((vol > 3 || mlkg > 50) ? `Polyuria confirmed (${vol} L/day${isNaN(mlkg) ? "" : ", " + mlkg.toFixed(0) + " mL/kg"}).` : "Below polyuria threshold (&gt; 3 L/day or &gt; 50 mL/kg — expert)."); }
        if (g("glu")) L.push("Glucose: osmotic diuresis — diabetes mellitus.");
        if (g("ca")) L.push("Hypercalcaemia/hypokalaemia: AVP resistance — correct cause.");
        if (!isNaN(uo)) L.push(uo < 300 ? "Urine osmolality &lt; 300: water diuresis — DI or primary polydipsia." : uo > 800 ? "Urine osmolality &gt; 800: concentrating ability intact — DI unlikely." : "Urine 300–800: partial forms or solute diuresis — formal test.");
        if (!isNaN(na)) L.push(na > 145 ? "High sodium with dilute urine favours DI (check water access)." : na < 137 ? "Low-normal sodium favours primary polydipsia — do NOT give desmopressin empirically." : "Normal sodium: needs stimulated copeptin or water deprivation test.");
        if (g("li")) L.push("Lithium: AVP resistance likely.");
        if (g("surg")) L.push("After pituitary surgery/head injury: AVP deficiency — monitor Na 4–6 hourly, desmopressin if confirmed.");
        if (g("psy")) L.push("Consider primary polydipsia.");
        if (g("ddavp")) L.push("Response to desmopressin: AVP deficiency (central).");
        out.innerHTML = ul(L.length ? L : ["Enter values."]);
      };
      wire(el, go);
    },

    prlwork(el, U) {
      el.innerHTML = `<h4>Raised prolactin</h4>
<div class="row">${num("prl", "Prolactin", "e.g. 120")}${sel("u", "Unit", [["ng", "ng/mL (µg/L)"], ["mu", "mIU/L"]])}</div>
<div class="checks">${chk("preg", "Pregnant / breastfeeding")}${chk("drug", "Antipsychotic, metoclopramide, domperidone, antidepressant, opioid, verapamil")}${chk("tsh", "TSH high")}${chk("ckd", "CKD / cirrhosis")}${chk("sym", "Symptoms (galactorrhoea, amenorrhoea, low libido)")}${chk("vis", "Headache / visual field loss")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked; let p = parseFloat(U.$("[data-k=prl]", el).value); const L = [];
        if (isNaN(p)) { out.innerHTML = ul(["Enter prolactin."]); return; }
        if (p < 0 || p > 200000) { out.innerHTML = ul(["Check value."]); return; }
        if (U.$("[data-k=u]", el).value === "mu") p = p / 21.2;
        L.push(`Prolactin ≈ <b>${p.toFixed(0)} ng/mL</b> (mIU/L ÷ 21.2).`);
        if (p <= 25) { L.push("Within usual range (≤ ~25 ng/mL women; lab-specific)."); out.innerHTML = ul(L); return; }
        if (g("preg")) L.push("Pregnancy/breastfeeding: physiological.");
        if (g("tsh")) L.push("Treat hypothyroidism and recheck.");
        if (g("ckd")) L.push("CKD/cirrhosis raise prolactin.");
        if (g("drug")) L.push(g("sym") ? "Drug-induced, symptomatic: stop for 3 days or switch (with prescriber/psychiatry), recheck (Endocrine Society)." : "Drug-induced, asymptomatic: no treatment needed.");
        if (!g("sym") && !g("drug")) L.push("Asymptomatic: check macroprolactin.");
        if (!g("drug") && !g("preg") && !g("tsh")) L.push("No explanatory cause: pituitary MRI.");
        if (p > 250) L.push("&gt; 250 ng/mL strongly suggests prolactinoma (exceptions exist).");
        else if (p < 100 && g("vis")) L.push("Modest rise + mass symptoms: stalk compression by non-secreting tumour possible; ask lab about hook effect with large tumours.");
        if (g("vis")) L.push("Visual symptoms: urgent visual fields and MRI.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    steroidcalc(el, U) {
      el.innerHTML = `<h4>Steroid equivalence and suppression risk</h4>
<div class="row">${sel("drug", "Steroid", [["pred", "Prednisolone"], ["hc", "Hydrocortisone"], ["mp", "Methylprednisolone"], ["dex", "Dexamethasone"]])}${num("dose", "Daily dose (mg)", "e.g. 10")}${num("wk", "Duration (weeks)", "e.g. 8")}</div>
<div class="checks">${chk("ill", "Now febrile/unwell")}${chk("vom", "Vomiting / cannot take tablets / collapse")}${chk("surg", "Planned surgery")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, dose = parseFloat(v("dose")), wk = parseFloat(v("wk")), L = [];
        if (isNaN(dose)) { out.innerHTML = ul(["Enter dose."]); return; }
        if (dose <= 0 || dose > 1000 || (!isNaN(wk) && (wk < 0 || wk > 1040))) { out.innerHTML = ul(["Check values."]); return; }
        const f = { pred: 1, hc: 0.25, mp: 1.25, dex: 6.67 }[v("drug")], pe = dose * f, hce = pe * 4;
        L.push(`≈ <b>${pe.toFixed(1)} mg prednisolone</b> ≈ ${hce.toFixed(0)} mg hydrocortisone per day (conventional equivalence).`);
        const risk = (!isNaN(wk) && wk >= 3) && hce > 15;
        L.push(risk ? "<b>Adrenal suppression expected</b> (≥ 3–4 weeks and &gt; 15–25 mg hydrocortisone-equivalent — ESE/ES 2024): do not stop suddenly; steroid card; sick-day rules." : isNaN(wk) ? "Enter duration to assess suppression risk." : "Below guideline exposure thresholds — suppression less likely (still taper if long or repeated courses, or dexamethasone).");
        if (risk && !isNaN(wk) && wk >= 12) L.push("≥ 3 months: calcium/vitamin D; assess fracture risk (bisphosphonate if high); glucose, BP, eyes.");
        if (g("vom")) L.push("<b>Vomiting/collapse</b>: hydrocortisone 100 mg IM/IV now, then hospital (adrenal crisis).");
        else if (g("ill")) L.push("Febrile illness: double the oral dose until recovered (sick-day rule, expert).");
        if (g("surg")) L.push("Surgery: hydrocortisone cover per anaesthetic protocol (e.g. 100 mg at induction).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
