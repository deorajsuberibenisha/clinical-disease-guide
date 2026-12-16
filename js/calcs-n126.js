/* Calculators for batch N-126 (16 Dec 2026): bbccbtox, digtox, caustictri, aconitetox, madhoney.
   Sources as named on each page: Merck Symptoms and treatment of specific poisons table (beta-blockers — hypotension, bradycardia, seizures,
   hypoglycaemia; vasopressors, glucagon 3–5 mg IV then infusion, calcium, IV insulin and glucose, pacing, lipid emulsion. Calcium channel
   blockers — bradycardia, hypotension, collapse, hyperglycaemia; whole-bowel irrigation for sustained-release; glucagon 5–10 mg IV; calcium
   chloride 1 g (10 mL of 10%) or three times as much calcium gluconate; high-dose insulin 10–100 units + dextrose; lipid emulsion). Digoxin:
   Merck heart-failure drugs (narrow window; renal dysfunction; hypokalaemia/hypomagnesaemia increase toxicity) + Australian Prescriber 2016,
   LITFL, Delphi consensus, UK SmPC via search (Fab for VT/VF, asystole, symptomatic high-grade block, K > 5 (AP) or > 6.5 (SmPC); acute — GI
   2–4 h, hyperkalaemia; chronic — visual, often with illness; 40 mg per vial; calcium not contraindicated). Merck Caustic ingestion (Apr 2025 —
   no emesis, lavage, charcoal or neutralisation; dilution only if no nausea, drooling, stridor or perforation signs; endoscopy even without oral
   burns; CT if perforation; steroids and prophylactic antibiotics not recommended). Aconite: Merck Plant poisoning (aconitine — bradycardia,
   arrhythmias, paraesthesia, weakness; supportive, sodium bicarbonate) + Nepal/Tibet case reports via search (no antidote; atropine for
   bradycardia; VT refractory; lidocaine rarely effective; amiodarone/flecainide more associated with sinus rhythm). Mad honey: Clin Toxicol 2008
   review and case series via search (bradycardia, AV block, hypotension, altered mental status; saline and atropine almost always successful;
   discharge 18–48 h; no modern fatalities). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    bbccbtox(el, U) {
      el.innerHTML = `<h4>Beta-blocker / calcium-channel blocker overdose</h4>
<div class="row">${sel("d", "Drug", [["bb", "Beta-blocker (propranolol, atenolol, metoprolol)"], ["ccb", "Calcium-channel blocker (amlodipine, nifedipine, verapamil, diltiazem)"]])}${num("wt", "Weight (kg)", "e.g. 60")}${num("hr", "Heart rate", "e.g. 42")}${num("sbp", "Systolic BP", "e.g. 75")}${num("h", "Hours since ingestion", "e.g. 2")}</div>
<div class="checks">${chk("sr", "Sustained/modified-release tablets")}${chk("conf", "Drowsy / seizure")}${chk("gluc", "Glucose abnormal")}${chk("qrs", "Broad QRS (propranolol)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], d = U.$("[data-k=d]", el).value;
        const wt = v("wt"), hr = v("hr"), sbp = v("sbp"), h = v("h");
        if (!isNaN(wt) && !(wt >= 3 && wt <= 200)) { out.innerHTML = ul(["Check weight (3–200 kg)."]); return; }
        const shock = sbp < 90 || hr < 50 || g("conf");
        L.push(shock ? "<b>Toxic — resuscitation area</b>, ECG monitoring, airway attention (Merck)." : "Currently stable — monitor ECG/BP; observe ≥ 6 h (24 h if sustained-release) — toxicity can be delayed (expert).");
        if (!isNaN(h) && h <= 1) L.push("Within 1 h and airway safe: activated charcoal 50 g (expert).");
        if (g("sr")) L.push("Sustained-release: consider whole-bowel irrigation (Merck, CCB) and prolonged observation.");
        if (shock) {
          L.push("Atropine 0.6–1.2 mg IV for bradycardia (often ineffective) (expert); IV fluids.");
          L.push(`<b>Calcium</b>: calcium gluconate 10% 30 mL IV (≈ 3 × 10 mL calcium chloride) — repeat as needed (Merck)${isNaN(wt) ? "" : "; child 0.6 mL/kg of 10% gluconate (expert)"}.`);
          L.push(`<b>High-dose insulin</b>: insulin 1 unit/kg IV bolus${isNaN(wt) ? "" : ` (${Math.round(wt)} units)`} with dextrose 50% 50 mL, then infusion with dextrose and potassium checks (Merck: 10–100 units + dextrose; weight-based dose expert).`);
          L.push(`Glucagon ${d === "bb" ? "3–5 mg" : "5–10 mg"} IV then infusion (Merck) — vomiting common; vasopressors (adrenaline/noradrenaline), pacing, IV lipid emulsion if refractory (Merck).`);
        }
        if (g("qrs") && d === "bb") L.push("Broad QRS with propranolol: sodium bicarbonate 1–2 mmol/kg (expert).");
        if (g("conf") && d === "bb") L.push("Seizures (propranolol): benzodiazepines (expert).");
        L.push(d === "bb" ? "Glucose: beta-blockers may cause <b>hypoglycaemia</b> (Merck) — check often." : "CCB toxicity often causes <b>hyperglycaemia</b> (Merck) — a marker of severity; check often.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    digtox(el, U) {
      el.innerHTML = `<h4>Digoxin toxicity</h4>
<div class="row">${sel("t", "Type", [["chr", "Chronic (on digoxin, unwell)"], ["acu", "Acute overdose"]])}${num("wt", "Weight (kg)", "e.g. 60")}${num("lvl", "Digoxin level (nmol/L), ≥ 6 h after dose", "e.g. 3.5")}${num("mg", "Amount ingested (mg), if acute", "e.g. 10")}${num("k", "Potassium (mmol/L)", "e.g. 5.6")}</div>
<div class="checks">${chk("vt", "VT/VF or asystole")}${chk("avb", "High-grade AV block / HR < 40 with symptoms")}${chk("gi", "Nausea, vomiting, confusion, yellow vision")}${chk("aki", "Kidney function worse")}${chk("lowk", "Low K or Mg (diuretics)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], t = U.$("[data-k=t]", el).value;
        const wt = v("wt"), lvl = v("lvl"), mg = v("mg"), k = v("k");
        if (!isNaN(k) && !(k >= 1.5 && k <= 10)) { out.innerHTML = ul(["Check potassium (1.5–10)."]); return; }
        const fabInd = g("vt") || g("avb") || (t === "acu" && k > 5);
        L.push("Stop digoxin; ECG monitoring; check K, Mg, creatinine; level ≥ 6 h after last dose (expert).");
        if (fabInd) {
          L.push(`<b>Give digoxin-specific Fab</b> — ${g("vt") ? "life-threatening arrhythmia" : g("avb") ? "symptomatic high-grade block" : "potassium > 5 in acute overdose"} (Delphi consensus; Australian Prescriber; UK SmPC uses K > 6.5).`);
          let vials = null;
          if (t === "acu" && mg > 0) vials = Math.ceil(mg * 0.8 / 0.5);
          else if (lvl > 0 && wt > 0) vials = Math.ceil((lvl / 1.28) * wt / 100);
          L.push(vials ? `Estimated full neutralising dose ≈ <b>${vials} vials</b> (40 mg each) — many give 1–2 vials and repeat by response, as standard formulas overstate need (AP; formula expert).` : "Dose: 1–2 vials (40 mg each) and repeat by response; empirical 5–10 vials in acute life-threatening toxicity (Austin protocol / expert).");
          L.push("After Fab, digoxin levels are uninterpretable; watch for rebound in renal impairment and for low potassium (search summaries).");
        } else L.push("No Fab indication now — supportive care, correct electrolytes, observe; chronic toxicity often settles once digoxin stopped and illness treated (AP).");
        if (g("avb") && !fabInd) L.push("Bradycardia: atropine 0.5–1 mg IV while arranging Fab (expert).");
        if (k > 6) L.push("Hyperkalaemia: insulin–dextrose; calcium can be given if indicated — the 'stone heart' fear is not supported (LITFL).");
        if (g("lowk")) L.push("Correct hypokalaemia and hypomagnesaemia — they make toxicity worse at lower levels (Merck).");
        if (g("aki")) L.push("Renal impairment is the commonest trigger in chronic toxicity — fluids, review all drugs (Merck).");
        if (t === "acu" && !isNaN(mg)) L.push("Acute overdose: activated charcoal within 1–2 h (expert); GI symptoms at 2–4 h, arrhythmias at 8–12 h (LITFL).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    caustictri(el, U) {
      el.innerHTML = `<h4>Caustic (acid/alkali) ingestion</h4>
<div class="row">${sel("ag", "Agent", [["alk", "Alkali (caustic soda, drain cleaner, battery acid-free cleaner)"], ["acid", "Acid (toilet cleaner, battery acid, hydrochloric)"], ["bleach", "Household bleach (dilute hypochlorite)"], ["bat", "Button battery"]])}${num("h", "Hours since ingestion", "e.g. 2")}</div>
<div class="checks">${chk("drool", "Drooling / cannot swallow")}${chk("stridor", "Stridor / hoarse / breathless")}${chk("vom", "Vomiting / haematemesis")}${chk("pain", "Chest or abdominal pain, guarding")}${chk("oral", "Burns in mouth")}${chk("delib", "Deliberate (large volume)")}${chk("child", "Child")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], ag = v("ag");
        if (ag === "bat") { out.innerHTML = ul(["<b>Button battery</b> — X-ray now; battery in the oesophagus needs endoscopic removal within hours (severe burns within 2 h); honey/sucralfate en route in children > 1 year if < 12 h (expert; see ent-foreignbody)."]); return; }
        L.push("<b>Do NOT</b> induce vomiting, do gastric lavage, give charcoal, or try to neutralise acid/alkali (Merck).");
        if (g("stridor")) L.push("<b>Airway</b>: stridor/hoarseness = airway burn — senior airway help early (intubation may become impossible) (Merck: airway burns; urgency expert).");
        if (g("pain")) L.push("<b>Possible perforation</b> — nil by mouth, CT chest and abdomen (CXR insensitive), antibiotics and surgery (Merck).");
        L.push(g("drool") || g("vom") || g("stridor") || g("pain") ? "No dilution (Merck: avoid with nausea, drooling, stridor or perforation signs); nil by mouth; IV fluids, analgesia, PPI (PPI expert)." : "If no nausea, drooling, stridor or perforation signs: small amounts of water or milk may be given to dilute (Merck).");
        const sev = g("drool") || g("vom") || g("stridor") || g("pain") || g("delib");
        if (ag === "bleach" && !sev) L.push("Household bleach in small accidental amounts usually causes mild irritation only — observe, allow fluids when comfortable (expert).");
        else L.push(`<b>Endoscopy</b> to grade oesophageal and gastric burns — even without mouth burns (Merck); usually within 12–24 h (timing expert)${g("oral") ? "" : " — absence of oral burns does not exclude injury"}.`);
        L.push(ag === "alk" ? "Alkalis cause deep liquefaction necrosis — oesophagus mainly; high stricture risk (Merck)." : ag === "acid" ? "Acids cause coagulation necrosis — stomach often worst (expert)." : "Steroids and prophylactic antibiotics are not recommended (Merck).");
        if (g("delib")) L.push("Deliberate ingestion: psychiatric assessment once stable (expert).");
        if (g("child")) L.push("Child: check for neglect and safe storage; most accidental child ingestions are small (expert).");
        L.push("Follow-up: strictures develop over weeks — review for dysphagia (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    aconitetox(el, U) {
      el.innerHTML = `<h4>Aconite (bikh / monkshood) poisoning</h4>
<div class="row">${num("h", "Hours since ingestion", "e.g. 1")}${num("hr", "Heart rate", "e.g. 45")}${num("sbp", "Systolic BP", "e.g. 80")}</div>
<div class="checks">${chk("para", "Tingling/numbness of mouth, face, limbs")}${chk("vom", "Vomiting, abdominal pain")}${chk("vent", "Ventricular ectopics / VT / VF on monitor")}${chk("brady", "Bradycardia / heart block")}${chk("arrest", "Cardiac arrest")}${chk("trad", "Herbal/traditional remedy or wild root mistaken for medicinal plant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], h = v("h"), hr = v("hr"), sbp = v("sbp");
        if (!isNaN(hr) && !(hr >= 0 && hr <= 300)) { out.innerHTML = ul(["Check heart rate."]); return; }
        L.push("<b>No antidote</b> — continuous ECG monitoring in a resuscitation area for at least 24 h; potentially fatal arrhythmias (Merck; Nepal reports).");
        if (!isNaN(h) && h <= 1) L.push("Within 1 h: activated charcoal if airway safe (expert).");
        if (g("brady") || hr < 50) L.push("Bradycardia/block: <b>atropine</b> 0.6 mg IV, repeat (Nepal case report); pacing if refractory (expert).");
        if (g("vent")) L.push("Ventricular arrhythmias: often refractory; <b>amiodarone</b> (or flecainide where available) more often associated with sinus rhythm than lidocaine (review); correct K and Mg; sodium bicarbonate may help (Merck) (doses expert).");
        if (sbp < 90) L.push("Hypotension: fluids, vasopressors (expert).");
        if (g("arrest")) L.push("<b>Cardiac arrest</b>: prolonged CPR is justified — survivors after long resuscitation and ECMO are reported (expert).");
        if (g("trad")) L.push("Ask about the remedy or root — Himalayan Aconitum is used in Tibetan/Sowa Rigpa medicines and can be confused with other roots (Tibet/Nepal reports; local); inform the traditional medicine unit (local).");
        L.push("Symptoms start within minutes to 2 h; paraesthesia + GI symptoms + arrhythmia is the typical triad (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    madhoney(el, U) {
      el.innerHTML = `<h4>'Mad honey' (wild Himalayan honey) poisoning</h4>
<div class="row">${num("hr", "Heart rate", "e.g. 40")}${num("sbp", "Systolic BP", "e.g. 80")}${num("h", "Hours since eating honey", "e.g. 1")}</div>
<div class="checks">${chk("faint", "Dizziness / fainting / sweating")}${chk("conf", "Confusion / blurred vision")}${chk("block", "AV block / junctional rhythm on ECG")}${chk("cad", "Known heart disease / older age")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], hr = v("hr"), sbp = v("sbp");
        if (!isNaN(hr) && !(hr >= 10 && hr <= 250)) { out.innerHTML = ul(["Check heart rate."]); return; }
        const sev = hr < 50 || sbp < 90 || g("block") || g("conf");
        L.push(sev ? "<b>Grayanotoxin toxicity</b> — bradycardia/hypotension: ECG monitoring." : "Mild — observe with ECG monitoring; symptoms usually start within hours (review).");
        if (sev) L.push("<b>IV normal saline</b> (e.g. 100 mL/h or bolus if hypotensive) + <b>atropine 0.5 mg IV</b>, repeat up to 2 mg — 'almost always successful' (Clin Toxicol review; dosing via summary).");
        if (g("block") && hr < 40) L.push("Complete heart block not responding to atropine: temporary pacing (case series; expert).");
        if (g("cad")) L.push("Heart disease/older: lower threshold for admission — ischaemia reported (expert).");
        L.push("Most recover within 24 h; discharge 18–48 h after admission in one series; no modern deaths reported (reviews).");
        L.push("Ask about wild honey from cliff bees (rhododendron season); others who ate it may need checking (local/expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
