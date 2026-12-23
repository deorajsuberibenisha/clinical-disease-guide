/* Calculators for batch N-192 (23 Dec 2026): polypcalc, hboccheck, acccheck, cachexiacalc, uvmcheck.
   Sources as named on each page: ESGE 2020 post-polypectomy; NCCN/GeneReviews HBOC; ESE/ENSAT 2018 ACC;
   ESMO 2021/ASCO 2020 cachexia (Fearon thresholds recalled); NCCN 2026 summary / Alberta uveal melanoma. */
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

    polypcalc(el, U) {
      build(el, U, "Post-polypectomy surveillance (ESGE 2020)", [["n", "Number of adenomas", "e.g. 2"], ["maxa", "Largest adenoma (mm)", "e.g. 6"], ["maxs", "Largest serrated polyp (mm)", "e.g. 0"], ["age", "Age (years)", "e.g. 60"]],
        [["hgd", "Adenoma with high-grade dysplasia"], ["sdys", "Serrated polyp with dysplasia"], ["piece", "Piecemeal resection ≥ 20 mm"], ["fam", "Known polyposis/Lynch or strong family history"], ["ibd", "Inflammatory bowel disease"]],
        (v, g) => {
          const n = v("n"), a = v("maxa"), s = v("maxs"), age = v("age"), L = [];
          if ((!isNaN(n) && (n < 0 || n > 500)) || (!isNaN(a) && (a < 0 || a > 150)) || (!isNaN(s) && (s < 0 || s > 150)) || (!isNaN(age) && (age < 15 || age > 100))) return null;
          if (isNaN(n)) return ["Enter number of adenomas (0 if none)."];
          if (g("fam") || g("ibd")) L.push("Polyposis/Lynch/IBD: follow specific programme, not standard intervals.");
          if (n >= 10) L.push("<b>≥ 10 adenomas: genetic referral (FAP/MUTYH).</b>");
          if (g("piece")) L.push("Piecemeal resection ≥ 20 mm: site check at 3–6 months, then 12 months.");
          const high = (!isNaN(a) && a >= 10) || g("hgd") || n >= 5 || (!isNaN(s) && s >= 10) || g("sdys");
          L.push(high ? "<b>High-risk findings: surveillance colonoscopy at 3 years.</b>" : "Low-risk: no endoscopic surveillance — return to screening (or colonoscopy at 10 years if no programme).");
          if (!high && n >= 3 && n <= 4) L.push("Note: USMSTF 2020 would suggest 3–5 years for 3–4 small adenomas.");
          if (!isNaN(age) && age >= 80) L.push("Age ≥ 80: weigh comorbidity — surveillance often stopped.");
          return L;
        });
    },

    hboccheck(el, U) {
      build(el, U, "HBOC genetic referral check", [["ages", "Youngest breast cancer age in family", "e.g. 42"]],
        [["ov", "Ovarian/tubal/peritoneal cancer (self or relative)"], ["two", "≥ 2 relatives with breast cancer, one ≤ 50"], ["three", "≥ 3 relatives with breast cancer at any age"], ["male", "Male breast cancer in family"], ["tnbc", "Triple-negative breast cancer ≤ 60"], ["bil", "Bilateral breast cancer"], ["panc", "Pancreatic or metastatic prostate cancer in family"], ["known", "Known BRCA/PALB2 variant in family"], ["ashk", "Ashkenazi Jewish ancestry"]],
        (v, g) => {
          const a = v("ages"), L = [];
          if (!isNaN(a) && (a < 15 || a > 100)) return null;
          const f = ["ov", "two", "three", "male", "tnbc", "bil", "panc", "known", "ashk"].filter(g).length + (!isNaN(a) && a <= 45 ? 1 : 0);
          if (g("known")) L.push("<b>Known familial variant: offer predictive (cascade) testing.</b>");
          L.push(f ? `<b>${f} criterion(a) met — refer for genetic counselling and germline testing.</b>` : "No high-risk criteria ticked: population screening; reassess if history changes.");
          if (f) L.push("If carrier: annual MRI from ~25, mammography from 30, RRSO 35–40 (BRCA1) / 40–45 (BRCA2), discuss risk-reducing mastectomy.");
          return L;
        });
    },

    acccheck(el, U) {
      build(el, U, "Adrenal mass — ACC suspicion and adjuvant mitotane", [["size", "Mass size (cm)", "e.g. 7"], ["hu", "Unenhanced CT (HU)", "e.g. 35"], ["ki", "Ki67 (%) after surgery", "e.g. 12"]],
        [["horm", "Cortisol/androgen excess"], ["growth", "Rapid growth"], ["stage3", "ENSAT stage III"], ["r1", "R1 resection"], ["stage4", "ENSAT stage IV / widespread metastases"], ["meta", "Metanephrines excluded phaeochromocytoma"]],
        (v, g) => {
          const s = v("size"), h = v("hu"), k = v("ki"), L = [];
          if ((!isNaN(s) && (s < 0.3 || s > 40)) || (!isNaN(h) && (h < -150 || h > 150)) || (!isNaN(k) && (k < 0 || k > 100))) return null;
          const susp = [!isNaN(s) && s > 4, !isNaN(h) && h > 20, g("horm"), g("growth")].filter(Boolean).length;
          if (!isNaN(h) && h <= 10) L.push("HU ≤ 10: lipid-rich benign adenoma likely.");
          L.push(susp >= 2 ? `<b>${susp} suspicious features — possible ACC: MDT at expert centre, staging CT chest-abdomen-pelvis.</b>` : susp ? `${susp} suspicious feature: further imaging/hormones.` : "No suspicious features entered.");
          if (susp && !g("meta")) L.push("Exclude phaeochromocytoma (metanephrines) first; do not biopsy.");
          if (g("stage4")) L.push("Widespread disease: mitotane ± EDP per prognosis; surgery not routine.");
          else if (g("stage3") || g("r1") || (!isNaN(k) && k > 10)) L.push("<b>High recurrence risk: adjuvant mitotane 2–5 years</b> (with glucocorticoid replacement).");
          else if (!isNaN(k)) L.push("Low–intermediate risk: individualised adjuvant decision; CT surveillance.");
          return L;
        });
    },

    cachexiacalc(el, U) {
      build(el, U, "Cancer cachexia staging", [["w0", "Usual weight 6 months ago (kg)", "e.g. 60"], ["w1", "Current weight (kg)", "e.g. 54"], ["ht", "Height (cm)", "e.g. 165"]],
        [["sarc", "Sarcopenia (low muscle mass/grip)"], ["infl", "Raised CRP / inflammation"], ["anor", "Anorexia / reduced intake"], ["refr", "Refractory: progressive cancer, PS 3–4, survival &lt; 3 months"], ["contr", "Treatable contributor (nausea, pain, constipation, depression, dysphagia)"]],
        (v, g) => {
          const a = v("w0"), b = v("w1"), h = v("ht"), L = [];
          if ((!isNaN(a) && (a < 20 || a > 250)) || (!isNaN(b) && (b < 20 || b > 250)) || (!isNaN(h) && (h < 100 || h > 230))) return null;
          if (isNaN(a) || isNaN(b)) return ["Enter usual and current weight."];
          const loss = Math.round((a - b) / a * 1000) / 10;
          const bmi = !isNaN(h) ? Math.round(b / ((h / 100) ** 2) * 10) / 10 : NaN;
          L.push(`Weight change ${loss}%${!isNaN(bmi) ? `; BMI ${bmi}` : ""}.`);
          const cach = loss > 5 || (loss > 2 && ((!isNaN(bmi) && bmi < 20) || g("sarc")));
          const stage = g("refr") ? "refractory cachexia" : cach ? "cachexia" : (loss > 0 && (g("anor") || g("infl"))) ? "pre-cachexia" : "no cachexia";
          L.push(`Stage: <b>${stage}</b>.`);
          if (g("contr")) L.push("Treat contributors first (antiemetic, analgesia, laxative, mouth care, depression).");
          if (stage === "refractory cachexia") L.push("Focus on comfort, eating for pleasure, family support; avoid artificial nutrition.");
          else if (stage !== "no cachexia") L.push("Dietary counselling, oral supplements, exercise; short trial of dexamethasone (or megestrol) for appetite; no routine tube/PN.");
          return L;
        });
    },

    uvmcheck(el, U) {
      build(el, U, "Choroidal lesion — melanoma risk and options", [["th", "Thickness (mm)", "e.g. 3"], ["diam", "Largest basal diameter (mm)", "e.g. 10"]],
        [["fluid", "Subretinal fluid"], ["sym", "Symptoms (flashes, blurred vision)"], ["orange", "Orange pigment"], ["margin", "Margin ≤ 3 mm from disc"], ["hollow", "Ultrasound hollowness"], ["nohalo", "No halo / no drusen"], ["met", "Liver metastases"], ["hla", "HLA-A*02:01 positive"]],
        (v, g) => {
          const t = v("th"), d = v("diam"), L = [];
          if ((!isNaN(t) && (t < 0.1 || t > 30)) || (!isNaN(d) && (d < 0.5 || d > 40))) return null;
          const rf = ["fluid", "sym", "orange", "margin", "hollow", "nohalo"].filter(g).length + (!isNaN(t) && t > 2 ? 1 : 0);
          L.push(`${rf} naevus-to-melanoma risk factor(s)${rf >= 3 ? " — <b>refer to ocular oncology</b>" : rf ? " — close photo/US monitoring" : ""}.`);
          if (!isNaN(t) && !isNaN(d) && rf >= 3) {
            if (t <= 10 && d <= 19) L.push("Size within plaque brachytherapy range (≤ 19 mm diameter, ≤ 10 mm thick) — or proton beam.");
            else L.push("Large tumour: enucleation or particle radiation.");
          }
          if (g("met")) L.push(g("hla") ? "<b>Metastatic HLA-A*02:01+: tebentafusp</b>; consider liver-directed therapy." : "Metastatic HLA-A*02:01 negative: liver-directed therapy, immunotherapy, trials.");
          else if (rf >= 3) L.push("After treatment: risk-based liver imaging 6-monthly.");
          return L;
        });
    }
  });
})();
