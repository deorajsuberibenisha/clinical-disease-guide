/* New-disease batch N-8 calculators (4 Dec 2026). File: js/calcs-n8.js
   magplan: Merck hypo/hypermagnesemia (2025); Bhutan STG eclampsia MgSO4 toxicity checks; NEML MgSO4 50% (1 g/2 mL). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  magplan(el, U) {
    el.innerHTML = `<h4>Magnesium: replacement or toxicity plan (Merck 2025 / Bhutan NEML)</h4><div class="row"><label>Serum magnesium<input type="number" step="any" data-k="mg" placeholder="e.g. 0.42"></label>${sel("u", "Unit", [["mmol", "mmol/L"], ["mgdl", "mg/dL"]])}</div><div class="checks" style="margin-top:8px">${chk("sev", "Seizures, arrhythmia (e.g. torsades) or tetany")}${chk("ckd", "Kidney failure or poor urine output")}${chk("tox", "Absent reflexes, RR under 12, low BP (toxicity signs)")}${chk("refr", "Low potassium or calcium not correcting")}</div><div class="out" aria-live="polite">Enter serum magnesium.</div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, v = U.num(g("mg")), out = U.$(".out", el);
      if (!(v > 0)) { out.textContent = "Enter serum magnesium."; return; }
      const mm = g("u").value === "mgdl" ? v / 2.43 : v;
      if (mm > 10) { out.textContent = "Check the value and unit."; return; }
      const L = [`Magnesium <b>${r2(mm)} mmol/L</b> (${r1(mm * 2.43)} mg/dL).`];
      const ckd = c("ckd");
      if (mm > 1.05 || c("tox")) {
        L.push(mm >= 5 || c("tox") ? "<b>Magnesium toxicity</b>: stop all magnesium; support breathing and circulation; <b>10% calcium gluconate 10–20 mL IV slowly</b> with ECG; IV fluids + furosemide if kidneys work; <b>haemodialysis</b> if severe or kidney failure." : "<b>High magnesium</b>: stop magnesium-containing antacids, laxatives and infusions; check kidney function; recheck level.");
        L.push("Eclampsia: withhold the next MgSO₄ dose if reflexes absent, RR under 12/min or urine under 100 mL in 4 h (Bhutan STG).");
      } else if (mm >= 0.7) {
        L.push(c("refr") ? "Normal level but refractory low K or Ca: body stores may be low — consider empirical replacement if kidneys work (Merck)." : "Normal magnesium.");
      } else {
        const severe = c("sev") || mm < 0.5;
        if (c("sev")) L.push(`<b>Severe/symptomatic</b>: magnesium sulfate <b>${ckd ? "2 g" : "2–4 g"} IV over 5–10 min</b> = ${ckd ? "4 mL" : "4–8 mL"} of 50%, diluted to 20% (add 1.5× its volume of water) or in 100 mL; repeat if seizures persist up to 10 g over 6 h; then 10 g in 1 L 5% dextrose over 24 h, then up to 2.5 g 12-hourly.`);
        else if (mm < 0.5) L.push(`<b>Under 0.50 mmol/L, milder symptoms</b>: magnesium sulfate <b>1 g/hour IV</b> in 5% dextrose for up to ${ckd ? "4–5" : "10"} hours (2 mL of 50% per gram).`);
        else L.push("Mild (0.50–0.69 mmol/L): oral magnesium salt if available (magnesium gluconate 500–1000 mg three times daily for 3–4 days — not on NEML), or small IV doses over 3–5 days if needed.");
        if (ckd && severe) L.push("<b>Kidney impairment</b>: use the lower doses, check magnesium after each dose — risk of toxicity.");
        L.push("Correct potassium and calcium as well; IV sulfate can lower ionised calcium. Treat the cause (PPI, diuretic, alcohol, diarrhoea); give thiamine in alcohol use disorder.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go);
  },

  constipplan(el, U) {
    el.innerHTML = `<h4>Adult constipation: next step (Merck 2026 / AGA–ACG 2023 / Bhutan NEML)</h4><div class="row"><label>Age (years)<input type="number" step="any" data-k="age" placeholder="e.g. 58"></label>${sel("now", "Current treatment", [["0", "Nothing yet / diet only"], ["osm", "Lactulose (osmotic)"], ["both", "Lactulose + senna"]])}</div><div class="checks" style="margin-top:8px">${chk("red", "Red flag: weight loss, blood in stool, anaemia, family history of bowel cancer")}${chk("obs", "Severe pain, vomiting, distension, no flatus")}${chk("imp", "Hard stool impacted on rectal exam / overflow leakage")}${chk("op", "Taking a regular opioid")}${chk("ckd", "Kidney impairment")}${chk("preg", "Pregnant")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), now = g("now").value, out = U.$(".out", el);
      if (c("obs")) { out.innerHTML = "<p style='margin:0'><b>Possible bowel obstruction</b>: no laxatives; nil by mouth, IV fluids, erect/supine abdominal X-ray, urgent surgical review.</p>"; return; }
      const L = [];
      if (c("red") || age >= 50 && now === "0") L.push(c("red") ? "<b>Red flag present: refer for colonoscopy</b> (do not just give laxatives); FBC, TSH, calcium." : "New constipation at 50 or over: check FBC, TSH, calcium; colonoscopy if recent change or no clear cause (Merck).");
      if (c("imp")) L.push("<b>Impaction first</b>: tap-water enema, then small hypertonic enemas; manual disimpaction with analgesia if needed; then regular laxatives.");
      L.push("Stop or reduce constipating drugs (opioids, iron, calcium, anticholinergics, verapamil); fibre 15–20 g/day, fluids, walking, toilet time after breakfast.");
      if (c("op")) L.push("<b>Opioid</b>: senna 15 mg at night regularly, plus lactulose 15 mL twice daily if stools are hard — not fibre alone.");
      else if (now === "0") L.push("Start <b>lactulose 15 mL once or twice daily</b> (NEML 10 g/15 mL); titrate to soft stool every 1–3 days.");
      else if (now === "osm") L.push("<b>Add senna 15 mg at night</b> (NEML); glycerin suppository 4 g for rescue.");
      else L.push("Check adherence and doses (lactulose up to 30 mL twice daily, senna up to 30 mg); TSH, calcium; <b>refer</b> if still refractory — possible defecatory disorder.");
      if (c("ckd")) L.push("Kidney impairment: avoid magnesium hydroxide and phosphate enemas.");
      if (c("preg")) L.push("Pregnancy: fibre and fluid first; lactulose; senna short-term.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  haemoptysisplan(el, U) {
    el.innerHTML = `<h4>Haemoptysis: severity and first steps (Merck 2025 / Wand 2018 / Bhutan TB guideline)</h4><div class="row"><label>Blood coughed in 24 h (mL, 1 cup ≈ 200)<input type="number" step="any" data-k="vol" placeholder="e.g. 50"></label><label>SpO₂ (%)<input type="number" step="any" data-k="spo2" placeholder="e.g. 95"></label><label>Systolic BP<input type="number" step="any" data-k="sbp" placeholder="e.g. 120"></label>${sel("side", "Bleeding side (if known)", [["u", "Unknown"], ["l", "Left"], ["r", "Right"]])}</div><div class="checks" style="margin-top:8px">${chk("tb", "Cough 2+ weeks, fever, night sweats or weight loss, or TB contact")}${chk("smk", "Smoker over 40 years old")}${chk("anti", "On anticoagulant/antiplatelet or bleeding disorder")}${chk("pe", "Sudden breathlessness, pleuritic pain or leg swelling")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, vol = U.num(g("vol")), sp = U.num(g("spo2")), sbp = U.num(g("sbp")), side = g("side").value, out = U.$(".out", el);
      const massive = vol >= 200 || (sp > 0 && sp < 90) || (sbp > 0 && sbp < 90);
      const L = [];
      if (massive) {
        L.push(`<b>MASSIVE / life-threatening haemoptysis</b>: call for help; oxygen; suction; ${side === "u" ? "lie on the side you think is bleeding (listen for crackles)" : `<b>lie ${side === "l" ? "LEFT" : "RIGHT"} side down</b> to protect the good lung`}.`);
        L.push("Two large IV lines; cross-match; transfuse for shock; reverse anticoagulants (vitamin K, plasma, platelets).");
        L.push("Tranexamic acid <b>1 g IV slowly</b> (10 mL of 100 mg/mL), repeat 8-hourly if needed.");
        L.push("If the patient cannot clear blood: intubate with a large tube (senior). Urgent transfer to JDWNRH for bronchoscopy; referral for bronchial artery embolisation.");
      } else {
        L.push(vol > 0 ? `Non-massive (${vol} mL in 24 h).` : "Enter volume if known.");
        L.push("Chest X-ray, FBC, platelets, PT/INR, APTT, creatinine, urinalysis.");
        L.push("If bleeding continues: nebulised tranexamic acid <b>500 mg (5 mL of 100 mg/mL) three times daily</b> (Wand 2018).");
      }
      L.push(`<b>Sputum Xpert MTB/RIF</b>${c("tb") ? " — presumptive TB" : ""} (Bhutan TB guideline: every cough with haemoptysis).`);
      if (c("smk")) L.push("Smoker over 40: CT chest and bronchoscopy for cancer even if X-ray is normal.");
      if (c("anti")) L.push("Check INR/platelets; stop or reverse the drug if bleeding is significant; still look for a lung lesion.");
      if (c("pe")) L.push("Possible pulmonary embolism: CT pulmonary angiography (see DVT/PE page).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  foreskinplan(el, U) {
    el.innerHTML = `<h4>Foreskin problem: classify and plan (EAU 2026 / Merck)</h4><div class="row"><label>Age (years)<input type="number" step="any" data-k="age" placeholder="e.g. 4"></label></div><div class="checks" style="margin-top:8px">${chk("para", "Foreskin stuck BEHIND the glans with swelling")}${chk("scar", "White, scarred, fibrous ring (does not pout when gently pulled)")}${chk("bal", "Redness, swelling or pus of glans/foreskin now")}${chk("rec", "2 or more episodes of balanitis")}${chk("sym", "Pain, painful erections, bleeding/splitting, or poor stream")}${chk("uti", "Recurrent UTI with a urinary tract anomaly (VUR, valves)")}${chk("anom", "Hypospadias, buried penis, curvature or other penile anomaly")}${chk("ster", "Already completed 4–8 weeks of steroid cream")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, age = U.num(U.$("[data-k=age]", el)), out = U.$(".out", el);
      const L = [];
      if (c("para")) { out.innerHTML = "<p style='margin:0'><b>PARAPHIMOSIS — emergency.</b> Analgesia (paracetamol/ibuprofen, lignocaine gel or penile block); squeeze the glans firmly for several minutes; push the glans back while pulling the foreskin forward. If it fails: <b>dorsal slit</b> now; circumcision later.</p>"; return; }
      if (c("anom")) L.push("<b>Penile anomaly present: do NOT circumcise</b> — refer to a paediatric surgeon (EAU strong).");
      if (c("bal")) L.push("Balanoposthitis now: warm salt-water baths, analgesia, hygiene; oral cefalexin if pus, cellulitis or fever; clotrimazole if candida (adults, diabetics). Check glucose if older or recurrent.");
      const needs = c("scar") || c("sym") || c("rec") || c("uti");
      if (!needs && !c("bal")) L.push(`<b>Physiological phimosis${age > 0 && age < 6 ? " / adhesions" : ""}</b>: reassure; no forced retraction; ballooning is normal. Review only if symptoms appear.${age >= 16 ? " Persisting after puberty is less likely to resolve — consider steroid cream." : ""}`);
      if (needs) {
        if (c("ster") || c("rec") && c("scar")) L.push("<b>Surgery</b>: circumcision (always if BXO/scarring) or preputioplasty if the family prefers; send the foreskin for histology.");
        else L.push("<b>Steroid cream</b>: betamethasone 0.05% (RRH) or hydrocortisone 1% to the tight ring under gentle retraction, <b>twice daily for 4–8 weeks</b>; then daily gentle retraction to prevent recurrence. Surgery if it fails.");
        if (c("uti")) L.push("Urinary tract anomaly with recurrent UTI: treat the phimosis even without symptoms (EAU strong).");
        if (c("rec")) L.push("Recurrent balanoposthitis is an indication for circumcision.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  abusecheck(el, U) {
    el.innerHTML = `<h4>Child maltreatment: concern level and first response (NICE CG89 / Bhutan CCPA 2011 / WHO 2017)</h4><div class="row"><label>Age (months)<input type="number" step="any" data-k="age" placeholder="e.g. 4"></label><label>Hours since sexual assault (if any)<input type="number" step="any" data-k="hrs" placeholder="optional"></label></div><div class="checks" style="margin-top:8px">${chk("nm", "Bruise or injury in a child not yet mobile")}${chk("pat", "Patterned injury (hand, belt, stick, bite, ligature, cigarette, immersion burn)")}${chk("fx", "Fracture or head injury with absent/unsuitable explanation")}${chk("story", "Explanation changes, delay in seeking care, or does not fit development")}${chk("disc", "Child discloses abuse")}${chk("sex", "Anogenital injury, STI (under 13) or pregnancy in a young girl")}${chk("neg", "Faltering growth, untreated illness, poor supervision or hygiene")}${chk("beh", "Fear of carer, withdrawal, self-harm, sexualised behaviour")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, hrs = U.num(g("hrs")), age = U.num(g("age")), out = U.$(".out", el);
      const suspect = c("nm") || c("pat") || c("fx") || c("disc") || c("sex");
      const consider = c("story") || c("neg") || c("beh");
      if (!suspect && !consider && !(hrs > 0)) { out.textContent = "Tick any findings."; return; }
      const L = [];
      L.push(suspect ? "<b>SUSPECT maltreatment</b> (serious concern): treat injuries, admit if the child is not safe, tell the senior doctor and social worker." : "<b>CONSIDER maltreatment</b>: gather more information, discuss with a senior, record carefully and review.");
      L.push("Record the history in the carer's words, the child's exact words, a body map and measurements; photographs with consent.");
      if (suspect) L.push("<b>Inform the police or a child welfare officer</b> — Child Care and Protection Act 2011 s.60 (any person). Advice: helpline <b>1098</b>. Check siblings.");
      if ((c("nm") || c("fx")) && age > 0 && age < 24) L.push("Under 2 years: FBC, platelets, PT/APTT; <b>skeletal survey</b>; <b>CT head</b> if under 1 year or neurological signs; ophthalmology for retinal haemorrhages; liver enzymes, amylase, urine.");
      if (c("sex") || hrs > 0) {
        const pep = hrs > 0 ? (hrs <= 72 ? "<b>HIV PEP now</b> (within 72 h): TDF + 3TC + DTG for 28 days (child doses by weight)" : "Over 72 h: PEP no longer indicated — test for HIV now and at 6 weeks and 3 months") : "HIV PEP within 72 h of assault: TDF + 3TC + DTG for 28 days";
        const ec = hrs > 0 ? (hrs <= 120 ? "<b>Emergency contraception now</b> (within 120 h): levonorgestrel 1.5 mg once, if a pubertal girl after penile–vaginal assault" : "Over 120 h: emergency contraception not effective — pregnancy test and follow-up") : "Emergency contraception within 120 h for pubertal girls";
        L.push(`Sexual abuse: ${pep}; ${ec}; STI prophylaxis if testing not feasible; hepatitis B vaccine; one examination by a trained clinician with a chaperone; psychological support.`);
      }
      if (c("neg")) L.push("Neglect: treat the medical problem, plot growth, check vaccines, involve social services and the health assistant; plan home follow-up.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
