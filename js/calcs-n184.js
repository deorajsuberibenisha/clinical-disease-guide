/* Calculators for batch N-184 (23 Dec 2026): hrscheck, mguscalc, barrettcheck, psccheck, hypopitcheck.
   Sources as named on each page: ICA 2015 / ICA–ADQI HRS; Mayo MGUS model; BSG/NICE/ESGE Barrett's;
   AASLD/BSG/EASL PSC; Endocrine Society hypopituitarism 2016. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    hrscheck(el, U) {
      build(el, U, "AKI in cirrhosis — ICA steps", [["base", "Baseline creatinine (µmol/L)", "e.g. 80"], ["now", "Current creatinine (µmol/L)", "e.g. 150"], ["wt", "Weight (kg) for albumin dose", "e.g. 60"]],
        [["asc", "Cirrhosis with ascites"], ["alb2", "No response after 2 days diuretic withdrawal + albumin"], ["shock", "Shock"], ["neph", "Recent nephrotoxins (NSAIDs, aminoglycosides, contrast)"], ["struct", "Proteinuria &gt; 500 mg/day, haematuria or abnormal kidney ultrasound"], ["inf", "Infection / SBP / GI bleed"]],
        (v, g) => {
          const b = v("base"), n = v("now"), w = v("wt"), L = [];
          if ((!isNaN(b) && (b < 10 || b > 2000)) || (!isNaN(n) && (n < 10 || n > 2000)) || (!isNaN(w) && (w < 20 || w > 250))) return null;
          if (isNaN(b) || isNaN(n)) return ["Enter baseline and current creatinine."];
          const aki = (n - b >= 26.5) || (n >= 1.5 * b);
          if (!aki) return [`Creatinine change ${n - b} µmol/L: does not meet ICA AKI criteria — monitor.`];
          const st = n >= 3 * b ? 3 : n >= 2 * b ? 2 : 1;
          L.push(`<b>AKI (ICA stage ${st})</b>.`);
          if (g("inf")) L.push("Treat infection/bleeding (diagnostic paracentesis; antibiotics).");
          L.push("Stop diuretics, NSAIDs, nephrotoxins; review beta-blocker if hypotensive.");
          if (!g("alb2")) L.push(`Albumin 1 g/kg/day for 2 days${!isNaN(w) ? ` = ${Math.min(100, Math.round(w))} g/day` : ""} (max 100 g).`);
          else if (g("asc") && !g("shock") && !g("neph") && !g("struct")) L.push("<b>Meets HRS-AKI criteria: terlipressin + albumin (20–40 g/day)</b>; noradrenaline + albumin in ICU if terlipressin unavailable; refer for transplant.");
          else L.push("Criteria not met (shock, nephrotoxins, structural disease or no ascites): consider ATN/other AKI causes.");
          return L;
        });
    },

    mguscalc(el, U) {
      build(el, U, "MGUS Mayo risk", [["m", "M-protein (g/L)", "e.g. 8"], ["flc", "Serum FLC ratio (κ/λ)", "e.g. 1.2"], ["pc", "Marrow plasma cells (% if known)", "e.g. 5"]],
        [["nong", "Non-IgG (IgA or IgM)"], ["crab", "CRAB: hypercalcaemia, renal failure, anaemia or bone lesions"], ["prot", "Proteinuria / nephrotic / unexplained CKD"], ["neuro", "Peripheral neuropathy"]],
        (v, g) => {
          const m = v("m"), f = v("flc"), p = v("pc"), L = [];
          if ((!isNaN(m) && (m < 0 || m > 150)) || (!isNaN(f) && (f <= 0 || f > 1000)) || (!isNaN(p) && (p < 0 || p > 100))) return null;
          if (g("crab")) return ["<b>CRAB feature: not MGUS — urgent myeloma work-up</b> (haematology)."];
          if (!isNaN(m) && m >= 30 || !isNaN(p) && p >= 10) L.push("M-protein ≥ 30 g/L or PC ≥ 10%: <b>smouldering myeloma</b> range — haematology.");
          if (isNaN(m)) { if (!L.length) L.push("Enter M-protein."); return L; }
          const abn = !isNaN(f) && (f < 0.26 || f > 1.65);
          const n = (m >= 15 ? 1 : 0) + (g("nong") ? 1 : 0) + (abn ? 1 : 0);
          const grp = n === 0 ? "low" : n === 1 ? "low-intermediate" : n === 2 ? "high-intermediate" : "high";
          L.push(`Mayo risk factors: ${n}/3 — <b>${grp} risk</b>${isNaN(f) ? " (FLC ratio not entered)" : ""}.`);
          L.push(n === 0 ? "Repeat at 6 months; if stable, every 2–3 years (or on symptoms). Marrow usually not needed." : "Repeat at 6 months then yearly; consider marrow and imaging (especially if ≥ 2 factors).");
          if (g("nong") ) L.push("IgM: CT for lymphadenopathy/splenomegaly (Waldenström/lymphoma).");
          if (g("prot")) L.push("<b>Renal involvement: urine protein quantification, consider kidney biopsy (AL amyloid/MGRS).</b>");
          if (g("neuro")) L.push("Neuropathy: anti-MAG (IgM), consider amyloid/POEMS — neurology/haematology.");
          L.push("Re-evaluate if M-protein rises ≥ 50% (≥ 5 g/L).");
          return L;
        });
    },

    barrettcheck(el, U) {
      build(el, U, "Barrett's oesophagus plan", [["m", "Prague M length (cm)", "e.g. 4"], ["age", "Age (years)", "e.g. 60"]],
        [["im", "Intestinal metaplasia on biopsy"], ["ind", "Indefinite for dysplasia"], ["lgd", "Low-grade dysplasia (confirmed by second pathologist)"], ["hgd", "High-grade dysplasia / intramucosal cancer"], ["vis", "Visible lesion / nodule"], ["oes", "Active oesophagitis at endoscopy"], ["frail", "Frail / unfit for endoscopic therapy"]],
        (v, g) => {
          const m = v("m"), a = v("age"), L = [];
          if ((!isNaN(m) && (m < 0 || m > 25)) || (!isNaN(a) && (a < 10 || a > 110))) return null;
          if (g("frail")) return ["Unfit for therapy: surveillance usually not appropriate — symptom control with PPI."];
          if (!isNaN(m) && m < 1) return ["&lt; 1 cm: irregular Z-line — not Barrett's; no surveillance."];
          if (g("oes")) L.push("Oesophagitis: 8–12 weeks high-dose PPI, then repeat endoscopy with biopsies.");
          if (g("vis") || g("hgd")) L.push("<b>HGD/visible lesion: endoscopic resection at expert centre, then ablation of residual Barrett's</b>.");
          else if (g("lgd")) L.push("Confirmed LGD: <b>radiofrequency ablation</b> (or 6-monthly surveillance).");
          else if (g("ind")) L.push("Indefinite: optimise PPI, repeat endoscopy at 6 months.");
          else if (!isNaN(m)) L.push(m >= 3 ? `M ${m} cm (long segment), no dysplasia: surveillance every 2–3 years (NICE/BSG).` : g("im") ? `M ${m} cm (short segment) with IM: surveillance every 3–5 years.` : `M ${m} cm without IM: repeat biopsies; surveillance may not be needed.`);
          L.push("Seattle protocol biopsies (4-quadrant every 2 cm + targeted); PPI for reflux; weight loss, stop smoking.");
          return L;
        });
    },

    psccheck(el, U) {
      build(el, U, "PSC surveillance and alerts", [["alp", "ALP (× upper limit of normal)", "e.g. 2.5"]],
        [["ibd", "Inflammatory bowel disease"], ["large", "Large-duct PSC"], ["strict", "New/progressive dominant stricture"], ["ca199", "Rising CA19-9 / weight loss / worsening jaundice"], ["fever", "Fever, rigors, RUQ pain (cholangitis)"], ["polyp", "Gallbladder polyp ≥ 8 mm"], ["igg4", "Raised serum IgG4"], ["cirr", "Cirrhosis / portal hypertension"]],
        (v, g) => {
          const a = v("alp"), L = [];
          if (!isNaN(a) && (a < 0 || a > 50)) return null;
          if (g("igg4")) L.push("Raised IgG4: exclude <b>IgG4-related sclerosing cholangitis</b> (steroid-responsive).");
          if (g("fever")) L.push("<b>Cholangitis: blood cultures, antibiotics</b>; imaging for obstruction.");
          if (g("strict") || g("ca199")) L.push("<b>Suspect cholangiocarcinoma: ERCP with brushings/biopsy/FISH</b>; dilate benign dominant stricture.");
          if (g("polyp")) L.push("Gallbladder polyp ≥ 8 mm: cholecystectomy.");
          L.push(g("large") ? "Yearly ultrasound and/or MRI/MRCP for cholangiocarcinoma and gallbladder cancer." : "Small-duct PSC: lower cancer risk; periodic review.");
          L.push(g("ibd") ? "IBD: annual surveillance colonoscopy." : "Colonoscopy with biopsies to look for colitis (repeat every ~5 years if negative).");
          if (g("cirr")) L.push("Cirrhosis: HCC/varices surveillance; transplant assessment.");
          if (!isNaN(a)) L.push(`ALP ${a}× ULN: track trend; UDCA not routine (AASLD allows 13–23 mg/kg/day if ALP falls).`);
          L.push("Bone density, fat-soluble vitamins; itch — cholestyramine/rifampicin.");
          return L;
        });
    },

    hypopitcheck(el, U) {
      build(el, U, "Hypopituitarism replacement helper", [["cort", "9 am cortisol (nmol/L)", "e.g. 90"], ["ft4", "Free T4 (pmol/L)", "e.g. 9"], ["tsh", "TSH (mU/L)", "e.g. 1.2"], ["na", "Sodium (mmol/L)", "e.g. 130"]],
        [["onhc", "Already on hydrocortisone"], ["sick", "Vomiting/acute illness or surgery planned"], ["poly", "Polyuria, thirst (possible DI)"], ["head", "Sudden headache/visual loss (apoplexy)"], ["pph", "Previous major postpartum haemorrhage"]],
        (v, g) => {
          const c = v("cort"), f = v("ft4"), t = v("tsh"), n = v("na"), L = [];
          if ((!isNaN(c) && (c < 0 || c > 3000)) || (!isNaN(f) && (f < 0 || f > 100)) || (!isNaN(t) && (t < 0 || t > 200)) || (!isNaN(n) && (n < 90 || n > 190))) return null;
          if (g("head")) L.push("<b>Possible pituitary apoplexy: IV hydrocortisone 100 mg now, urgent MRI and neurosurgery.</b>");
          let acth = false;
          if (!isNaN(c) && !g("onhc")) {
            if (c < 100) { acth = true; L.push(`Cortisol ${c}: <b>ACTH deficiency likely — start hydrocortisone</b> (15–25 mg/day divided), sick-day rules, card.`); }
            else if (c < 450) L.push(`Cortisol ${c}: indeterminate — dynamic test (synacthen ≥ 6 weeks after insult, or ITT); assay-dependent cut-offs.`);
            else L.push(`Cortisol ${c}: adequate ACTH reserve likely.`);
          }
          if (!isNaN(f)) {
            const low = f < 12;
            if (low && !isNaN(t) && t < 5) L.push(`fT4 ${f} with inappropriately normal/low TSH: <b>central hypothyroidism</b> — levothyroxine ${acth || g("onhc") ? "" : "only after cortisol deficiency excluded/treated; "}titrate to fT4 upper half of range.`);
            else if (low) L.push(`fT4 ${f} with raised TSH: primary hypothyroidism.`);
            else if (g("onhc") || acth) L.push("On levothyroxine: aim fT4 upper half of reference range (ignore TSH).");
          }
          if (!isNaN(n) && n < 133) L.push(`Na ${n}: consider cortisol deficiency (and SIADH/hypothyroidism).`);
          if (g("sick") && (g("onhc") || acth)) L.push("<b>Sick-day: double/triple oral dose; if vomiting give 100 mg IM/IV hydrocortisone and attend hospital.</b>");
          if (g("poly")) L.push("Polyuria: check sodium/osmolalities — DI may be unmasked after starting hydrocortisone; desmopressin.");
          if (g("pph")) L.push("History of PPH: consider Sheehan syndrome — test all axes.");
          if (!L.length) L.push("Enter results or tick features.");
          return L;
        });
    }
  });
})();
