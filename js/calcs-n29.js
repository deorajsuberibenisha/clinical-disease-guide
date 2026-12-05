/* New-disease batch N-29 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n29.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  edrisk(el, U) {
    el.innerHTML = `<h4>Eating disorder: BMI and medical risk (NICE NG69 1.11, Merck 2025/26)</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 16"></label><label>Weight kg<input type="number" data-k="wt" placeholder="e.g. 38"></label><label>Height cm<input type="number" data-k="ht" placeholder="e.g. 158"></label><label>Weight loss kg/week<input type="number" data-k="loss" step="0.1" placeholder="e.g. 1.2"></label><label>Heart rate /min<input type="number" data-k="hr" placeholder="e.g. 44"></label></div><div class="checks" style="margin-top:8px">${chk("qt", "Prolonged QTc or arrhythmia on ECG")}${chk("syn", "Fainting or symptomatic postural hypotension")}${chk("lyte", "Low potassium, sodium or phosphate")}${chk("glu", "Hypoglycaemia")}${chk("pct", "Weight below ~75% of expected for age/height")}${chk("purge", "Vomiting / laxatives / diuretics")}${chk("dm", "Has diabetes (possible insulin omission)")}${chk("sui", "Suicidal thoughts or self-harm")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el);
      const age = n("age"), wt = n("wt"), ht = n("ht"), loss = n("loss"), hr = n("hr");
      const L = [];
      if (wt > 0 && ht > 0) {
        const bmi = wt / Math.pow(ht / 100, 2);
        let s = `BMI <b>${bmi.toFixed(1)}</b> kg/m².`;
        if (age > 0 && age < 18) s += " Under 18: use BMI centile for age (below 5th centile, or falling off growth curve, = low weight) — adult cut-offs do not apply.";
        else if (bmi < 17) s += " Adult: <b>significantly low</b> (DSM-5-TR, &lt;17).";
        else if (bmi < 18.5) s += " Adult: may be significantly low (17–18.5) depending on starting weight.";
        L.push(s);
      } else L.push("Enter weight and height for BMI.");
      const red = [];
      if (hr > 0 && hr < 40) red.push("heart rate below 40");
      if (c("qt")) red.push("prolonged QT / arrhythmia");
      if (c("syn")) red.push("fainting / symptomatic hypotension");
      if (loss > 1) red.push("weight loss over 1 kg/week");
      if (c("pct")) red.push("weight &lt;~75% of expected");
      if (c("lyte")) red.push("electrolyte disturbance");
      if (c("glu")) red.push("hypoglycaemia");
      if (red.length) L.push(`<b>Medical red flags: ${red.join(", ")}.</b> Consider medical admission for stabilisation and supervised refeeding (NICE: decide on the whole picture, not BMI alone; Merck: if in doubt, admit).`);
      else L.push("No listed medical red flag — outpatient specialist treatment may be possible; recheck observations, ECG and bloods regularly. (Full MEED thresholds not applied here.)");
      L.push("Refeeding: start ~30–40 kcal/kg/day and increase gradually; check phosphate, K and Mg in the first days" + (red.length ? " — high risk." : "."));
      if (c("purge")) L.push("Purging: check K and bicarbonate, ECG; dental and parotid review.");
      if (c("dm")) L.push("Diabetes: involve diabetes team; low threshold for glucose and ketone checks.");
      if (c("sui")) L.push("<b>Suicide risk: same-day mental health assessment.</b>");
      L.push(age > 0 && age < 18 ? "Young person: family-based treatment after stabilisation." : "Adult AN: CBT-ED, MANTRA or SSCM; BN/BED: guided self-help → CBT-ED.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ocdstep(el, U) {
    el.innerHTML = `<h4>OCD: diagnosis check and NICE CG31 stepped care</h4><div class="row">${sel("age", "Age group", [["a", "Adult"], ["c", "Child / young person"]])}${sel("imp", "Functional impairment", [["mild", "Mild"], ["mod", "Moderate"], ["sev", "Severe"]])}${sel("st", "Stage", [["new", "Not yet treated"], ["ssri12", "SSRI ≥12 weeks, not enough"], ["cbt", "CBT >10 h, not enough"], ["comb", "SSRI + CBT 12 weeks, not enough"], ["clom", "≥1 SSRI + combined + clomipramine failed"]])}</div><div class="checks" style="margin-top:8px">${chk("hr", "Obsessions/compulsions >1 h/day or marked distress/impairment")}${chk("dep", "Depression")}${chk("sui", "Suicidal thoughts or self-harm")}${chk("tic", "Current or past tics")}${chk("u30", "Adult under 30 years")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, v = k => g(k).value, out = U.$(".out", el);
      const L = [];
      L.push(c("hr") ? "Meets the time/distress criterion for OCD (if obsessions and/or compulsions present and not due to a substance or medical condition)." : "Tick the time/distress criterion — below it, OCD is not diagnosed (DSM-5-TR).");
      if (c("sui")) L.push("<b>Suicide risk: same-day assessment and safety plan; closer contact in the first weeks of any SSRI.</b>");
      const st = v("st"), child = v("age") === "c";
      if (st === "new") {
        if (child) L.push(v("imp") === "mild" ? "Child, mild: guided self-help with family support; CBT with ERP involving family if not enough." : "Child, moderate–severe: CBT with ERP involving family (first choice). SSRI (sertraline or fluvoxamine) only with careful monitoring if CBT declined/unavailable.");
        else L.push({ mild: "Adult, mild: low-intensity CBT with ERP (≤10 therapist hours: self-help, telephone or group).", mod: "Adult, moderate: choice of an SSRI or intensive CBT with ERP (>10 hours).", sev: "Adult, severe: SSRI <b>plus</b> CBT with ERP." }[v("imp")]);
      } else if (st === "ssri12" || st === "cbt") L.push("Inadequate response: multidisciplinary review → offer <b>combined SSRI + CBT with ERP</b>. Check SSRI adherence, dose and alcohol/drug use first.");
      else if (st === "comb") L.push("Combined treatment not enough at 12 weeks: offer a <b>different SSRI or clomipramine</b>.");
      else L.push("<b>Refer to a specialist OCD multidisciplinary team</b>; consider antipsychotic augmentation (aripiprazole/risperidone) — never antipsychotic alone.");
      if (c("tic") && st !== "new") L.push("Tics: antipsychotic augmentation of the SSRI is more likely to help.");
      if (c("dep") || c("u30")) L.push("Depression or age under 30: higher early-SSRI suicidality risk — review within the first weeks.");
      L.push("SSRI: may take up to 12 weeks; often needs higher dose than for depression; continue ≥12 months if effective.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  skinca(el, U) {
    el.innerHTML = `<h4>Skin lesion: NICE weighted 7-point checklist + BCC/SCC risk (NG12 §1.7, Merck 2026)</h4><p style="margin:4px 0"><b>Pigmented lesion — major (2 points each)</b></p><div class="checks">${chk("sz", "Change in size")}${chk("sh", "Irregular shape")}${chk("co", "Irregular colour")}</div><p style="margin:4px 0"><b>Minor (1 point each)</b></p><div class="checks">${chk("d7", "Largest diameter 7 mm or more")}${chk("inf", "Inflammation")}${chk("ooz", "Oozing")}${chk("sen", "Change in sensation")}</div><p style="margin:4px 0"><b>Other findings</b></p><div class="checks">${chk("nod", "Nodule suggesting nodular melanoma (pigmented or pink, growing)")}${chk("acr", "Lesion on sole, palm, nail bed or mucosa")}${chk("scc", "Non-healing scaly/crusted or ulcerated lesion, burn scar or actinic area (? SCC)")}${chk("bcc", "Pearly nodule / rolled edge / telangiectasia (? BCC)")}${chk("hr", "Site: face, ears, lips, hands, feet, genitals")}${chk("big", "Size 2 cm or more")}${chk("imm", "Immunosuppressed / transplant")}${chk("rec", "Recurrent after treatment")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const sc = (c("sz") + c("sh") + c("co")) * 2 + c("d7") + c("inf") + c("ooz") + c("sen");
      const L = [`7-point checklist score: <b>${sc}</b>` + (sc >= 3 ? " — <b>≥3: suspected-cancer (melanoma) referral</b>; excision biopsy, never shave or cautery." : " — below 3 (for pigmented lesions). Review/photograph and safety-net if any concern.")];
      if (c("nod")) L.push("<b>Possible nodular melanoma: suspected-cancer referral</b> regardless of score.");
      if (c("acr")) L.push("Acral/nail/mucosal site: melanoma here is the commonest type in dark skin — low threshold to refer and biopsy.");
      if (c("scc")) L.push("<b>Suspected SCC: suspected-cancer referral</b>; excision with 4–6 mm margins if low risk" + (c("hr") || c("big") || c("imm") || c("rec") ? "; <b>high-risk features — Mohs/wider margins, check nodes</b>." : "."));
      if (c("bcc")) {
        const hi = c("hr") || c("big") || c("imm") || c("rec");
        L.push(hi ? "Suspected BCC with <b>high-risk features</b> (site, ≥2 cm, recurrence or immunosuppression): Mohs or margin-controlled excision; consider faster referral if delay matters (e.g. near eye)." : "Suspected BCC, low-risk features: <b>non-urgent referral</b>; excision, curettage or topical treatment.");
      }
      if (c("imm")) L.push("Immunosuppressed: higher SCC/melanoma risk — full skin check and regular review.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  thynod(el, U) {
    el.innerHTML = `<h4>Thyroid nodule: next step (Merck 2026 / NICE NG12)</h4><div class="row">${sel("tsh", "TSH", [["n", "Normal or high"], ["l", "Low"]])}<label>Largest size cm<input type="number" data-k="sz" step="0.1" placeholder="e.g. 1.8"></label>${sel("tr", "Ultrasound TI-RADS", [["", "Not done yet"], ["1", "TR1–2 (benign / not suspicious)"], ["3", "TR3 (mildly suspicious)"], ["4", "TR4 (moderately suspicious)"], ["5", "TR5 (highly suspicious)"], ["c", "Purely cystic"]])}${sel("be", "FNA Bethesda", [["", "No FNA yet"], ["2", "II benign"], ["34", "III–IV indeterminate"], ["5", "V suspicious"], ["6", "VI malignant"]])}</div><div class="checks" style="margin-top:8px">${chk("rf", "Hard/fixed, nodes, hoarseness, dysphagia or rapid growth")}${chk("rad", "Childhood neck irradiation or family history / MEN2")}${chk("fast", "Rapid painful enlargement over weeks (older patient)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, v = k => g(k).value, out = U.$(".out", el);
      const sz = U.num(g("sz")), tr = v("tr"), be = v("be"), L = [];
      if (c("fast")) L.push("<b>Rapid painful growth: think anaplastic cancer or lymphoma — urgent same-week specialist; check airway.</b>");
      if (c("rf") || c("rad")) L.push("High-risk clinical features: suspected-cancer referral (NICE: consider for any unexplained thyroid lump).");
      if (v("tsh") === "l") L.push("Low TSH: radioiodine uptake scan — a hot nodule is seldom malignant (treat hyperthyroidism). FNA only if cold/indeterminate.");
      else if (!tr) L.push("Normal/high TSH: next step is thyroid <b>ultrasound</b> with TI-RADS scoring.");
      else if (tr === "c") L.push("Purely cystic nodule: FNA not recommended.");
      else if (!(sz > 0)) L.push("Enter the nodule size.");
      else if (sz < 1) L.push("Nodule under 1 cm: FNA generally not recommended — ultrasound follow-up if suspicious.");
      else if ((tr === "5" && sz > 1) || (tr === "4" && sz > 1.5)) L.push(`<b>FNA indicated</b> (TI-RADS ${tr}, ${sz} cm) — ultrasound-guided.`);
      else L.push(`TI-RADS ${tr === "1" ? "1–2" : tr}, ${sz} cm: below the Merck FNA thresholds (TR5 &gt;1 cm, TR4 &gt;1.5 cm). Follow-up by ultrasound; specialist rules for TR3 not covered here.`);
      if (be === "2") L.push("Bethesda II benign: follow-up; treat symptoms if large.");
      if (be === "34") L.push("Bethesda III–IV: repeat FNA / molecular testing or calcitonin; specialist discussion.");
      if (be === "5" || be === "6") {
        let s = "Bethesda " + (be === "5" ? "V suspicious" : "VI malignant") + ": surgical referral. Papillary — ";
        s += sz > 4 ? "&gt;4 cm: total/near-total thyroidectomy." : sz >= 1.5 ? "1.5–4 cm: hemithyroidectomy usually curative." : sz > 0 ? "&lt;1.5 cm: surgery or active ultrasound surveillance (selected patients)." : "enter size for extent.";
        L.push(s + " RAI only for intermediate/high ATA risk.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  pancref(el, U) {
    el.innerHTML = `<h4>Suspected pancreatic cancer: NICE NG12 triggers and next steps (Merck 2025)</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 66"></label></div><div class="checks" style="margin-top:8px">${chk("jau", "Jaundice")}${chk("wl", "Weight loss")}${chk("gi", "Diarrhoea, back pain, abdominal pain, nausea, vomiting or constipation")}${chk("dm", "New-onset diabetes")}${chk("ct", "CT/MRI shows a pancreatic mass")}${chk("met", "Liver/lung metastases or major vessel encasement on imaging")}${chk("fam", "BRCA/PALB2/ATM/CDKN2A, Lynch, Peutz-Jeghers or hereditary pancreatitis in family")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), age = U.num(g("age")), L = [];
      if (!(age > 0)) L.push("Enter age.");
      if (age >= 40 && c("jau")) L.push("<b>Age ≥40 with jaundice: suspected-cancer pathway referral</b> (NG12 1.2.4). LFTs; ERCP stent may be the first procedure.");
      else if (c("jau")) L.push("Jaundice under 40: investigate obstruction (US, LFTs); cancer less likely but not excluded.");
      if (age >= 60 && c("wl") && (c("gi") || c("dm"))) L.push("<b>Age ≥60 + weight loss + GI symptom/new diabetes: consider urgent direct-access CT</b> (ultrasound if CT not available) (NG12 1.2.5).");
      if (c("ct")) L.push("Mass on imaging: pancreatic-protocol CT/MRI staging, <b>EUS-FNA for tissue</b>, CA 19-9 baseline, germline genetic testing; MDT review.");
      if (c("met")) L.push("Metastatic/locally advanced (80–90% of cases): still get tissue; biliary/duodenal stents; chemotherapy if fit; early palliative care — opioids, coeliac block, cholestyramine for itch, enzymes.");
      else if (c("ct")) L.push("If resectable: Whipple (head) or distal pancreatectomy + chemotherapy; borderline → neoadjuvant first.");
      if (c("fam")) L.push("High-risk family: annual MRI ± EUS surveillance from 50 or 10 years before the youngest affected relative (earlier in some syndromes).");
      if (L.length === (age > 0 ? 0 : 1)) L.push("No NG12 pancreatic trigger ticked — safety-net and review if symptoms persist.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
