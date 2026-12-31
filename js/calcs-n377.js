/* N-377 calculators: peicalc, csccalc, ecfcalc, cauticalc, cvidcalc. Sources on each page (UEG/NHS PEI, EADO cSCC, ECF reviews, IDSA CAUTI, ICON CVID). */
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
    peicalc(el, U) {
      build(el, U, "Pancreatic enzyme replacement", [["fe", "Faecal elastase (µg/g; 0 if not done)", "e.g. 90"], ["dose", "Current lipase units per main meal (0 if not started)", "e.g. 0"]], [["symp", "Steatorrhoea, bloating or weight loss"], ["whipple", "After pancreatic resection (e.g. Whipple)"], ["newdm", "New diabetes or weight loss over age 50"], ["ppi", "Already on PPI"], ["cf", "Cystic fibrosis"]], (v, g) => {
        const f = v("fe"), d = v("dose"), L = [];
        if (!n(f) || f < 0 || f > 1000 || !n(d) || d < 0 || d > 200000) return null;
        if (f > 0) L.push("Faecal elastase " + f + " µg/g: " + (f < 50 ? "severe PEI." : f < 100 ? "PEI (moderate–severe)." : f < 200 ? "mild/possible PEI." : "PEI unlikely — look for other causes."));
        if (g("newdm")) L.push("New diabetes/weight loss over 50: exclude pancreatic cancer (CT/MRI).");
        const pei = (f > 0 && f < 200) || g("whipple") || (f === 0 && g("symp"));
        if (!pei) return L.length ? L : ["Measure faecal elastase if malabsorption suspected."];
        if (g("cf")) L.push("Cystic fibrosis: dose by weight (lipase units/kg/meal) per CF team; avoid > 10,000 units/kg/day.");
        if (d === 0) L.push("Start PERT: " + (g("whipple") ? "75,000" : "50,000") + " lipase units with each main meal, half with snacks; take with first bites.");
        else if (g("symp")) {
          if (d < 75000) L.push("Still symptomatic on " + d + " units: increase to " + Math.min(d + 25000, 80000) + " per meal.");
          else L.push(g("ppi") ? "Persisting on high dose + PPI: check adherence/timing; test for SIBO, coeliac, bile acid diarrhoea." : "Add PPI to improve enzyme action.");
        } else L.push("Controlled on " + d + " units per meal: continue; monitor weight.");
        L.push("Normal-fat diet; check vitamins A, D, E, K, magnesium; DEXA.");
        return L;
      });
    },
    csccalc(el, U) {
      build(el, U, "cSCC risk and plan", [["size", "Clinical diameter (mm)", "e.g. 15"], ["depth", "Tumour thickness on histology (mm; 0 if unknown)", "e.g. 0"]], [["site", "Ear, lip or temple"], ["pni", "Perineural invasion"], ["poor", "Poorly differentiated"], ["imm", "Immunosuppressed (transplant, CLL, HIV)"], ["recur", "Recurrent tumour"], ["scar", "Arising in scar/chronic ulcer"], ["node", "Palpable regional lymph node"], ["unfit", "Unfit for surgery"]], (v, g) => {
        const s = v("size"), d = v("depth"), L = [];
        if (!n(s) || s < 1 || s > 200 || !n(d) || d < 0 || d > 50) return null;
        const hr = [s > 20, d > 6, g("site"), g("pni"), g("poor"), g("imm"), g("recur"), g("scar")].filter(Boolean).length;
        L.push(hr ? "High-risk cSCC (" + hr + " high-risk feature" + (hr > 1 ? "s" : "") + ")." : "Low-risk cSCC.");
        if (g("node")) L.push("Palpable node: ultrasound + FNA; CT staging; MDT (node dissection ± RT).");
        if (g("unfit")) L.push("Unfit for surgery: radiotherapy.");
        else L.push(hr ? "Wide excision (≈ 6 mm+) with margin assessment or Mohs; MDT review." : "Excision with ≈ 4–5 mm margin and histological margin check.");
        if (g("pni") || (hr >= 2)) L.push("Discuss adjuvant radiotherapy at MDT (benefit uncertain if margins clear).");
        if (s > 50 || g("node")) L.push("Locally advanced/metastatic not curable by surgery/RT: cemiplimab (anti-PD-1).");
        if (g("imm")) L.push("Immunosuppressed: review immunosuppression; 3–6-monthly skin checks.");
        L.push("Sun protection; regular skin and node checks.");
        return L;
      });
    },
    ecfcalc(el, U) {
      build(el, U, "Enterocutaneous fistula plan", [["out", "Fistula output (mL/24 h)", "e.g. 700"], ["na", "Sodium (mmol/L)", "e.g. 132"], ["alb", "Albumin (g/L)", "e.g. 28"], ["wks", "Weeks since fistula appeared", "e.g. 2"]], [["sepsis", "Fever, raised CRP or collection on CT"], ["crohn", "Crohn disease"], ["friends", "Foreign body, radiation, cancer, distal obstruction or epithelialised tract"], ["skin", "Skin breakdown around fistula"]], (v, g) => {
        const o = v("out"), s = v("na"), a = v("alb"), w = v("wks"), L = [];
        if (!n(o) || o < 0 || o > 10000 || !n(s) || s < 100 || s > 180 || !n(a) || a < 5 || a > 60 || !n(w) || w < 0 || w > 520) return null;
        L.push((o > 500 ? "High-output" : o >= 200 ? "Moderate-output" : "Low-output") + " fistula (" + o + " mL/day).");
        if (g("sepsis")) L.push("S: control sepsis first — CT, percutaneous drainage, antibiotics.");
        if (g("skin")) L.push("Skin: stoma appliance/barrier, wound VAC, stoma nurse.");
        L.push("N: " + (o > 500 ? "parenteral nutrition, restrict hypotonic oral fluids, ORS, loperamide, PPI, consider octreotide." : "enteral nutrition (oral/fistuloclysis) with replacement of losses."));
        if (s < 135) L.push("Sodium " + s + ": replace with IV saline/ORS; check Mg and K.");
        if (a < 30) L.push("Albumin " + a + ": marker of illness/malnutrition — dietitian; optimise before surgery.");
        L.push("A: contrast study/CT for anatomy and distal obstruction.");
        if (g("crohn")) L.push("Crohn: gastroenterology — anti-TNF may close fistula.");
        if (g("friends")) L.push("Factors against spontaneous closure present: plan definitive surgery.");
        L.push("P: " + (w < 12 ? "allow time (most that close do so in 4–8 weeks); avoid early re-operation." : "not closed after " + w + " weeks: plan definitive surgery when nutritionally replete (usually 3–6+ months)."));
        return L;
      });
    },
    cauticalc(el, U) {
      build(el, U, "Catheter UTI: treat or not?", [["temp", "Temperature (°C)", "e.g. 38.5"], ["days", "Days catheter in place", "e.g. 30"]], [["rig", "Rigors or hypotension"], ["flank", "Flank/suprapubic pain or new haematuria"], ["delir", "New delirium (no other cause)"], ["other", "Another infection source likely (chest, line, wound)"], ["preg", "Pregnant or before urological procedure"], ["need", "Catheter still needed"], ["slow", "Slow response (> 72 h) to antibiotics"]], (v, g) => {
        const t = v("temp"), d = v("days"), L = [];
        if (!n(t) || t < 33 || t > 43 || !n(d) || d < 0 || d > 3650) return null;
        const symp = t >= 38 || g("rig") || g("flank") || g("delir");
        if (!symp) { L.push(g("preg") ? "Asymptomatic bacteriuria in pregnancy/before urological procedure: screen and treat." : "No symptoms: do not test or treat bacteriuria."); return L; }
        if (g("other")) L.push("Another source likely: investigate it; urine positive culture alone is not proof of CAUTI.");
        L.push(g("need") ? (d > 14 ? "Replace catheter (in > 2 weeks), then culture urine from the new catheter." : "Culture urine from the catheter sampling port (not the bag).") : "Remove catheter; culture midstream urine if possible.");
        L.push("Blood cultures if febrile; start empirical antibiotics per local guidance/previous cultures" + (g("rig") ? " — IV, sepsis pathway." : "."));
        L.push("Duration: " + (g("slow") ? "10–14 days (delayed response)." : "7 days if prompt response."));
        L.push("No dipstick testing in catheterised patients.");
        return L;
      });
    },
    cvidcalc(el, U) {
      build(el, U, "CVID check and Ig dose", [["igg", "IgG (g/L)", "e.g. 3.5"], ["iga", "IgA (g/L)", "e.g. 0.1"], ["igm", "IgM (g/L)", "e.g. 0.2"], ["wt", "Weight (kg)", "e.g. 60"], ["age", "Age (years)", "e.g. 28"]], [["vacc", "Poor vaccine response"], ["sec", "Secondary cause (rituximab, steroids, antiepileptics, protein loss, CLL/myeloma)"], ["bx", "Bronchiectasis"]], (v, g) => {
        const G = v("igg"), A = v("iga"), M = v("igm"), w = v("wt"), a = v("age"), L = [];
        if (!n(G) || G < 0 || G > 50 || !n(A) || A < 0 || A > 20 || !n(M) || M < 0 || M > 20 || !n(w) || w < 2 || w > 250 || !n(a) || a < 0 || a > 110) return null;
        const lowG = G < 6, lowAM = A < 0.7 || M < 0.4;
        if (g("sec")) L.push("Secondary cause present: secondary hypogammaglobulinaemia — treat cause; Ig replacement only if recurrent infections.");
        else if (lowG && lowAM && g("vacc") && a > 4) L.push("Meets CVID pattern (low IgG " + G + ", low IgA/IgM, poor vaccine response, age > 4) — confirm on repeat; immunology.");
        else if (lowG) L.push("Low IgG " + G + ": repeat in > 3 weeks, check IgA/IgM, vaccine responses, exclude secondary causes" + (a <= 4 ? "; age ≤ 4 — CVID not diagnosed yet." : "."));
        else L.push("IgG not low: CVID unlikely.");
        if (lowG && !g("sec")) {
          L.push("Ig replacement 0.4–0.6 g/kg every 3–4 weeks ≈ " + Math.round(w * 0.4) + "–" + Math.round(w * 0.6) + " g; aim trough IgG " + (g("bx") ? "> 8–10 g/L (bronchiectasis)." : "> 7–8 g/L."));
        }
        if (g("bx")) L.push("Bronchiectasis: airway clearance, sputum cultures, consider azithromycin prophylaxis.");
        return L;
      });
    }
  });
})();
