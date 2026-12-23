/* Calculators for batch N-175 (23 Dec 2026): apscheck, rpfcheck, ncscheck2, sscheck, cuacheck.
   Sources as named on each page: Frontiers Pediatr 2021 APECED; Nat Rev Endocrinol 2010 APS; RPF reviews (PMC5149574);
   nutcracker reviews (EJVES 2017, CDT 2021: PSV ratio 4-5); subclavian steal reviews (inter-arm SBP >= 10-20); calciphylaxis CKJ 2025. */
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

    apscheck(el, U) {
      build(el, U, "Autoimmune polyendocrine checker", [["age", "Age at first autoimmune disease (years)", "e.g. 30"]],
        [["cand", "Chronic mucocutaneous candidiasis"], ["hpt", "Hypoparathyroidism"], ["add", "Addison disease (primary adrenal insufficiency)"], ["thy", "Autoimmune thyroid disease"], ["t1", "Type 1 diabetes"], ["oth", "Vitiligo, coeliac, pernicious anaemia, alopecia, POI"], ["thyroxstart", "About to start thyroxine"], ["sib", "Sibling with APS-1"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 0 || a > 100)) return null;
          const t1 = ["cand", "hpt", "add"].filter(g).length;
          if (t1 >= 2 || (t1 >= 1 && g("sib"))) L.push(`<b>APS-1 (APECED) likely</b> (${t1} of classic triad${g("sib") ? ", affected sibling" : ""}) — AIRE genetic testing, screen all glands every 6–12 months, long-term antifungals, oral cancer surveillance.`);
          else if (g("add") && (g("thy") || g("t1"))) L.push(`<b>APS-2</b> (Addison + ${[g("thy") ? "autoimmune thyroid" : "", g("t1") ? "type 1 diabetes" : ""].filter(Boolean).join(" + ")}) — screen first-degree relatives.`);
          else if (g("thy") && (g("t1") || g("oth"))) L.push("Autoimmune thyroid + other autoimmunity without Addison (APS-3 in some schemes): periodic screening incl. morning cortisol.");
          else if (["cand", "hpt", "add", "thy", "t1"].some(g)) L.push("Single autoimmune endocrinopathy: screen periodically for others (cortisol, TSH, HbA1c, calcium, B12, coeliac serology).");
          if (g("cand") && !isNaN(a) && a < 15 && t1 < 2) L.push("Child with chronic candidiasis: check calcium, PTH and cortisol (APS-1 often starts with candidiasis).");
          if (g("thyroxstart") && (g("add") || t1 >= 1 || g("t1"))) L.push("<b>Exclude/treat adrenal insufficiency before thyroxine</b> — start hydrocortisone first.");
          if (g("add")) L.push("Steroid emergency card, sick-day rules, IM hydrocortisone kit.");
          if (!L.length) L.push("Tick conditions present.");
          return L;
        });
    },

    rpfcheck(el, U) {
      build(el, U, "Retroperitoneal fibrosis checker", [["cr", "Creatinine (µmol/L)", "e.g. 250"], ["esr", "ESR (mm/h)", "e.g. 60"], ["igg4", "Serum IgG4 (g/L)", "e.g. 1.5"]],
        [["mass", "Periaortic soft-tissue mass on CT/MRI"], ["hydro", "Hydronephrosis"], ["bilat", "Bilateral or solitary kidney"], ["atyp", "Atypical: above renal arteries, displaces aorta forward, bulky nodes"], ["drug", "Ergot/dopamine agonist or other causative drug"], ["bsym", "Weight loss, night sweats, cancer history"], ["relapse", "Relapse during steroid taper"]],
        (v, g) => {
          const c = v("cr"), e = v("esr"), i = v("igg4"), L = [];
          if ((!isNaN(c) && (c < 20 || c > 2000)) || (!isNaN(e) && (e < 0 || e > 150)) || (!isNaN(i) && (i < 0 || i > 50))) return null;
          if (g("hydro") && (g("bilat") || (!isNaN(c) && c > 150))) L.push("<b>Obstructive AKI: urgent decompression</b> — ureteric stents or nephrostomy.");
          else if (g("hydro")) L.push("Hydronephrosis: urology review for stent; monitor creatinine.");
          if (g("mass")) {
            if (g("atyp") || g("bsym")) L.push("<b>Atypical features: biopsy before steroids</b> (lymphoma, sarcoma, metastases, TB).");
            else L.push("Typical periaortic mass: idiopathic RPF likely after excluding drugs, infection, malignancy; consider PET/CT.");
            if (!isNaN(i) && i > 1.35) L.push(`IgG4 ${i} g/L (raised): IgG4-related disease likely — look for pancreas, salivary, orbital involvement; rituximab option if refractory.`);
            if (!g("atyp") && !g("bsym")) L.push("Treat: prednisolone ~1 mg/kg (max 60 mg), taper over 6–12 months; bone protection.");
          }
          if (g("drug")) L.push("Stop the causative drug.");
          if (g("relapse")) L.push("Relapse: add steroid-sparing agent (mycophenolate, methotrexate, azathioprine, tamoxifen) or rituximab.");
          if (!isNaN(e)) L.push(e > 30 ? `ESR ${e}: active disease marker — follow with treatment.` : `ESR ${e}: normal ESR does not exclude active RPF.`);
          if (!L.length) L.push("Enter values or tick findings.");
          return L;
        });
    },

    ncscheck2(el, U) {
      build(el, U, "Nutcracker syndrome checker", [["psvc", "LRV peak velocity at compression (cm/s)", "e.g. 120"], ["psvh", "LRV peak velocity at hilum (cm/s)", "e.g. 20"], ["grad", "Renocaval pressure gradient (mmHg)", "e.g. 4"], ["age", "Age (years)", "e.g. 16"]],
        [["haem", "Haematuria (other causes excluded)"], ["pain", "Left flank pain"], ["orth", "Orthostatic proteinuria"], ["vari", "Left varicocele / pelvic congestion"], ["anaem", "Gross haematuria with anaemia"], ["renal", "Impaired renal function"], ["newvar", "New left varicocele in older adult"]],
        (v, g) => {
          const c = v("psvc"), h = v("psvh"), gr = v("grad"), a = v("age"), L = [];
          if ((!isNaN(c) && (c < 1 || c > 500)) || (!isNaN(h) && (h < 1 || h > 200)) || (!isNaN(gr) && (gr < 0 || gr > 30)) || (!isNaN(a) && (a < 0 || a > 100))) return null;
          if (g("newvar") && (isNaN(a) || a >= 40)) L.push("<b>New left varicocele in adult: image the kidney</b> — exclude renal tumour/renal vein thrombus.");
          let pos = false;
          if (!isNaN(c) && !isNaN(h)) { const r = c / h; pos = r >= 4; L.push(`PSV ratio ${r.toFixed(1)} — ${r >= 5 ? "strongly suggests" : r >= 4 ? "suggests" : "does not support"} LRV compression (cut-offs 4.0–5.0).`); }
          if (!isNaN(gr)) { L.push(`Renocaval gradient ${gr} mmHg — ${gr > 3 ? "significant (&gt; 3)" : "not significant"}.`); if (gr > 3) pos = true; }
          const sym = ["haem", "pain", "orth", "vari"].filter(g).length;
          if (pos && sym) L.push("<b>Compatible with nutcracker syndrome</b> (diagnosis of exclusion — rule out GN, stones, tumour).");
          else if (pos) L.push("Nutcracker phenomenon without symptoms — no treatment.");
          else if (sym && isNaN(c)) L.push("Symptoms suggestive: Doppler of left renal vein, then CT/MR venography.");
          if (pos && sym) {
            const severe = g("anaem") || g("renal");
            L.push(!isNaN(a) && a < 18 && !severe ? "Under 18: observe ~2 years (often resolves); ACE inhibitor for orthostatic proteinuria." : severe ? "<b>Severe features: refer vascular surgery</b> (LRV transposition, stenting, gonadal vein embolisation)." : "Adult: conservative first; intervene if symptoms persist/disabling.");
          }
          if (!L.length) L.push("Enter Doppler values or tick features.");
          return L;
        });
    },

    sscheck(el, U) {
      build(el, U, "Subclavian steal checker", [["r", "Right arm SBP (mmHg)", "e.g. 150"], ["l", "Left arm SBP (mmHg)", "e.g. 120"], ["age", "Age (years)", "e.g. 65"]],
        [["arm", "Arm claudication / fatigue with use"], ["vb", "Dizziness, syncope, diplopia with arm exercise"], ["rev", "Vertebral flow reversal on duplex"], ["lima", "CABG with LIMA graft and angina"], ["avf", "Planned/existing AV fistula on that arm"], ["ffem", "Young woman, absent pulses, raised ESR"]],
        (v, g) => {
          const r = v("r"), l = v("l"), a = v("age"), L = [];
          if ((!isNaN(r) && (r < 50 || r > 280)) || (!isNaN(l) && (l < 50 || l > 280)) || (!isNaN(a) && (a < 0 || a > 110))) return null;
          if (!isNaN(r) && !isNaN(l)) {
            const d = Math.abs(r - l), low = r < l ? "right" : "left";
            L.push(`Inter-arm difference <b>${d} mmHg</b>${d >= 10 ? ` (lower ${low}) — ${d >= 20 ? "strongly suggests" : "associated with"} ${low} subclavian stenosis` : " — not significant"}.`);
            L.push(`Use the higher arm (${Math.max(r, l)} mmHg) for BP management.`);
            if (d >= 15) L.push("Inter-arm difference is a cardiovascular risk marker: antiplatelet, statin, risk factor control.");
          }
          const sym = g("arm") || g("vb") || g("lima");
          if (g("rev") && sym) L.push("<b>Subclavian steal syndrome</b>: CT/MR angiography; angioplasty/stenting if symptoms refractory.");
          else if (g("rev")) L.push("Subclavian steal phenomenon (asymptomatic): conservative management.");
          else if (sym) L.push("Symptoms suggestive: duplex (vertebral flow) then CT/MR angiography.");
          if (g("lima")) L.push("<b>Coronary-subclavian steal</b>: subclavian revascularisation indicated.");
          if (g("avf")) L.push("AV fistula may worsen steal — vascular review before access surgery.");
          if (g("ffem") || (!isNaN(a) && a < 40 && sym)) L.push("Young patient: consider Takayasu arteritis — ESR/CRP, vessel imaging, rheumatology.");
          if (!L.length) L.push("Enter both arm pressures or tick features.");
          return L;
        });
    },

    cuacheck(el, U) {
      build(el, U, "Calciphylaxis tool", [["ca", "Corrected calcium (mmol/L)", "e.g. 2.5"], ["po4", "Phosphate (mmol/L)", "e.g. 2.2"], ["pth", "PTH (pmol/L)", "e.g. 60"]],
        [["dial", "On dialysis / advanced CKD"], ["painful", "Painful indurated plaques / livedo"], ["necro", "Necrotic ulcer or eschar"], ["warf", "On warfarin"], ["cabind", "On calcium binder or vitamin D"], ["sepsis", "Fever / spreading infection"], ["prox", "Proximal lesions (thigh, abdomen, breast)"], ["frail", "Frail, extensive disease"]],
        (v, g) => {
          const c = v("ca"), p = v("po4"), h = v("pth"), L = [];
          if ((!isNaN(c) && (c < 1 || c > 4.5)) || (!isNaN(p) && (p < 0.2 || p > 6)) || (!isNaN(h) && (h < 0 || h > 400))) return null;
          const lesion = g("painful") || g("necro");
          if (g("sepsis")) L.push("<b>Sepsis: blood cultures, IV antibiotics, wound review</b> — main cause of death.");
          if (lesion && g("dial")) L.push("<b>Calciphylaxis likely</b> — MDT (nephrology, dermatology, wound care, palliative care).");
          else if (lesion) L.push("Non-uraemic calciphylaxis possible (obesity, liver disease, warfarin) — consider deep biopsy.");
          if (g("warf")) L.push("<b>Stop warfarin</b>; use alternative anticoagulant if still needed.");
          if (g("cabind")) L.push("Stop calcium binders and vitamin D; use sevelamer/lanthanum.");
          if (!isNaN(p) && p > 1.78) L.push(`Phosphate ${p}: high — intensify dialysis, non-calcium binder.`);
          if (!isNaN(c) && c > 2.6) L.push(`Calcium ${c}: high — reduce calcium load, dialysate calcium.`);
          if (!isNaN(h)) L.push(h > 63 ? `PTH ${h}: high — cinacalcet or parathyroidectomy.` : h < 10 ? `PTH ${h}: low (adynamic bone) — avoid further suppression.` : `PTH ${h}: within acceptable dialysis range.`);
          if (lesion) L.push("Sodium thiosulfate IV after dialysis (commonly used; weak evidence); strong analgesia (fentanyl/hydromorphone preferred in dialysis); wound care.");
          if (g("prox") || g("frail")) L.push("Proximal/extensive disease: poor prognosis — early goals-of-care and palliative input.");
          if (!L.length) L.push("Tick features or enter values.");
          return L;
        });
    }
  });
})();
