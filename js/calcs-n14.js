/* New-disease batch N-14 calculators (4 Dec 2026, session f75a768b). File: js/calcs-n14.js
   adrenaldose: Endocrine Society 2016 (PMC4880116) crisis, sick-day and surgery hydrocortisone doses; BSA by Mosteller. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  adrenaldose(el, U) {
    el.innerHTML = `<h4>Hydrocortisone dosing: crisis, sick days, surgery (Endocrine Society 2016)</h4><div class="row">${sel("pt", "Patient", [["a", "Adult"], ["c", "Child"]])}<label>Weight kg<input type="number" step="any" data-k="wt" placeholder="e.g. 18"></label><label>Height cm (child)<input type="number" step="any" data-k="ht" placeholder="e.g. 108"></label>${sel("sit", "Situation", [["cr", "Adrenal crisis / shock"], ["f38", "Fever &gt;38 °C at home"], ["f39", "Fever &gt;39 °C at home"], ["vom", "Vomiting, cannot take tablets"], ["min", "Minor/moderate surgery"], ["maj", "Major surgery, labour, ICU"], ["mt", "Routine maintenance"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), child = g("pt").value === "c", wt = U.num(g("wt")), ht = U.num(g("ht")), sit = g("sit").value, out = U.$(".out", el);
      const L = [];
      const bsa = child && wt > 0 && ht > 0 ? Math.sqrt(wt * ht / 3600) : null;
      const m2 = (x) => bsa ? Math.round(x * bsa) : null;
      if (child && !bsa && sit !== "f38" && sit !== "f39") L.push("Enter weight and height for body-surface-area doses (or use age estimates: infant 25 mg, school-age 50 mg, adolescent 100 mg).");
      if (bsa) L.push(`BSA ${bsa.toFixed(2)} m² (Mosteller).`);
      if (sit === "cr") {
        if (child) L.push(`<b>Crisis</b>: hydrocortisone 50–100 mg/m² IV/IM bolus${bsa ? ` = <b>${m2(50)}–${m2(100)} mg</b>` : ""}, then 50–100 mg/m²/day divided 6-hourly${bsa ? ` (${m2(50)}–${m2(100)} mg/day)` : ""}; 0.9% saline 20 mL/kg${wt > 0 ? ` = <b>${Math.round(wt * 20)} mL</b>` : ""} bolus, repeat up to 60 mL/kg in the first hour; glucose 5–10 mL/kg of 10% dextrose if low${wt > 0 ? ` (${Math.round(wt * 5)}–${Math.round(wt * 10)} mL)` : ""}.`);
        else L.push("<b>Crisis</b>: hydrocortisone <b>100 mg IV now</b>, then <b>200 mg/24 h</b> (infusion or 50 mg 6-hourly), halve next day; <b>1000 mL 0.9% saline in the first hour</b>; dextrose if glucose low; treat trigger; cardiac monitoring.");
        L.push("No hydrocortisone available: prednisolone as alternative; dexamethasone only if nothing else.");
      }
      if (sit === "f38" || sit === "f39") L.push(`Fever ${sit === "f39" ? "&gt;39 °C: <b>triple</b>" : "&gt;38 °C: <b>double</b>"} the usual glucocorticoid dose until recovery (usually 2–3 days); extra salty fluids.`);
      if (sit === "vom") L.push(child ? `Vomiting: hydrocortisone IM 50 mg/m²${bsa ? ` = <b>${m2(50)} mg</b>` : ""} and come to hospital.` : "Vomiting: hydrocortisone <b>100 mg IM or SC</b> and come to hospital.");
      if (sit === "min") L.push(child ? "Minor surgery: hydrocortisone IM 50 mg/m² or double/triple usual doses." : "Minor/moderate surgery: hydrocortisone <b>25–75 mg/24 h</b> for 1–2 days.");
      if (sit === "maj") L.push(child ? `Major surgery: hydrocortisone 50 mg/m² IV${bsa ? ` (${m2(50)} mg)` : ""} then 50–100 mg/m²/day 6-hourly with dextrose-containing fluids.` : "Major surgery/labour/ICU: hydrocortisone <b>100 mg IV</b> then <b>200 mg/24 h</b> (or 50 mg 6-hourly); taper rapidly after.");
      if (sit === "mt") L.push(child ? `Maintenance: hydrocortisone 8 mg/m²/day${bsa ? ` ≈ <b>${(8 * bsa).toFixed(1)} mg/day</b>` : ""} in 3–4 doses (avoid prednisolone in children); fludrocortisone 100 µg/day if aldosterone deficient; salt in infancy.` : "Maintenance: hydrocortisone 15–25 mg/day in 2–3 doses (largest on waking) or <b>prednisolone 3–5 mg/day</b> (Bhutan: no oral hydrocortisone on NEML); fludrocortisone 50–100 µg if aldosterone deficient.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  cushingcheck(el, U) {
    el.innerHTML = `<h4>Cushingoid features: next step (Merck 2026; taper principles standard)</h4><div class="row">${sel("ster", "Steroid exposure (any route, incl. injections, creams, remedies)", [["n", "None found"], ["s", "Short course (&lt;3 weeks)"], ["l", "Long-term / repeated"]])}${sel("test", "Screening result", [["", "Not done"], ["dsn", "1 mg DST: 8–9 am cortisol &lt;50 nmol/L"], ["dsa", "1 mg DST: cortisol ≥50 nmol/L"], ["ufc", "24-h UFC &gt;4× upper limit"]])}${sel("acth", "ACTH (if Cushing confirmed)", [["", "Not done"], ["low", "Low / suppressed"], ["nh", "Normal or high"]])}</div><div class="checks" style="margin-top:8px">${chk("bru", "Easy bruising / thin skin")}${chk("str", "Wide purple striae")}${chk("pw", "Proximal weakness")}${chk("ple", "Facial plethora")}${chk("k", "Low potassium, rapid onset, smoker")}${chk("child", "Child: weight gain with slowing growth")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, ster = g("ster").value, test = g("test").value, acth = g("acth").value, out = U.$(".out", el);
      const L = [];
      const sig = ["bru", "str", "pw", "ple"].filter(c).length;
      if (ster === "l") L.push("<b>Steroid-induced Cushing</b> likely: lowest effective dose, steroid-sparing treatment; <b>taper — never stop suddenly</b>; sick-day cover; check adrenal function before stopping; protect bones, BP, glucose.");
      else if (ster === "s") L.push("Short steroid course: features should settle; reassess after stopping.");
      if (ster === "n") {
        if (!test) L.push(`${sig} discriminating sign${sig === 1 ? "" : "s"} (bruising, striae, weakness, plethora). ${sig || c("child") ? "Screen: <b>1 mg overnight dexamethasone test</b> or 24-h urine free cortisol (2–3 collections)." : "Endogenous Cushing unlikely without typical signs — screen only if strong suspicion."}`);
        else if (test === "dsn") L.push("Normal suppression: Cushing syndrome excluded (unless strong suspicion — repeat/other test).");
        else L.push("<b>Abnormal screen</b>: confirm with a second test (24-h UFC, late-night salivary cortisol), then ACTH.");
        if (acth === "low") L.push("ACTH low: <b>adrenal</b> cause — adrenal CT, surgery referral.");
        if (acth === "nh") L.push("ACTH normal/high: pituitary (MRI) or ectopic source (chest CT) — endocrinology.");
      }
      if (c("k")) L.push("Low potassium with rapid onset: think <b>ectopic ACTH</b> (small-cell lung, neuroendocrine) — urgent work-up; replace potassium (spironolactone).");
      if (c("child")) L.push("Child with weight gain and falling height velocity: Cushing until proven otherwise — paediatric endocrinology.");
      if (L.length) L.push("Meanwhile: treat BP and diabetes; consider VTE prophylaxis if hospitalised with severe disease.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  pitcheck(el, U) {
    el.innerHTML = `<h4>Pituitary: prolactin and axis check (Merck 2025)</h4><div class="row"><label>Prolactin result<input type="number" step="any" data-k="prl" placeholder="e.g. 180"></label><label>Lab upper limit<input type="number" step="any" data-k="uln" placeholder="e.g. 25"></label>${sel("t4", "Free T4 / TSH", [["", "Not done"], ["c", "Low fT4 with low/normal TSH"], ["p", "Low fT4 with high TSH"], ["n", "Normal"]])}${sel("cor", "Morning cortisol", [["", "Not done"], ["l", "Low"], ["n", "Normal"]])}</div><div class="checks" style="margin-top:8px">${chk("preg", "Pregnant or breastfeeding")}${chk("drug", "On antipsychotic, metoclopramide or domperidone")}${chk("ckd", "Kidney failure")}${chk("vis", "Headache / visual field loss")}${chk("apo", "Sudden severe headache, visual loss, eye palsy, drowsiness")}${chk("pph", "Severe postpartum haemorrhage, failed lactation")}${chk("poly", "Polyuria, thirst")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, prl = U.num(g("prl")), uln = U.num(g("uln")), t4 = g("t4").value, cor = g("cor").value, out = U.$(".out", el);
      const L = [];
      if (c("apo")) L.push("<b>Pituitary apoplexy</b>: IV hydrocortisone now, urgent imaging and neurosurgery.");
      if (prl > 0 && uln > 0) {
        const x = prl / uln;
        let s = `Prolactin <b>${x.toFixed(1)}× upper limit</b>. `;
        if (c("preg")) s += "Pregnancy/breastfeeding raises prolactin — usually physiological.";
        else if (c("drug")) s += "Drug-induced rise likely — review medicine with prescriber before imaging if mild.";
        else if (t4 === "p") s += "Primary hypothyroidism can raise prolactin — treat and recheck.";
        else if (x > 5) s += "Typical of a <b>prolactinoma</b> — pituitary MRI; dopamine agonist (cabergoline preferred).";
        else if (x > 1) s += "Mild rise: also consider stalk compression by a non-functioning mass (rarely &gt;3–4×) or kidney failure; MRI if no other cause.";
        else s += "Normal.";
        L.push(s);
      }
      if (t4 === "c") L.push("Low fT4 with low/normal TSH = <b>central hypothyroidism</b>: check cortisol; replace steroid <b>before</b> thyroxine; monitor by free T4.");
      if (cor === "l") L.push("Low cortisol: glucocorticoid replacement (prednisolone 3–5 mg/day or hydrocortisone) with sick-day rules; test with stimulation when stable.");
      if (c("pph")) L.push("Severe PPH with failed lactation/amenorrhoea: think <b>Sheehan syndrome</b> — check all axes.");
      if (c("vis")) L.push("Headache/visual loss: MRI and formal visual fields; neurosurgery for macroadenoma.");
      if (c("poly")) L.push("Polyuria: check sodium, serum and urine osmolality — diabetes insipidus? (desmopressin).");
      if (!L.length) L.push("Enter results or tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  coldinjury(el, U) {
    el.innerHTML = `<h4>Hypothermia stage and rewarming; frostbite thaw decision (Merck 2026 / WMS / AHA 2025)</h4><div class="row"><label>Core temperature °C<input type="number" step="any" data-k="t" placeholder="e.g. 29"></label>${sel("avpu", "Consciousness (if no thermometer)", [["", "—"], ["a", "Alert, shivering"], ["v", "Responds to voice, not shivering"], ["p", "Responds to pain / unresponsive with vital signs"], ["u", "No vital signs"]])}<label>Weight kg<input type="number" step="any" data-k="wt" placeholder="e.g. 60"></label></div><div class="checks" style="margin-top:8px">${chk("unst", "Unstable (shock, arrhythmia)")}${chk("cause", "Trauma, toxin, alcohol, hypothyroid/adrenal suspected")}${chk("fb", "Frozen digits / frostbite")}${chk("refr", "Must walk out / refreezing likely")}${chk("hb", "Haemorrhagic blisters or cyanotic tissue")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, t = U.num(g("t")), av = g("avpu").value, wt = U.num(g("wt")), out = U.$(".out", el);
      const L = [];
      let st = null;
      if (t > 0) st = t > 35 ? "none" : t >= 32 ? "mild" : t >= 28 ? "moderate" : t >= 24 ? "severe" : "profound";
      else if (av) st = { a: "mild", v: "moderate", p: "severe", u: "profound" }[av];
      if (st === "none") L.push("Core temperature above 35 °C: not hypothermic.");
      else if (st) {
        L.push(`<b>${st[0].toUpperCase() + st.slice(1)} hypothermia</b>${t > 0 ? ` (${t} °C)` : " (estimated from consciousness)"}: remove wet clothes, insulate, horizontal, gentle handling.`);
        if (st === "mild" && !c("unst") && !c("cause")) L.push("Passive rewarming (blankets, warm room, warm sweet drinks if alert).");
        else L.push("<b>Active rewarming</b>: forced air/heat to the thorax first, warmed humidified oxygen" + (st === "severe" || st === "profound" ? "; <b>core rewarming</b> (warm IV fluids, thoracic/peritoneal lavage; ECLS if available) — evacuate early." : "."));
        L.push(`Warmed (40–42 °C) 0.9% saline ${wt > 0 ? (wt < 40 ? `20 mL/kg = <b>${Math.round(wt * 20)} mL</b>` : "<b>500 mL–2 L</b>") : "500 mL–2 L (child 20 mL/kg)"}; bedside glucose; ECG.`);
        if (st === "profound" || av === "u") L.push("<b>No vital signs</b>: CPR (intermittent on long transport); one shock at max energy, then defer shocks and ALS drugs until &gt;30 °C; continue to 32 °C unless lethal injury.");
        if (c("cause")) L.push("Look for/treat contributing cause: alcohol, trauma, sepsis, hypoglycaemia, hypothyroidism, adrenal insufficiency.");
      }
      if (c("fb")) {
        if (c("refr")) L.push("Frostbite with refreezing risk: <b>do not thaw yet</b> — keep dry, padded, protected; keep the body warm; thaw at destination.");
        else L.push("Frostbite: once core is stable, immerse in <b>37–39 °C</b> circulating water for 15–30 min; no fire, no rubbing; ibuprofen, opioid for pain, tetanus prophylaxis.");
        if (c("hb")) L.push("Deep frostbite (haemorrhagic blisters/cyanosis): leave haemorrhagic blisters intact; specialist — iloprost within 48–72 h or thrombolysis within 24 h where available; delay surgery.");
      }
      if (!L.length) L.push("Enter core temperature or consciousness level.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  heatcheck(el, U) {
    el.innerHTML = `<h4>Heat illness: heatstroke or heat exhaustion? (Merck 2025)</h4><div class="row"><label>Core (rectal) temperature °C<input type="number" step="any" data-k="t" placeholder="e.g. 41.5"></label></div><div class="checks" style="margin-top:8px">${chk("cns", "Confusion, odd behaviour, ataxia, seizure or coma")}${chk("exp", "Heat exposure or exertion")}${chk("fev", "Fever/illness before the heat, rash, neck stiffness")}${chk("drug", "Antipsychotic, SSRI, stimulant use")}${chk("dark", "Dark urine / muscle pain")}${chk("ice", "Cold water / immersion possible")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, t = U.num(g("t")), out = U.$(".out", el);
      const L = [];
      if (c("cns") && (t > 40 || (c("exp") && !(t > 0)))) {
        L.push("<b>Heatstroke</b>: cool NOW — " + (c("ice") ? "cold/ice-water immersion" : "strip, tepid water spray + fan, ice packs to neck/axillae/groin") + "; target &lt;39 °C within 30 min, stop at ~39 °C; oxygen, isotonic saline, glucose; protect airway; benzodiazepine for shivering. No paracetamol, no dantrolene.");
        L.push("Labs: FBC, PT/APTT, electrolytes (K), urea, creatinine, calcium, CK, liver tests, glucose, urine myoglobin.");
      } else if (c("cns") && t > 0) L.push(`Confused with ${t} °C (≤40): consider heatstroke if exposure fits, but look hard for sepsis, malaria, meningitis, drug syndromes, thyroid storm, seizures, stroke.`);
      else if (c("exp")) L.push("Normal mental state: <b>heat exhaustion/cramps</b> — rest in shade, cool, oral rehydration with salt (IV saline if vomiting); escalate if confusion develops or temperature rises.");
      if (c("fev")) L.push("Fever before heat exposure or meningism: treat as infection too — malaria test, cultures, antibiotics.");
      if (c("drug")) L.push("Drug-related hyperthermia possible (NMS, serotonin syndrome, stimulants) — see Poisoning; cooling still applies.");
      if (c("dark")) L.push("Possible rhabdomyolysis: CK, potassium, creatinine; generous isotonic fluids with urine output monitoring.");
      if (!L.length) L.push("Enter core temperature and tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
