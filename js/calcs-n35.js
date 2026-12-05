/* New-disease batch N-35 calculators (5 Dec 2026). File: js/calcs-n35.js — drownplan, elecplan, coplan, fissureplan, tmdcheck.
   drownplan: AHA/AAP 2024 drowning update + Merck Drowning (Aug 2026). elecplan: Merck electrical and lightning injuries (2026).
   coplan: Bhutan STG 2024 §1.4.9 + Merck CO poisoning (2026) + Weaver 2000. fissureplan: Merck anal fissure + BJGP 2019.
   tmdcheck: Merck TMD myofascial pain (2025) + BMJ 2023 chronic TMD guideline. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  drownplan(el, U) {
    el.innerHTML = `<h4>Drowning: resuscitation and disposition (AHA/AAP 2024; Merck 2026)</h4><div class="row">${sel("st", "State now", [["arrest", "Not breathing / no pulse"], ["sym", "Breathing, with symptoms"], ["well", "Breathing, no symptoms"]])}${sel("age", "Age", [["a", "Adult"], ["c5", "Child 5 years or younger"], ["c", "Child over 5 years"]])}</div><div class="checks" style="margin-top:8px">${chk("cold", "Cold water or low core temperature")}${chk("dive", "Diving, fall or trauma")}${chk("cpr", "Needed CPR at the scene")}${chk("ment", "Abnormal mental state")}${chk("vit", "Low BP, or abnormal heart rate, breathing or lung sounds")}${chk("hyp", "Low SpO₂ or needs oxygen")}${chk("why", "No obvious cause (strong swimmer, unexplained)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, st = g("st").value, age = g("age").value, out = U.$(".out", el);
      const L = [];
      if (st === "arrest") {
        L.push("<b>Rescue breaths first</b>, then chest compressions once on land or a boat; AED as soon as available (AHA/AAP 2024).");
        L.push("Jaw thrust" + (c("dive") ? " with in-line spine stabilisation (diving/trauma)" : "") + "; do <b>not</b> use abdominal thrusts or try to drain water.");
        L.push("Standard ALS/PALS: adrenaline every 3–5 min; intubate and ventilate with 100% oxygen.");
        if (c("cold")) L.push("<b>Hypothermic</b>: keep resuscitating while rewarming; do not declare death until warm; ECMO if reachable (Merck).");
        out.innerHTML = ul(L); return;
      }
      if (c("dive")) L.push("Cervical spine precautions; CT head/neck if indicated.");
      if (c("cold")) L.push("Measure core temperature; remove wet clothes; rewarm (see hypothermia page).");
      const sick = st === "sym" || c("hyp") || c("ment") || c("vit") || (age === "a" && c("cpr"));
      if (sick) {
        L.push("<b>Admit</b>: oxygen to normal saturation; CPAP/NIV or intubation with PEEP if hypoxaemia persists; chest X-ray, ABG, ECG, glucose, electrolytes.");
        if (c("ment")) L.push("Altered consciousness: CT head; check glucose; consider alcohol or drugs.");
        L.push("No routine antibiotics or steroids; antibiotics only for grossly contaminated water or proven pneumonia.");
      } else {
        const longer = age !== "a" && (age === "c" || c("cpr"));
        L.push(`<b>Observe ${longer ? "for longer than 4–6 h" : "for 4–6 h"}</b> with SpO₂ and repeat chest examination${longer ? " — child with risk feature (age over 5 or CPR at scene, Merck)" : ""}.`);
        L.push("Discharge only if breathing, chest, oxygenation and mental state stay normal; return if cough, breathlessness or drowsiness develops.");
      }
      if (c("why")) L.push("Look for a cause: ECG (long QT), epilepsy, hypoglycaemia, alcohol.");
      L.push("Prevention advice: supervision, barriers around water, life jackets, no alcohol near water.");
      out.innerHTML = ul(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  elecplan(el, U) {
    el.innerHTML = `<h4>Electrical / lightning injury: plan (Merck 2026)</h4><div class="row">${sel("t", "Type", [["low", "Household / low voltage (≤ 500 V)"], ["high", "High voltage (> 500 V)"], ["light", "Lightning"]])}</div><div class="checks" style="margin-top:8px">${chk("arr", "Cardiac or respiratory arrest")}${chk("sym", "Any symptom (pain, palpitations, LOC, weakness)")}${chk("cp", "Chest pain or abnormal ECG")}${chk("heart", "Known structural heart disease")}${chk("preg", "Pregnant")}${chk("long", "Prolonged contact or could not let go")}${chk("burn", "Skin burns")}${chk("urine", "Dark urine, muscle pain or swollen tense limb")}${chk("fall", "Fall or thrown")}${chk("lip", "Child with burn at corner of mouth")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, t = g("t").value, out = U.$(".out", el);
      const L = [];
      if (c("arr")) {
        L.push("<b>Make the scene safe (power off)</b>, then CPR and defibrillation for VF.");
        if (t === "light") L.push("Lightning: arrested patients are often saveable — <b>treat them first</b> in a multi-casualty strike (reverse triage).");
      }
      const discharge = t === "low" && !c("arr") && !c("sym") && !c("cp") && !c("heart") && !c("preg") && !c("long") && !c("burn") && !c("urine") && !c("fall");
      if (discharge) {
        L.push("<b>Brief household shock, no symptoms, normal examination, not pregnant, no heart disease: no tests needed — can be discharged</b> (Merck). An ECG is reasonable if any doubt.");
      } else {
        L.push("ECG; full blood count, CK, creatinine, electrolytes; urinalysis for myoglobin" + (c("cp") ? "; troponin" : "") + ".");
        if (c("cp") || c("heart") || c("arr")) L.push("<b>Cardiac monitoring 6–12 h</b> (arrhythmia, chest pain, cardiac damage or structural heart disease).");
        if (t === "high" || c("urine") || c("burn")) L.push("Fluids titrated to <b>urine 0.5–1 mL/kg/h</b> (not burn-area formulas); watch compartments; surgical debridement; refer significant burns to a burn unit.");
        if (c("urine")) L.push("Myoglobinuria: keep urine output up; alkalinisation may help (specialist); check potassium and creatinine.");
        if (c("fall") || t === "high") L.push("Full trauma survey; spine imaging if thrown or fell; look for posterior shoulder dislocation and fractures.");
        if (t === "light") L.push("Lightning: check eardrums and eyes; cold mottled paralysed limbs (keraunoparalysis) usually recover within hours; cautious fluids.");
      }
      if (c("preg")) L.push("<b>Pregnant</b>: fetal assessment and monitoring (fetal injury possible).");
      if (c("burn") || t === "high") L.push("Tetanus prophylaxis for all electrical burns; IV opioid titrated for severe pain.");
      if (c("lip")) L.push("Lip burn: warn about labial artery bleeding when the scab separates at 5–10 days — pinch and return; refer to paediatric oral surgeon.");
      out.innerHTML = ul(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  coplan(el, U) {
    el.innerHTML = `<h4>Carbon monoxide poisoning: severity and plan (Bhutan STG 2024; Merck 2026)</h4><div class="row">${num("hb", "COHb % (if measured)", "e.g. 18")}${sel("o2", "Oxygen given before the sample?", [["n", "No"], ["y", "Yes"]])}</div><div class="checks" style="margin-top:8px">${chk("loc", "Loss of consciousness at any time")}${chk("ams", "Confusion, agitation or drowsiness now")}${chk("cp", "Chest pain, ECG ischaemia or arrhythmia")}${chk("seiz", "Seizure")}${chk("preg", "Pregnant")}${chk("fire", "House fire / smoke")}${chk("sym", "Headache, nausea or dizziness only")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const hbv = g("hb").value, hb = hbv === "" ? NaN : parseFloat(hbv);
      const L = ["Remove from the source; ABCDE; <b>100% oxygen by non-rebreather mask</b> (intubate if unconscious) until symptoms resolve."];
      if (!isNaN(hb) && (hb < 0 || hb > 100)) { out.innerHTML = "<p style='margin:0'>Enter a COHb between 0 and 100%.</p>"; return; }
      if (!isNaN(hb)) {
        const band = hb >= 60 ? "> 60%: coma, hypotension, respiratory failure likely" : hb > 30 ? "> 30%: breathless on effort, chest pain, confusion expected" : hb > 20 ? "> 20%: dizziness, weakness, poor judgement" : hb >= 10 ? "10–20%: headache, nausea" : "Below 10%";
        L.push(`COHb ${hb}% — ${band} (Merck).` + (g("o2").value === "y" ? " <b>Oxygen was given first — the peak was higher</b> (half-life about 74 min on 100% O₂)." : ""));
      } else L.push("No COHb: diagnose clinically. <b>SpO₂ is falsely normal</b> in CO poisoning.");
      const severe = c("loc") || c("ams") || c("cp") || c("seiz") || c("preg") || (!isNaN(hb) && hb > 25);
      if (severe) {
        L.push("<b>Severe features</b> (" + [c("loc") && "loss of consciousness", c("ams") && "altered mentation", c("cp") && "cardiac involvement", c("seiz") && "seizure", c("preg") && "pregnancy", !isNaN(hb) && hb > 25 && "COHb > 25%"].filter(Boolean).join(", ") + "): admit, ECG monitoring, troponin; <b>discuss hyperbaric oxygen</b> with an expert/poison centre only if a chamber is reachable and transfer is safe (evidence now controversial — Merck).");
      } else if (c("sym")) {
        L.push("Mild: oxygen until symptom-free; observe; ECG if older or coronary disease.");
      }
      if (c("preg")) L.push("Pregnancy: hyperbaric oxygen considered at lower levels; fetal assessment.");
      if (c("fire")) L.push("House fire: also think of <b>cyanide</b> (severe lactic acidosis, shock) and airway burns.");
      L.push("<b>Check everyone in the house</b>; no return until the heater, brazier, geyser or generator is vented or removed. Warn about late memory or mood problems.");
      out.innerHTML = ul(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  fissureplan(el, U) {
    el.innerHTML = `<h4>Anal fissure: stepwise plan (Merck 2026; BJGP 2019)</h4><div class="row">${sel("who", "Patient", [["a", "Adult"], ["c", "Child"], ["p", "Pregnant or breastfeeding"]])}${sel("dur", "Duration", [["ac", "Under 6 weeks (acute)"], ["ch", "6 weeks or more (chronic)"]])}${sel("site", "Site", [["mid", "Posterior or anterior midline"], ["lat", "Lateral, multiple or unusual"]])}</div><div class="checks" style="margin-top:8px">${chk("tx", "Already used topical GTN/diltiazem for 8 weeks without healing")}${chk("flag", "Weight loss, change in bowel habit, diarrhoea, mass, HIV risk or painless ulcer")}${chk("inc", "Weak continence or after childbirth injury")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, who = g("who").value, dur = g("dur").value, site = g("site").value, out = U.$(".out", el);
      const L = [];
      if (site === "lat" || c("flag")) L.push("<b>Atypical — look for a cause</b>: Crohn's disease, TB, syphilis, HIV, anal cancer. HIV and syphilis tests, biopsy (histology, Xpert), colonoscopy; refer.");
      L.push("Soft regular stools: fibre 18–30 g/day with fluids" + (who === "c" ? " (age-appropriate)" : "") + "; ispaghula or lactulose; warm sitz baths after stools; paracetamol or ibuprofen; avoid constipating opioids.");
      L.push("Lidocaine gel/ointment 1–2 minutes before stools — maximum 14 days.");
      if (who === "c") {
        L.push("Child: treat constipation; <b>refer if not better after 2 weeks</b> (BJGP).");
      } else if (dur === "ch" || c("tx")) {
        if (c("tx")) L.push("<b>Failed 8 weeks of topical therapy: refer</b> — botulinum toxin injection, or lateral internal sphincterotomy" + (c("inc") ? " (avoid: weak continence — advancement flap or specialist anorectal assessment)" : " (small risk of incontinence)") + ".");
        else L.push(who === "p" ? "Pregnant/breastfeeding: <b>avoid GTN</b>; continue conservative care; topical diltiazem only on specialist advice." : "<b>Sphincter relaxant 8 weeks</b>: GTN 0.2–0.4% twice daily (headache) or diltiazem 2% / nifedipine 0.2% twice daily (fewer side effects). Not on Bhutan NEML — compounded or referral.");
      } else {
        L.push("Acute: most heal with these measures; review at 6–8 weeks; add a sphincter relaxant if not healing.");
      }
      if (who === "a" && !c("tx")) L.push("Refer adults with pain after 8 weeks or a fissure still present at 16 weeks.");
      out.innerHTML = ul(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  tmdcheck(el, U) {
    el.innerHTML = `<h4>Jaw pain (TMD): red flags and plan (Merck 2025; BMJ 2023)</h4><div class="row">${sel("dur", "Duration", [["ac", "Under 3 months"], ["ch", "3 months or more"]])}</div><div class="checks" style="margin-top:8px">${chk("gca", "Older adult: new headache, jaw pain on chewing, scalp tenderness or visual symptoms")}${chk("inf", "Fever, facial swelling, bad tooth or trismus")}${chk("ex", "Jaw pain on exertion, relieved by rest")}${chk("neuro", "Numbness, facial weakness, mass or weight loss")}${chk("lock", "Sudden limited opening (jaw locked)")}${chk("brux", "Grinding or clenching, worn teeth")}${chk("osa", "Snoring or witnessed apnoea")}${chk("mood", "Poor sleep, stress or low mood")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, dur = g("dur").value, out = U.$(".out", el);
      const R = [];
      if (c("gca")) R.push("<b>Possible giant cell arteritis</b>: ESR/CRP today; if strongly suspected (especially with visual symptoms) start steroids without waiting for results — see PMR/GCA page.");
      if (c("inf")) R.push("<b>Dental or deep neck infection</b>: dental assessment, antibiotics, airway watch.");
      if (c("ex")) R.push("<b>Possible angina</b>: ECG and cardiac assessment.");
      if (c("neuro")) R.push("<b>Numbness, weakness or mass</b>: imaging and ENT/maxillofacial referral (tumour, parotid).");
      const L = [];
      L.push("Explain: common, not dangerous, usually improves (most within 6–12 months — Merck).");
      L.push("Jaw rest: soft diet, small bites, no gum, limit long doma chewing; 'lips together, teeth apart'; warm packs.");
      L.push("<b>Jaw stretching and posture exercises</b> (physiotherapist if available) — strongly recommended (BMJ).");
      L.push("Short-term ibuprofen and/or paracetamol; <b>no opioids</b> (Merck), never NSAID + opioid (BMJ strong).");
      if (c("lock")) L.push("Locked jaw: analgesia and gentle opening exercises; refer to oral/maxillofacial surgeon if not settling.");
      if (c("brux")) L.push("Bruxism: dentist-made oral appliance to protect teeth (not long-term boil-and-bite guards); no irreversible tooth grinding.");
      if (c("osa")) L.push("Possible sleep apnoea: avoid benzodiazepines and muscle relaxants; consider sleep study.");
      if (dur === "ch" || c("mood")) L.push("<b>Chronic or distressing pain</b>: CBT/relaxation, supervised jaw and postural exercise, manual therapy; low-dose amitriptyline at night may help; avoid splints as main treatment, injections, gabapentin and surgery (BMJ conditional/strong against).");
      out.innerHTML = `${R.length ? `<ul style="margin:0 0 6px;padding-left:18px">${R.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}${ul(L)}`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
