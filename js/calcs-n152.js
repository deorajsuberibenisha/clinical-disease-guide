/* Calculators for batch N-152 (22 Dec 2026, session fac334e4): padua, leakcheck, airwayplan, pvtplan, cied.
   Sources as named on each page: Padua Prediction Score (Barbar 2010 weights as reproduced by MDCalc/UW Health; ≥ 4 high risk) and AHRQ
   order sets (enoxaparin 40 mg daily; 30 mg if CrCl < 30; UFH 5000 units 8–12-hourly; mechanical if anticoagulant contraindicated);
   anastomotic-leak reviews (day 5–7; CT; worsening patient needs re-look despite negative CT); DAS 2015 (Plans A–D, 3 + 1 attempts, CICO →
   FONA); ACG 2020 / AGA 2025 PVT (non-cirrhotic: anticoagulate ≥ 6 months; cirrhosis: recent > 50% or main PV/mesenteric → consider
   anticoagulation, small intrahepatic → observe 3-monthly, chronic complete with collaterals → no); HRS/ASA 2011, LITFL, Özkartal 2022 CIED. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    padua(el, U) {
      const items = [["ca", "Active cancer", 3], ["vte", "Previous VTE (not superficial)", 3], ["mob", "Reduced mobility (bed rest ≥ 3 days)", 3], ["thr", "Known thrombophilia", 3], ["sx", "Trauma or surgery in last month", 2], ["age", "Age ≥ 70", 1], ["hf", "Heart or respiratory failure", 1], ["mi", "Acute MI or ischaemic stroke", 1], ["inf", "Acute infection or rheumatological disorder", 1], ["bmi", "BMI ≥ 30", 1], ["horm", "Ongoing hormonal treatment", 1]];
      el.innerHTML = `<h4>Padua score — VTE prophylaxis</h4>
<div class="checks">${items.map(([k, t, p]) => chk(k, `${t} (${p})`)).join("")}</div>
<div class="grid">${num("crcl", "Creatinine clearance (mL/min)", "e.g. 60")}</div>
<div class="checks">${chk("bleed", "Active bleeding or high bleeding risk")}${chk("plt", "Platelets < 50 ×10⁹/L")}${chk("anticoag", "Already on therapeutic anticoagulation")}${chk("epi", "Spinal/epidural planned or catheter in place")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, c = U.$("[data-k=crcl]", el).value, L = [];
        const s = items.reduce((a, [k, , p]) => a + (g(k) ? p : 0), 0), cr = c === "" ? null : +c;
        L.push(`Padua score <b>${s}</b> — ${s >= 4 ? "<b>high VTE risk</b>" : "low VTE risk"}.`);
        if (g("anticoag")) L.push("Already anticoagulated — no extra prophylaxis.");
        else if (s < 4) L.push("No drug prophylaxis; encourage walking; re-assess if condition changes.");
        else if (g("bleed") || g("plt")) L.push("Anticoagulant contraindicated now — <b>mechanical prophylaxis</b> (compression devices/stockings if suitable); start drug when bleeding risk settles.");
        else {
          if (cr !== null && cr < 30) L.push("CrCl &lt; 30: <b>enoxaparin 30 mg SC daily</b> or <b>heparin 5000 units SC 8–12-hourly</b>.");
          else L.push("<b>Enoxaparin 40 mg SC once daily</b> (alternative: heparin 5000 units SC 8–12-hourly).");
          if (cr === null) L.push("Enter CrCl to check the dose.");
          if (g("epi")) L.push("Neuraxial procedure: time doses around needle/catheter per anaesthesia protocol.");
          L.push("Check platelets (heparin-induced thrombocytopenia).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    leakcheck(el, U) {
      el.innerHTML = `<h4>Anastomotic leak — how worried?</h4>
<div class="grid">${num("day", "Post-operative day", "e.g. 6")}</div>
<div class="checks">${chk("fever", "Fever > 38 °C")}${chk("hr", "Heart rate > 100 or new AF")}${chk("pain", "Increasing abdominal pain")}${chk("ileus", "Prolonged ileus/vomiting")}${chk("crp", "CRP rising or > 150 mg/L")}${chk("oliguria", "Low urine output or confusion")}${chk("perit", "Peritonitis (guarding, rigidity)")}${chk("shock", "Hypotension/shock")}${chk("drain", "Faecal or purulent drain/wound output")}${chk("ctneg", "CT done and negative")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, d = U.$("[data-k=day]", el).value, L = [];
        const soft = ["fever", "hr", "pain", "ileus", "crp", "oliguria"].filter(g).length, hard = g("perit") || g("shock") || g("drain");
        if (hard) { L.push("<b>Leak very likely / septic</b> — resuscitate, blood cultures, broad antibiotics, senior surgeon now; theatre if peritonitis or shock."); }
        else if (soft >= 2) { L.push(`<b>Leak possible</b> (${soft} warning features) — contrast CT abdomen/pelvis today, cultures, antibiotics, surgical review.`); }
        else if (soft === 1) { L.push("One warning feature — look for other causes, repeat CRP and examination within 12–24 h; low threshold for CT."); }
        else L.push("No warning features ticked.");
        if (d !== "" && +d >= 3 && +d <= 10 && soft) L.push(`Day ${d} is within the usual window for leaks (day 5–7, but can be later).`);
        if (g("ctneg") && (hard || soft >= 2)) L.push("<b>Negative CT does not exclude a leak</b> when the patient is worsening — surgical re-look must be considered.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    airwayplan(el, U) {
      el.innerHTML = `<h4>Airway plan (DAS 2015)</h4>
<div class="checks">${chk("look", "Facial trauma, beard, obesity, large tongue")}${chk("mouth", "Mouth opening < 3 fingers or small jaw")}${chk("mall", "Mallampati 3–4")}${chk("obst", "Stridor, swelling, burns or tumour")}${chk("neck", "Limited neck movement (collar)")}${chk("preg", "Late pregnancy")}</div>
<div class="grid">${sel("step", "Where are you now?", [["pre", "Before induction"], ["a", "Laryngoscopy failing"], ["b", "SAD placed"], ["c", "SAD failed"], ["cico", "Cannot oxygenate by any means"]])}${num("att", "Laryngoscopy attempts so far", "0–4")}${num("spo2", "SpO₂ (%)", "e.g. 92")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, st = U.$("[data-k=step]", el).value, a = U.$("[data-k=att]", el).value, sp = U.$("[data-k=spo2]", el).value, L = [];
        const n = ["look", "mouth", "mall", "obst", "neck", "preg"].filter(g).length;
        L.push(`Predictors: <b>${n}</b> — ${n >= 2 || g("obst") ? "<b>anticipated difficult airway</b>: most experienced operator, awake/fibre-optic option, difficult airway trolley open" : n ? "some risk — prepare plan B–D" : "no predictors ticked (unexpected difficulty still happens)"}.`);
        const att = a === "" ? 0 : +a, s = sp === "" ? null : +sp;
        if (st === "pre") L.push("Preoxygenate, position (ramp if obese), check suction, bougie, SAD, scalpel and size 6.0 tube; brief the team on Plans A–D.");
        if (st === "a") L.push(att >= 4 ? "<b>Declare failed intubation</b> — go to Plan B: second-generation supraglottic airway." : att === 3 ? "Three attempts done: one final attempt only by a more experienced operator; otherwise <b>declare failed intubation</b> and go to Plan B (SAD)." : `Attempt ${att + 1}: optimise — position, external laryngeal manipulation, bougie, remove cricoid pressure, video laryngoscope. Maximum 3 (+1 by a more experienced operator).`);
        if (st === "b") L.push("SAD oxygenating: <b>stop and think</b> — wake the patient, intubate through SAD with fibre-optic guidance, or proceed with surgery on SAD if safe.");
        if (st === "c") L.push("Plan C: final facemask attempt with full neuromuscular block; if oxygenation works, <b>wake the patient</b>. If not → declare CICO.");
        if (st === "cico") L.push("<b>Declare CICO — Plan D now</b>: scalpel cricothyroidotomy (extend neck, identify cricothyroid membrane, stab, twist, bougie, 6.0 cuffed tube); confirm with capnography.");
        if (s !== null && s < 80 && st !== "cico" && st !== "pre") L.push("<b>SpO₂ below 80%</b> — do not keep trying the same technique; move to the next plan.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pvtplan(el, U) {
      el.innerHTML = `<h4>Portal vein thrombosis — anticoagulate?</h4>
<div class="grid">${sel("cir", "Cirrhosis?", [["no", "No"], ["yes", "Yes"]])}${sel("age", "Clot age", [["recent", "Recent (< 6 months)"], ["chronic", "Chronic (> 6 months)"]])}${sel("ext", "Extent", [["intra", "Intrahepatic branches / < 50%"], ["main", "> 50% or main portal vein"], ["mes", "Extends into mesenteric veins"], ["comp", "Complete occlusion with collaterals (cavernoma)"]])}</div>
<div class="checks">${chk("isch", "Bowel ischaemia signs (peritonitis, bloody stool, lactate high)")}${chk("thrombo", "Permanent thrombophilia/myeloproliferative disease")}${chk("var", "Large varices not yet treated")}${chk("bleed", "Active bleeding")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, v = k => U.$(`[data-k=${k}]`, el).value, L = [];
        const cir = v("cir"), age = v("age"), ext = v("ext");
        if (g("isch")) L.push("<b>Bowel ischaemia — emergency surgery</b> plus heparin.");
        if (g("bleed")) L.push("Active bleeding: control first (endoscopy); anticoagulation decision with specialist.");
        if (cir === "no") {
          if (age === "recent") L.push(`<b>Anticoagulate now</b>: LMWH then warfarin (INR 2–3) or specialist-chosen agent for <b>at least 6 months</b>${g("thrombo") ? "; <b>indefinite</b> because of permanent thrombophilia" : ""}.`);
          else L.push(`Chronic non-cirrhotic PVT: ${g("thrombo") ? "indefinite anticoagulation generally advised" : "individualised — specialist decision"}; manage portal hypertension.`);
        } else {
          if (age === "chronic" && ext === "comp") L.push("Cirrhosis with chronic complete occlusion and collaterals: <b>anticoagulation not advised</b>; manage portal hypertension.");
          else if (age === "recent" && ext === "intra") L.push("Cirrhosis, recent small/intrahepatic clot: <b>observe</b> with imaging every 3 months.");
          else if (age === "recent") L.push("Cirrhosis, recent clot > 50%, main PV or mesenteric: <b>consider anticoagulation</b> (hepatology).");
          else L.push("Cirrhosis, chronic partial clot: individualised — hepatology.");
        }
        if (g("var")) L.push("Treat varices (banding or non-selective beta-blocker) before/alongside anticoagulation.");
        L.push("Look for the cause: infection, pancreatitis, cancer, thrombophilia.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cied(el, U) {
      el.innerHTML = `<h4>Pacemaker / ICD — what to do?</h4>
<div class="grid">${sel("dev", "Device", [["ppm", "Pacemaker"], ["icd", "ICD (± pacing)"], ["crt", "CRT"]])}${sel("sit", "Situation", [["surg", "Surgery with diathermy"], ["slow", "Slow pulse / dizziness"], ["shock", "ICD shock(s)"], ["mri", "MRI requested"], ["eol", "End of life"]])}</div>
<div class="checks">${chk("dep", "Pacing-dependent (no own rhythm)")}${chk("near", "Surgery near the device (chest, upper limb, upper abdomen)")}${chk("multi", "Two or more shocks in 24 h")}${chk("unwell", "Chest pain, syncope or ongoing arrhythmia")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, v = k => U.$(`[data-k=${k}]`, el).value, L = [];
        const dev = v("dev"), sit = v("sit");
        if (sit === "surg") {
          if (g("dep") || g("near") || dev !== "ppm") L.push("<b>Contact the device team</b> before surgery: pacing-dependent → reprogram asynchronous; ICD → suspend shocks (reprogram or magnet per device) with external defibrillator pads on.");
          else L.push("Low risk: proceed with monitoring.");
          L.push("Bipolar diathermy preferred; return pad positioned so current avoids the device; short bursts; monitor pulse by oximetry.");
          L.push("Device check after surgery if programming changed or heavy diathermy used.");
        }
        if (sit === "slow") L.push("12-lead ECG (spikes without capture? pauses?), chest X-ray for lead problems, potassium; atropine or transcutaneous pacing as bridge; urgent cardiology.");
        if (sit === "shock") L.push(g("multi") || g("unwell") ? "<b>Emergency</b>: cardiac monitor, defibrillator ready, ECG, electrolytes; electrical storm or inappropriate shocks — urgent cardiology; magnet can suspend inappropriate shocks." : "Single shock and well: ECG, electrolytes, device check soon.");
        if (sit === "mri") L.push("Only if device and leads are MR-conditional and the device team prepares it (programming before and after).");
        if (sit === "eol") L.push(dev === "icd" ? "Discuss deactivating shocks with patient/family; pacing usually left on." : "Pacing is not usually switched off; discuss goals of care.");
        if (g("dep") && sit !== "surg") L.push("Pacing-dependent: any malfunction is an emergency.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
