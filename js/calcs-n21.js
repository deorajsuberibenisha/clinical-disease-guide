/* New-disease batch N-21 calculators (4 Dec 2026, scheduled run). File: js/calcs-n21.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* hoarsecheck: Merck laryngeal overview/laryngitis/cancer/vocal fold paralysis; NICE NG12 §1.8.1 */
  hoarsecheck(el, U) {
    el.innerHTML = `<h4>Hoarseness: who needs laryngoscopy or urgent referral?</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 55"></label><label>Weeks hoarse<input type="number" data-k="wk" step="0.5" placeholder="e.g. 4"></label></div><div class="checks" style="margin-top:8px">${chk("str", "Stridor or breathing difficulty")}${chk("smk", "Smoker / tobacco or heavy alcohol")}${chk("lump", "Unexplained neck lump")}${chk("dys", "Dysphagia, painful swallowing or ear pain")}${chk("wl", "Weight loss or haemoptysis")}${chk("uri", "Started with a cold / voice overuse")}${chk("br", "Breathy weak voice, coughs on drinks")}${chk("surg", "Recent thyroid/neck/chest surgery")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), wk = U.num(g("wk")), out = U.$(".out", el), L = [];
      if (c("str")) L.push("<b>AIRWAY: stridor — sit up, oxygen, urgent ENT/anaesthesia.</b>");
      const persist = wk >= 3, red = c("smk") || c("lump") || c("dys") || c("wl");
      if (age >= 45 && (persist || c("lump")) && !c("uri")) L.push("<b>NICE NG12: age ≥45 with persistent unexplained hoarseness or neck lump — suspected cancer pathway referral for laryngoscopy.</b>");
      else if (wk >= 2 || red) L.push("Laryngoscopy needed (voice change ≥2–3 weeks or red flags): ENT referral.");
      if (c("br") || c("surg")) L.push("Possible vocal fold paralysis — laryngoscopy and imaging along the nerve path (skull base → neck → chest: thyroid, lung, mediastinal TB nodes, aortic arch).");
      if (c("uri") && wk > 0 && wk < 2 && !red) L.push("Likely acute viral laryngitis / voice strain — voice rest, fluids, no antibiotics; review if not better by 2–3 weeks.");
      if (!L.length) L.push("Enter age and weeks, tick features.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* hairlosscheck: Merck Alopecia + Alopecia areata (Sept 2026); STG tinea capitis */
  hairlosscheck(el, U) {
    el.innerHTML = `<h4>Hair loss: sort the type</h4><div class="row">${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}<label>Age years<input type="number" data-k="age" placeholder="e.g. 30"></label><label>Hairs per pull (pull test)<input type="number" data-k="pull" placeholder="e.g. 8"></label></div><div class="checks" style="margin-top:8px">${chk("pat", "Patchy (not diffuse)")}${chk("scar", "Scarred, shiny skin, no follicles")}${chk("scale", "Scaly patch / boggy swelling")}${chk("excl", "Smooth patch, short broken hairs, nail pits")}${chk("trig", "Illness, childbirth, surgery, crash diet or new drug 2–4 months ago")}${chk("chemo", "Chemotherapy/radiation 2–4 weeks ago")}${chk("vir", "Woman: hirsutism, acne, deep voice, irregular periods")}${chk("crown", "Thinning at temples/crown or widened central part, gradual")}${chk("brd", "Tight braids/ponytail, loss at hairline")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), pull = U.num(g("pull")), f = g("sex").value === "f", out = U.$(".out", el), L = [];
      if (c("vir") && f) L.push("<b>Red flag: virilisation</b> — testosterone and DHEAS; endocrine referral (exclude androgen-secreting tumour, PCOS).");
      if (c("scar")) L.push("<b>Scarring alopecia</b> — permanent loss risk: dermatology + scalp biopsy (discoid lupus, lichen planopilaris).");
      if (c("pat")) {
        if (c("scale")) L.push(`<b>Tinea capitis</b> likely${age > 0 && age < 15 ? " (child)" : ""} — KOH mount; oral antifungal (griseofulvin), not cream alone.`);
        else if (c("excl")) L.push("<b>Alopecia areata</b> — adults: intralesional triamcinolone 2.5–5 mg/mL every 4–8 weeks; children: potent topical steroid; check thyroid if symptoms.");
        else if (c("brd")) L.push("<b>Traction alopecia</b> — loosen hairstyles now, before scarring.");
        else L.push("Patchy loss: consider alopecia areata, tinea (KOH), trichotillomania (hairs of different lengths), secondary syphilis.");
      } else {
        if (c("chemo")) L.push("<b>Anagen effluvium</b> — expected after chemo/radiation; usually regrows.");
        if (c("trig") || pull > 6) L.push(`<b>Telogen effluvium</b>${pull > 6 ? " (pull test positive)" : ""} — trigger 3–4 months earlier; check Hb/ferritin, TSH; reassure: regrows over months.`);
        if (pull >= 3 && pull <= 6) L.push("Pull test " + pull + " hairs: above normal (2 or fewer). Repeat in other places; more than 4–6 is clearly positive.");
        if (c("crown")) L.push(f ? "<b>Female-pattern hair loss</b> — topical minoxidil (2% BD or 5% foam OD); check iron, ferritin, thyroid ± vitamin D." : "<b>Male-pattern hair loss</b> — no tests needed; topical minoxidil 5% BD and/or finasteride 1 mg daily; ≥6 months to judge.");
      }
      if (!L.length) L.push("Tick findings. Decide: patchy or diffuse; scarring or not.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* haemcheck: NICE NG12 §1.6.4–1.6.6; Merck Bladder cancer (Feb 2026), Renal cell carcinoma (Apr 2026) */
  haemcheck(el, U) {
    el.innerHTML = `<h4>Haematuria: suspected bladder/kidney cancer referral (NICE NG12)</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 60"></label>${sel("typ", "Haematuria", [["v", "Visible (red/brown urine)"], ["n", "Non-visible (dipstick/microscopy only)"]])}</div><div class="checks" style="margin-top:8px">${chk("uti", "UTI proven now (positive culture)")}${chk("per", "Persists/recurs after successful UTI treatment")}${chk("dys", "Dysuria")}${chk("wcc", "Raised white cell count on blood test")}${chk("rec", "Recurrent/persistent unexplained UTI")}${chk("smk", "Smoker or dye/rubber/paint/textile exposure")}${chk("mass", "Flank mass, unexplained fever, high calcium or polycythaemia")}${chk("ren", "Proteinuria, high BP or red cell casts")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), vis = g("typ").value === "v", out = U.$(".out", el), L = [];
      if (!age) { out.innerHTML = "<ul style='margin:0;padding-left:18px'><li>Enter age.</li></ul>"; return; }
      if (vis) {
        if (c("uti") && !c("per")) L.push("Visible haematuria with proven UTI: treat the UTI, then <b>re-test urine</b>. If haematuria persists or recurs → refer.");
        else if (age >= 45) L.push("<b>Suspected cancer pathway referral (bladder AND renal)</b>: age ≥45 with unexplained visible haematuria" + (c("per") ? " persisting after treated UTI" : "") + ". Imaging (US/CT urogram) + cystoscopy + cytology.");
        else L.push("Under 45: investigate (culture, creatinine, ultrasound); refer to urology if unexplained or recurrent — NICE age threshold not met but cancer still possible, especially smokers.");
      } else {
        if (age >= 60 && (c("dys") || c("wcc"))) L.push("<b>Suspected cancer pathway referral for bladder cancer</b>: age ≥60 with unexplained non-visible haematuria + " + (c("dys") ? "dysuria" : "raised WCC") + ".");
        else L.push("Non-visible haematuria: confirm on repeat; check BP, creatinine, urine protein; consider renal (glomerular) causes.");
      }
      if (c("rec") && age >= 60) L.push("Age ≥60 with recurrent/persistent unexplained UTI: consider non-urgent referral for bladder cancer.");
      if (c("mass")) L.push("Flank mass / paraneoplastic features: <b>contrast CT or MRI of kidneys</b> (renal cell carcinoma).");
      if (c("ren")) L.push("Proteinuria/hypertension/casts suggest glomerular disease — see Glomerular disease page; still exclude urological cancer if visible haematuria.");
      if (c("smk")) L.push("Smoking/occupational exposure raises bladder cancer risk — lower threshold to refer; advise stopping smoking.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* ntdcheck: Bhutan IMNCI 2024 §6.12.4 (ampicillin 50 mg/kg/dose 12-hourly <7 d, 8-hourly >7 d; gentamicin 4 mg/kg/dose daily); Merck Spina bifida (Jul 2026) */
  ntdcheck(el, U) {
    el.innerHTML = `<h4>Neural tube defect: newborn first care and antibiotic doses (IMNCI 2024)</h4><div class="row"><label>Weight kg<input type="number" data-k="wt" step="0.01" placeholder="e.g. 2.9"></label><label>Age days<input type="number" data-k="d" placeholder="e.g. 1"></label></div><div class="checks" style="margin-top:8px">${chk("open", "Open sac / myelomeningocele")}${chk("csf", "Sac ruptured or leaking fluid")}${chk("occ", "Skin marker only (hair tuft, dimple, sinus, birthmark)")}${chk("head", "Large/growing head or bulging fontanelle")}${chk("bs", "Stridor, poor swallowing or apnoea")}${chk("anen", "Anencephaly")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, wt = U.num(g("wt")), d = U.num(g("d")), out = U.$(".out", el), L = [];
      if (c("anen")) L.push("<b>Anencephaly</b> — not compatible with life: comfort care, warmth, feeding as able, support the family.");
      if (c("open") || c("csf")) {
        L.push("Sterile dressing over the lesion, keep warm, nurse prone/side; consult paediatric surgeon or <b>refer to neurosurgery</b>; counsel family.");
        if (wt > 0) {
          const amp = Math.round(wt * 50), gen = Math.round(wt * 4 * 10) / 10, int = d > 7 ? "8-hourly" : "12-hourly";
          L.push(`Ampicillin 50 mg/kg/dose = <b>${amp} mg IV ${int}</b> (${d > 7 ? "&gt;7 days old" : "≤7 days old"}) + gentamicin 4 mg/kg/dose = <b>${gen} mg IV once daily</b>.`);
        } else L.push("Enter weight for ampicillin + gentamicin doses.");
        if (c("csf")) L.push("Leaking/ruptured sac: high meningitis risk — urgent transfer.");
      }
      if (c("occ") && !c("open")) L.push("Occult spinal dysraphism possible — spinal ultrasound (young infant) or MRI; refer if abnormal (tethered cord).");
      if (c("head")) L.push("Hydrocephalus — cranial ultrasound; daily head circumference; neurosurgery (shunt).");
      if (c("bs")) L.push("Brainstem/Chiari II signs — urgent neurosurgical review; monitor breathing and feeding.");
      if (L.length) L.push("Mother: folic acid 0.4 mg daily before the next pregnancy (higher dose for previous NTD per specialist); recurrence risk 2–3%.");
      else L.push("Tick findings and enter weight/age.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* achdcheck: Merck ASD (Sept 2026), Coarctation (Apr 2023), Eisenmenger syndrome (Mar 2024) */
  achdcheck(el, U) {
    el.innerHTML = `<h4>Adult congenital heart disease: clues and Eisenmenger safety</h4><div class="row"><label>Right arm SBP<input type="number" data-k="arm" placeholder="e.g. 160"></label><label>Leg (ankle/thigh) SBP<input type="number" data-k="leg" placeholder="e.g. 120"></label><label>SpO₂ % at rest<input type="number" data-k="sat" placeholder="e.g. 84"></label><label>Haematocrit %<input type="number" data-k="hct" placeholder="e.g. 66"></label></div><div class="checks" style="margin-top:8px">${chk("fem", "Weak or delayed femoral pulses")}${chk("club", "Central cyanosis / clubbing")}${chk("hv", "Hyperviscosity symptoms (headache, visual change, TIA-like, fatigue)")}${chk("fe", "Low ferritin / iron deficiency")}${chk("af", "Atrial flutter/AF or breathless on exertion, young adult")}${chk("stk", "Stroke/TIA under 50")}${chk("preg", "Pregnant or planning pregnancy")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const arm = n("arm"), leg = n("leg"), sat = n("sat"), hct = n("hct");
      if ((arm > 0 && leg > 0 && arm > leg) || c("fem")) L.push(`<b>Possible coarctation</b>${arm && leg ? ` (arm ${arm} vs leg ${leg} mmHg — normally the leg is equal or higher)` : ""} — echo, CT/MR angiography, cardiology; untreated risks dissection, LVH, intracranial bleeding.`);
      const cyan = c("club") || (sat > 0 && sat < 90);
      if (cyan) {
        L.push("<b>Cyanotic adult</b> — think Eisenmenger/complex lesion: specialist ACHD/PAH care. Avoid dehydration, isometric exercise, high altitude, smoking; oxygen may help.");
        if (hct > 0) L.push(c("hv") ? `Hct ${hct}% <b>with</b> hyperviscosity symptoms: cautious phlebotomy to Hct 55–65% with simultaneous normal saline (specialist).` : `Hct ${hct}% without symptoms: <b>no phlebotomy</b> (compensated polycythaemia).`);
        if (c("fe")) L.push("Iron deficiency: replace iron carefully — it worsens outcomes in cyanotic patients.");
        if (c("preg")) L.push("<b>Pregnancy in Eisenmenger/cyanotic disease: very high risk — urgent specialist counselling; advise against pregnancy, effective contraception.</b>");
      } else if (c("preg")) L.push("Known/suspected CHD and pregnancy: pre-conception cardiology + obstetric review; fetal echo.");
      if (c("af") || c("stk")) L.push("Young adult with AF/flutter, exertional dyspnoea or stroke: echocardiography (with bubble study) for ASD/shunt.");
      if (!L.length) L.push("Enter BPs, SpO₂ and tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
