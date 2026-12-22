/* Calculators for batch N-158 (22 Dec 2026): cxrcheck, csfcalc, fbccalc, coagcalc, tftcalc.
   Sources as named on each page: StatPearls/RCEM chest radiograph (quality, ABCDE; signs standard); Merck/PMC CSF tables (bacterial/viral/TB
   patterns; traumatic-tap correction recalled); BMJ BP/LITFL FBC (MCV classification; ranges lab-dependent); mixing-study reviews (pattern
   table recalled); TFT pattern review (thresholds recalled). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    cxrcheck(el, U) {
      el.innerHTML = `<h4>Chest X-ray findings checklist</h4>
<div class="row">${sel("view", "View", [["pa", "PA erect"], ["ap", "AP / supine"]])}</div>
<div class="checks">${chk("rot", "Rotated / poor inspiration / poorly penetrated")}${chk("cons", "Opacity with air bronchogram")}${chk("sil", "Lost heart or diaphragm border")}${chk("vol", "Volume loss, trachea/fissure pulled toward opacity")}${chk("men", "Blunted angle / meniscus")}${chk("ptx", "Pleural line with no markings beyond")}${chk("shift", "Mediastinum pushed away")}${chk("oed", "Bat-wing shadowing, Kerley B lines, big heart")}${chk("cav", "Upper-zone cavity or nodules")}${chk("nod", "Single round nodule/mass")}${chk("gas", "Free gas under diaphragm")}${chk("ng", "NG tube not below diaphragm / in bronchus")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("rot")) L.push("Technically limited film: interpret cautiously; repeat if decision depends on it.");
        if (v("view") === "ap") L.push("AP/supine: heart size not assessable; effusion may layer; pneumothorax may be anterior (deep sulcus).");
        if (g("ptx") && g("shift")) L.push("<b>Tension pneumothorax</b> pattern — needle/finger decompression now (clinical diagnosis; do not wait for film).");
        else if (g("ptx")) L.push("<b>Pneumothorax</b>: measure rim, see pneumothorax-adult.");
        if (g("gas")) L.push("<b>Pneumoperitoneum</b>: perforated viscus — surgical review.");
        if (g("ng")) L.push("<b>Misplaced NG tube</b>: do not feed; remove/reposition.");
        if (g("vol")) L.push("<b>Collapse</b>: look for obstructing cause (mucus plug, tumour, foreign body); bronchoscopy/CT if persistent.");
        else if (g("cons") || g("sil")) L.push("<b>Consolidation</b>" + (g("sil") ? " — silhouette sign localises lobe (heart border = middle lobe/lingula; diaphragm = lower lobe)" : "") + ": treat as pneumonia if clinical picture fits.");
        if (g("men")) L.push("<b>Pleural effusion</b>: ultrasound, consider tap (see pleural-effusion-adult).");
        if (g("oed")) L.push("<b>Pulmonary oedema</b>: heart failure/fluid overload — ECG, BNP/echo.");
        if (g("cav")) L.push("<b>TB likely</b>: sputum GeneXpert ×2, isolate.");
        if (g("nod")) L.push("<b>Nodule/mass</b>: compare old films; CT (see pulmonary-nodule, lung-cancer-adult).");
        if (!L.length) L.push("No findings ticked: complete review areas (apices, hila, behind heart, below diaphragm, bones) before calling normal.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    csfcalc(el, U) {
      el.innerHTML = `<h4>CSF interpretation</h4>
<div class="row">${num("op", "Opening pressure (cm H₂O)", "e.g. 28")}${num("wbc", "White cells (/µL)", "e.g. 350")}${num("pn", "Neutrophils (%)", "e.g. 80")}${num("rbc", "Red cells (/µL)", "e.g. 0")}${num("pr", "Protein (g/L)", "e.g. 1.8")}${num("cg", "CSF glucose (mmol/L)", "e.g. 1.5")}${num("bg", "Blood glucose (mmol/L)", "e.g. 6")}${sel("age", "Age group", [["a", "Adult/child"], ["n", "Neonate"]])}</div>
<div class="checks">${chk("abx", "Antibiotics before LP")}${chk("hiv", "HIV / immunosuppressed")}${chk("gram", "Gram stain shows organisms")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const op = v("op"), w = v("wbc"), pn = v("pn"), rbc = v("rbc"), pr = v("pr"), cg = v("cg"), bg = v("bg"), neo = U.$("[data-k=age]", el).value === "n", L = [];
        if ((!isNaN(op) && (op < 0 || op > 80)) || (!isNaN(w) && (w < 0 || w > 100000)) || (!isNaN(pn) && (pn < 0 || pn > 100)) || (!isNaN(rbc) && (rbc < 0 || rbc > 2000000)) || (!isNaN(pr) && (pr < 0 || pr > 30)) || (!isNaN(cg) && (cg < 0 || cg > 30)) || (!isNaN(bg) && (bg < 0.5 || bg > 60))) { out.innerHTML = ul(["Check values."]); return; }
        let wc = w;
        if (!isNaN(w) && !isNaN(rbc) && rbc > 500) { wc = Math.max(0, w - rbc / 700); L.push(`Traumatic tap correction (~1 WBC per 700 RBC): corrected WBC ≈ <b>${Math.round(wc)}</b>/µL (approximate).`); }
        const ratio = !isNaN(cg) && !isNaN(bg) ? cg / bg : NaN;
        if (!isNaN(ratio)) L.push(`CSF:blood glucose ratio <b>${ratio.toFixed(2)}</b>${ratio < 0.4 ? " — low" : ratio < 0.6 ? " — borderline" : " — normal"}.`);
        else if (!isNaN(cg)) L.push("Paired blood glucose needed to interpret CSF glucose.");
        if (!isNaN(op)) L.push(`Opening pressure ${op} cm${op > 25 ? " — <b>raised</b> (bacterial, TB, cryptococcal, IIH)" : " — normal"}.`);
        const limit = neo ? 20 : 5, plim = neo ? 1.0 : 0.45;
        if (!isNaN(wc)) {
          if (wc <= limit) {
            if (!isNaN(pr) && pr > plim) L.push("Normal cells, high protein: albuminocytological dissociation — Guillain-Barré, spinal block, diabetes.");
            else L.push("No pleocytosis.");
          } else {
            const neut = !isNaN(pn) && pn >= 50, low = !isNaN(ratio) && ratio < 0.4;
            if (neut || g("gram") || (wc > 1000)) L.push(`<b>Bacterial meningitis pattern</b>${g("abx") ? " (pre-treated)" : ""}: IV ceftriaxone ± dexamethasone, cultures.`);
            else if (low || (!isNaN(pr) && pr > 1.5)) L.push(`<b>Lymphocytic with ${low ? "low glucose" : "high protein"}</b>: TB${g("hiv") ? " or cryptococcal (CrAg)" : " or fungal"}, or partially treated bacterial — GeneXpert, consider starting ATT.`);
            else L.push("<b>Lymphocytic, normal glucose</b>: viral meningitis/encephalitis likely — HSV/enterovirus PCR; aciclovir if encephalitic.");
          }
        }
        if (g("hiv")) L.push("HIV: send cryptococcal antigen even if CSF looks bland.");
        if (!isNaN(rbc) && rbc > 500 && (isNaN(w) || w < 50)) L.push("Red cells: compare tube 1 vs 4; xanthochromia ≥ 12 h after headache suggests SAH.");
        if (!L.length) L.push("Enter results.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    fbccalc(el, U) {
      el.innerHTML = `<h4>FBC interpreter (adult ranges)</h4>
<div class="row">${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}${num("hb", "Hb (g/L)", "e.g. 95")}${num("mcv", "MCV (fL)", "e.g. 68")}${num("wbc", "WBC (×10⁹/L)", "e.g. 12")}${num("neu", "Neutrophils", "e.g. 9")}${num("lym", "Lymphocytes", "e.g. 2")}${num("eos", "Eosinophils", "e.g. 0.3")}${num("plt", "Platelets", "e.g. 450")}</div>
<div class="checks">${chk("preg", "Pregnant")}${chk("fev", "Fever")}${chk("blast", "Blasts or fragments on film")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const f = U.$("[data-k=sex]", el).value === "f", hb = v("hb"), mcv = v("mcv"), w = v("wbc"), n = v("neu"), ly = v("lym"), eo = v("eos"), p = v("plt"), L = [];
        if ((!isNaN(hb) && (hb < 20 || hb > 250)) || (!isNaN(mcv) && (mcv < 40 || mcv > 150)) || (!isNaN(w) && (w < 0 || w > 500)) || (!isNaN(n) && (n < 0 || n > 400)) || (!isNaN(ly) && (ly < 0 || ly > 400)) || (!isNaN(eo) && (eo < 0 || eo > 100)) || (!isNaN(p) && (p < 0 || p > 3000))) { out.innerHTML = ul(["Check values."]); return; }
        let low = 0;
        const hbLow = g("preg") ? 110 : f ? 120 : 130;
        if (!isNaN(hb)) {
          if (hb < hbLow) { low++;
            let t = `<b>Anaemia</b> (Hb ${hb} &lt; ${hbLow})`;
            if (!isNaN(mcv)) t += mcv < 80 ? " — microcytic: ferritin; Hb electrophoresis if ferritin normal (thalassaemia)" : mcv > 100 ? " — macrocytic: B12, folate, LFT, TSH, alcohol, film, reticulocytes" : " — normocytic: reticulocytes, U&amp;E, haemolysis screen, bleeding source";
            L.push(t + "."); if (hb < 70) L.push("Hb &lt; 70 g/L: consider transfusion if symptomatic/bleeding.");
          } else if (hb > (f ? 165 : 185)) L.push("High Hb: dehydration, smoking, hypoxia, altitude, polycythaemia vera.");
        }
        if (!isNaN(n)) { if (n < 1.5) { low++; L.push(`<b>Neutropenia</b> (${n})${n < 0.5 ? " — severe" : ""}${g("fev") && n < 1 ? ": <b>febrile neutropenia — antibiotics within 1 h</b>" : ""}.`); } else if (n > 7.5) L.push(`Neutrophilia (${n}): infection, steroids, inflammation${n > 50 ? ", or CML — film" : ""}.`); }
        else if (!isNaN(w)) { if (w < 4) L.push("Low WBC: get differential."); else if (w > 11) L.push("High WBC: get differential."); }
        if (!isNaN(ly)) { if (ly > 5) L.push("Lymphocytosis: viral (EBV, pertussis); persistent &gt; 5 in adult → film for CLL."); else if (ly < 1) L.push("Lymphopenia: HIV, steroids, sepsis, lymphoma."); }
        if (!isNaN(eo) && eo > 0.5) L.push(`Eosinophilia (${eo})${eo > 1.5 ? " — marked" : ""}: parasites (stool, Strongyloides serology), allergy, drugs, Addison, lymphoma.`);
        if (!isNaN(p)) { if (p < 150) { low++; L.push(`Thrombocytopenia (${p})${p < 20 ? " — high bleeding risk" : ""}: repeat (citrate) to exclude clumping; see thrombocytopenia-approach.`); } else if (p > 450) L.push("Thrombocytosis: reactive (iron deficiency, infection, bleeding) or myeloproliferative if persistent &gt; 450 without cause."); }
        if (low >= 2) L.push("<b>Two or more cytopenias</b>: urgent film and haematology (marrow failure/infiltration, B12/folate, hypersplenism).");
        if (g("blast")) L.push("<b>Blasts/fragments</b>: same-day haematology (leukaemia, TTP/HUS/DIC).");
        if (!L.length) L.push("Values within adult ranges (check lab ranges and trend).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    coagcalc(el, U) {
      el.innerHTML = `<h4>Clotting screen pattern</h4>
<div class="row">${num("pt", "PT (s)", "e.g. 13")}${num("ptn", "PT upper normal (s)", "e.g. 14")}${num("aptt", "APTT (s)", "e.g. 48")}${num("apn", "APTT upper normal (s)", "e.g. 35")}${num("fib", "Fibrinogen (g/L)", "e.g. 3")}${num("plt", "Platelets (×10⁹/L)", "e.g. 250")}${sel("mix", "APTT mixing study", [["", "Not done"], ["c", "Corrects (and stays corrected)"], ["n", "Does not correct"], ["l", "Corrects, then prolongs after incubation"]])}</div>
<div class="checks">${chk("hep", "On heparin / sample from line")}${chk("warf", "On warfarin")}${chk("doac", "On DOAC")}${chk("liver", "Liver disease")}${chk("sep", "Sepsis / obstetric / trauma emergency")}${chk("bleed", "Bleeding history")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const pt = v("pt"), ptn = v("ptn") || 14, ap = v("aptt"), apn = v("apn") || 35, fib = v("fib"), p = v("plt"), mix = U.$("[data-k=mix]", el).value, L = [];
        if ((!isNaN(pt) && (pt < 5 || pt > 200)) || (!isNaN(ap) && (ap < 10 || ap > 300)) || (!isNaN(fib) && (fib < 0 || fib > 15)) || (!isNaN(p) && (p < 0 || p > 3000)) || ptn < 8 || ptn > 30 || apn < 20 || apn > 60) { out.innerHTML = ul(["Check values."]); return; }
        const lp = pt > ptn, la = ap > apn;
        if (isNaN(pt) && isNaN(ap)) { out.innerHTML = ul(["Enter PT and/or APTT."]); return; }
        if ((fib < 1.5 || p < 100) && lp && la) L.push("<b>DIC / consumptive coagulopathy</b> pattern: D-dimer, film; treat cause; cryoprecipitate if fibrinogen &lt; 1.5 and bleeding.");
        else if (lp && la) L.push("Both prolonged: liver disease, severe vitamin K deficiency, DOAC/warfarin excess, factor X/V/II deficiency" + (g("sep") ? ", early DIC" : "") + ".");
        else if (lp) L.push("<b>Isolated long PT</b>: warfarin, vitamin K deficiency, early liver disease, factor VII deficiency" + (g("warf") ? " — consistent with warfarin" : "") + ".");
        else if (la) {
          if (g("hep")) L.push("<b>Isolated long APTT</b> with heparin/line sample: repeat by venepuncture; anti-Xa level.");
          else L.push("<b>Isolated long APTT</b>: heparin, lupus anticoagulant, haemophilia A/B, factor XI/XII deficiency, von Willebrand.");
          if (mix === "c") L.push("Corrects: <b>factor deficiency</b> — factor VIII, IX, XI, XII assays" + (g("bleed") ? " (bleeding → VIII/IX/XI)" : " (no bleeding → XII likely)") + ".");
          else if (mix === "n") L.push("Does not correct: <b>inhibitor</b> — lupus anticoagulant (dRVVT; thrombosis risk) or specific inhibitor.");
          else if (mix === "l") L.push("Time-dependent: <b>factor VIII inhibitor</b> (acquired haemophilia) — urgent haematology.");
          else L.push("Next: 1:1 mixing study (immediate and incubated).");
        } else L.push("PT and APTT normal: if bleeding, check platelet function, von Willebrand screen, factor XIII, fibrinogen.");
        if (g("doac")) L.push("DOACs affect PT/APTT variably — use drug-specific anti-Xa or dilute thrombin time.");
        if (g("liver")) L.push("Liver disease: INR overestimates bleeding risk; viscoelastic testing if available.");
        if (!isNaN(fib) && fib < 1.5) L.push(`Fibrinogen ${fib} g/L low.`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    tftcalc(el, U) {
      el.innerHTML = `<h4>Thyroid function pattern</h4>
<div class="row">${num("tsh", "TSH (mU/L)", "e.g. 7.2")}${num("t4", "Free T4 (pmol/L)", "e.g. 14")}${num("t3", "Free T3 (pmol/L), optional", "e.g. 5")}${num("tl", "fT4 lower normal", "e.g. 12")}${num("tu", "fT4 upper normal", "e.g. 22")}</div>
<div class="checks">${chk("ill", "Acutely unwell / ICU")}${chk("preg", "Pregnant or planning")}${chk("biot", "Taking biotin")}${chk("lt4", "On levothyroxine")}${chk("pit", "Known pituitary disease")}${chk("ami", "On amiodarone or lithium")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const tsh = v("tsh"), t4 = v("t4"), t3 = v("t3"), lo = v("tl") || 12, hi = v("tu") || 22, L = [];
        if ((!isNaN(tsh) && (tsh < 0 || tsh > 500)) || (!isNaN(t4) && (t4 < 0 || t4 > 150)) || (!isNaN(t3) && (t3 < 0 || t3 > 60)) || lo >= hi) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(tsh)) { out.innerHTML = ul(["Enter TSH."]); return; }
        const tU = g("preg") ? 4.0 : 4.5, tL = 0.4;
        const T4 = isNaN(t4) ? "?" : t4 < lo ? "low" : t4 > hi ? "high" : "normal";
        if (g("biot")) L.push("Biotin can distort immunoassays: stop for 2 days and repeat before acting.");
        if (g("ill")) L.push("Acute illness: abnormal TFTs common (non-thyroidal illness) — repeat after recovery unless strong suspicion.");
        if (tsh > tU) {
          if (T4 === "low") L.push("<b>Primary hypothyroidism</b>: TPO antibodies; levothyroxine.");
          else if (T4 === "high") L.push("High TSH with high fT4: <b>TSH-oma or thyroid hormone resistance</b>, or assay interference — specialist.");
          else L.push(`<b>Subclinical hypothyroidism</b> (TSH ${tsh})${tsh > 10 ? ": treat (TSH &gt; 10)" : g("preg") ? ": treat in pregnancy/planning" : ": repeat with TPO antibodies in 6–12 weeks"}${g("lt4") ? " — on levothyroxine: check adherence, timing, dose" : ""}.`);
        } else if (tsh < tL) {
          if (T4 === "high" || (!isNaN(t3) && t3 > 6.5)) L.push(`<b>Hyperthyroidism</b>${T4 === "normal" ? " (T3 toxicosis)" : ""}: TRAb, ultrasound/uptake; beta-blocker for symptoms.`);
          else if (T4 === "low") L.push("<b>Low TSH + low fT4</b>: central hypothyroidism or non-thyroidal illness — morning cortisol, pituitary hormones.");
          else L.push(`<b>Subclinical hyperthyroidism</b>${g("lt4") ? " — likely over-replacement: reduce levothyroxine" : ": repeat in 6–12 weeks; treat if TSH &lt; 0.1 and older/AF/osteoporosis"}.`);
        } else {
          if (T4 === "low") L.push(g("pit") ? "<b>Central hypothyroidism</b> (normal TSH, low fT4): check cortisol first; monitor by fT4." : "Normal TSH, low fT4: central hypothyroidism possible — pituitary assessment.");
          else if (T4 === "high") L.push("Normal TSH, high fT4: assay interference, heparin, amiodarone, TSH-oma — repeat on different platform.");
          else L.push("<b>Euthyroid</b>.");
        }
        if (g("ami")) L.push("Amiodarone/lithium: can cause hypo- or hyperthyroidism; amiodarone raises fT4 modestly.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
