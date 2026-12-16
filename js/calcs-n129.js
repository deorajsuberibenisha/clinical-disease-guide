/* Calculators for batch N-129 (16 Dec 2026): mhcrisis, ponvrisk, postoppain, vipscore, cathcare.
   Sources as named on each page: Merck Malignant hyperthermia (May 2025 — succinylcholine + volatile agents; jaw rigidity first, tachycardia,
   tachypnoea, rising end-tidal CO2, acidosis, temperature often ≥ 40 °C, myoglobinuria; complications hyperkalaemia, acidosis, DIC (usual cause
   of death, > 41 °C), rhabdomyolysis/AKI; stop volatile agents; dantrolene 2.5 mg/kg IV every 5 min as needed, reconsider if 10 mg/kg without
   improvement; rapid cooling; amiodarone or short-acting beta-blockers for arrhythmia, avoid verapamil/diltiazem; benzodiazepines; susceptibility
   inherited, testing). PONV Fourth consensus guideline (Gan 2020) via search and Jin review (risk factors female, non-smoker, history of
   PONV/motion sickness, postoperative opioids — Apfel; volatile/nitrous, length of surgery; multimodal prophylaxis; rescue). NICE NG180 (2020)
   perioperative care — pain (multimodal; oral paracetamol before and after surgery; oral ibuprofen unless hip fracture; IV only if cannot take
   oral; oral immediate-release opioid only for moderate–severe pain, titrated to function; PCA or epidural if cannot take oral; ketamine 0.25–1
   mg/kg single dose; gabapentin evidence inconclusive) + clear fluids until 2 h before surgery. Merck Postoperative care (NSAIDs regular if no
   renal disease or GI bleed; constipation — stimulant laxatives if no GI surgery; urinary retention from anticholinergics/opioids; remove
   catheter ASAP; six Ws of fever). VIP score (Jackson 1998) via search (≥ 2 → remove cannula; 3–5 treat phlebitis); Cochrane 2010 (clinically
   indicated vs routine replacement — similar phlebitis). NICE CG139 (infection prevention — urinary catheters: consider alternatives,
   intermittent preferred, review need and remove ASAP, aseptic insertion, closed system, bag below bladder, meatal soap-and-water, no bladder
   washouts for prevention, change only when needed, no routine antibiotic prophylaxis at change; vascular devices — chlorhexidine 2% in 70%
   alcohol, transparent dressing). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    mhcrisis(el, U) {
      el.innerHTML = `<h4>Malignant hyperthermia crisis</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${num("t", "Temperature (°C)", "e.g. 39.5")}${num("etco2", "End-tidal CO₂ (mmHg)", "e.g. 70")}${num("k", "Potassium (mmol/L)", "e.g. 6.2")}${num("given", "Dantrolene given so far (mg/kg)", "e.g. 2.5")}</div>
<div class="checks">${chk("trig", "Volatile agent or suxamethonium given")}${chk("jaw", "Masseter/jaw rigidity or generalised rigidity")}${chk("tachy", "Unexplained tachycardia / arrhythmia")}${chk("urine", "Dark/cola urine")}${chk("bleed", "Oozing, bleeding")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wt = v("wt"), t = v("t"), et = v("etco2"), k = v("k"), given = v("given") || 0;
        if (!isNaN(wt) && !(wt >= 2 && wt <= 250)) { out.innerHTML = ul(["Check weight."]); return; }
        const sus = g("trig") && (g("jaw") || g("tachy") || et >= 55 || t >= 38.8);
        if (!sus) { out.innerHTML = ul(["Features not typical — malignant hyperthermia follows a triggering anaesthetic with rigidity, rising end-tidal CO₂, tachycardia and fever (Merck). Consider sepsis, thyroid storm, NMS, inadequate anaesthesia."]); return; }
        L.push("<b>Call for help; stop volatile agents and suxamethonium; hyperventilate with 100% oxygen at high flow</b>; switch to IV anaesthesia; finish surgery quickly (Merck: stop agents; ventilation details expert).");
        if (!isNaN(wt)) {
          const dose = Math.round(wt * 2.5);
          L.push(`<b>Dantrolene 2.5 mg/kg IV = ${dose} mg</b> (≈ ${Math.ceil(dose / 20)} × 20 mg vials), repeat every 5 min, titrated to heart rate and end-tidal CO₂ (Merck)${given >= 10 ? ". <b>≥ 10 mg/kg without improvement — reconsider the diagnosis</b> (Merck)" : ""}.`);
        } else L.push("Dantrolene 2.5 mg/kg IV every 5 min as needed (Merck) — enter weight for dose.");
        L.push("Rapid cooling (cold IV fluids, ice packs, surface cooling) — stop at ~38.5 °C (Merck: rapid cooling; target expert).");
        if (k >= 6) L.push("<b>Hyperkalaemia</b>: calcium, insulin–dextrose, bicarbonate (Merck complication; treatment expert).");
        if (g("tachy")) L.push("Arrhythmias: amiodarone or short-acting beta-blocker; <b>avoid verapamil/diltiazem</b> with dantrolene (Merck).");
        if (g("urine")) L.push("Myoglobinuria — fluids to urine output > 2 mL/kg/h, CK, creatinine (Merck: rhabdomyolysis; target expert).");
        if (g("bleed") || t > 41) L.push("<b>DIC risk</b> (usual cause of death, > 41 °C) — clotting screen, blood products (Merck).");
        L.push("Monitor in ICU ≥ 24 h (recrudescence); counsel patient and family — autosomal dominant; susceptibility testing; future trigger-free anaesthesia (Merck; ICU expert).");
        L.push("Bhutan: dantrolene stock is limited — know where it is kept (JDWNRH) before an emergency (local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ponvrisk(el, U) {
      el.innerHTML = `<h4>PONV risk (Apfel) and prophylaxis</h4>
<div class="checks">${chk("f", "Female")}${chk("ns", "Non-smoker")}${chk("hx", "History of PONV or motion sickness")}${chk("op", "Postoperative opioids expected")}${chk("ga", "General anaesthesia with volatile/nitrous (vs regional)")}${chk("child", "Child (age ≥ 3)")}${chk("qt", "Long QT / on QT drugs")}${chk("dm", "Diabetes (dexamethasone raises glucose)")}</div>
<div class="row">${sel("st", "Now", [["pro", "Planning prophylaxis"], ["res", "Vomiting after surgery (rescue)"]])}${sel("given", "Prophylaxis already given", [["none", "None"], ["ond", "Ondansetron"], ["dex", "Dexamethasone"], ["both", "Both"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const s = ["f", "ns", "hx", "op"].filter(g).length;
        const pct = [10, 20, 40, 60, 80][s];
        L.push(`Apfel score <b>${s}/4</b> → PONV risk ≈ ${pct}% (Apfel; percentages expert).`);
        if (v("st") === "pro") {
          L.push(s >= 3 ? "High risk: <b>2 or more agents</b> from different classes (e.g. dexamethasone 4–8 mg at induction + ondansetron 4 mg at end) and reduce baseline risk — regional anaesthesia, propofol TIVA, avoid nitrous, opioid-sparing (Fourth consensus via summary; doses expert)." : s >= 1 ? "Moderate risk: 1–2 agents (multimodal prophylaxis is now advised for most) (Fourth consensus via summary)." : "Low risk: consider single agent or none (expert).");
          L.push("Clear fluids until 2 hours before surgery reduce nausea and vomiting afterwards (NICE NG180).");
          if (g("qt")) L.push("Long QT: avoid ondansetron/droperidol excess — use dexamethasone, metoclopramide (expert).");
          if (g("dm")) L.push("Diabetes: dexamethasone raises glucose for 24 h — monitor (expert).");
        } else {
          const gv = v("given");
          L.push(`Rescue: use an antiemetic from a <b>different class</b> from prophylaxis (Fourth consensus via review)${gv === "ond" ? " — e.g. metoclopramide 10 mg IV or promethazine; dexamethasone works slowly" : gv === "dex" ? " — e.g. ondansetron 4 mg IV" : gv === "both" ? " — e.g. metoclopramide or promethazine" : " — ondansetron 4 mg IV first line"} (agents expert).`);
          L.push("Look for causes: pain, opioids, hypotension, hypoglycaemia, ileus, raised ICP (expert).");
        }
        if (g("child")) L.push("Children: ondansetron 0.1 mg/kg (max 4 mg) + dexamethasone 0.15 mg/kg (max 8 mg) for high risk such as tonsillectomy, strabismus surgery (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    postoppain(el, U) {
      el.innerHTML = `<h4>Postoperative pain plan (NICE NG180)</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${num("age", "Age", "e.g. 45")}${sel("sev", "Expected pain", [["mild", "Mild (minor surgery)"], ["mod", "Moderate"], ["sev", "Severe (open abdominal, thoracic, major ortho)"]])}</div>
<div class="checks">${chk("oral", "Cannot take oral medicine")}${chk("ckd", "Kidney disease / dehydrated")}${chk("gib", "Peptic ulcer / GI bleed")}${chk("hip", "Hip fracture surgery")}${chk("asth", "NSAID-sensitive asthma")}${chk("frail", "Frail / older / sleep apnoea")}${chk("opi", "On long-term opioids")}${chk("liver", "Liver disease")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], wt = v("wt"), sev = U.$("[data-k=sev]", el).value;
        if (!isNaN(wt) && !(wt >= 3 && wt <= 250)) { out.innerHTML = ul(["Check weight."]); return; }
        L.push("<b>Multimodal analgesia</b> — combine classes (NICE).");
        const pcm = g("liver") || (wt > 0 && wt < 50) ? (wt > 0 ? `${Math.round(Math.min(1000, wt * 15))} mg 6-hourly (max 3 g/day — weight < 50 kg or liver disease)` : "max 3 g/day") : "1 g 6-hourly";
        L.push(`Paracetamol <b>${g("oral") ? "IV" : "oral"}</b> ${pcm} before and after surgery (NICE: oral unless cannot take oral; reduced dose expert).`);
        const noNsaid = g("ckd") || g("gib") || g("hip") || g("asth");
        L.push(noNsaid ? `<b>Avoid NSAID</b> (${["ckd", "gib", "hip", "asth"].filter(g).map(k => ({ ckd: "kidney", gib: "GI bleed", hip: "hip fracture", asth: "asthma" }[k])).join(", ")}) (NICE; Merck).` : `Ibuprofen ${g("oral") ? "— IV NSAID only if cannot take oral (NICE); diclofenac IV/PR alternative" : "400 mg 8-hourly oral"} for immediate postoperative pain (NICE).`);
        if (sev !== "mild") {
          L.push(g("oral") ? "Cannot take oral: <b>PCA morphine or continuous epidural</b> (NICE)." : `Moderate–severe: oral immediate-release opioid as soon as eating/drinking, titrated to function (coughing, mobilising) — e.g. morphine 5–10 mg oral 4-hourly PRN or tramadol 50–100 mg (NICE; drugs expert)${g("frail") ? "; <b>frail/older/OSA: start low, monitor sedation and breathing</b>" : ""}.`);
          if (sev === "sev") L.push(`Consider single-dose IV ketamine 0.25–1 mg/kg${wt > 0 ? ` (${Math.round(wt * 0.25)}–${Math.round(wt)} mg)` : ""} if IV opioid alone inadequate (NICE); regional/epidural for open-torso surgery (NICE).`);
        }
        if (g("opi")) L.push("Long-term opioid users: continue baseline dose, add multimodal; acute pain service (expert).");
        L.push("With opioids: laxative (senna) unless GI surgery; naloxone available; avoid codeine in ultra-rapid metabolisers/children (Merck: stimulant laxatives; rest expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vipscore(el, U) {
      el.innerHTML = `<h4>IV cannula site: Visual Infusion Phlebitis (VIP) score</h4>
<div class="row">${sel("s", "Site appearance", [["0", "0 — healthy"], ["1", "1 — slight pain OR slight redness near site"], ["2", "2 — two of: pain, redness, swelling at site"], ["3", "3 — pain along cannula path, redness, induration"], ["4", "4 — pain along path, redness, induration, palpable venous cord"], ["5", "5 — all of 4 + pyrexia"]])}${num("days", "Days in place", "e.g. 3")}</div>
<div class="checks">${chk("pus", "Pus at site")}${chk("fever", "Fever / rigors without other source")}${chk("unused", "Not used in last 24 h")}${chk("vesic", "Vesicant infusion (e.g. potassium, calcium, vancomycin, chemo) / swelling")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], s = +v("s"), d = parseFloat(v("days"));
        if (v("days") !== "" && !(d >= 0 && d <= 60)) { out.innerHTML = ul(["Check days."]); return; }
        L.push(["No phlebitis — observe each shift (VIP).", "Possible early phlebitis — observe closely (VIP/Jackson).", "<b>Early phlebitis — remove and resite</b> (VIP ≥ 2).", "<b>Medium-stage phlebitis — remove, consider treatment</b> (VIP).", "<b>Advanced phlebitis / thrombophlebitis — remove, treat, escalate</b> (VIP).", "<b>Advanced thrombophlebitis with fever — remove, cultures, senior review</b> (VIP)."][s]);
        if (s >= 3) L.push("Warm compress, elevate, analgesia/NSAID; antibiotics only if infected (expert).");
        if (g("pus") || g("fever") || s === 5) L.push("<b>Suspected cannula infection</b> — remove, culture tip and site, blood cultures; cover Staph aureus (cloxacillin) (expert; see ssti-adult, sepsis-adult).");
        if (g("unused")) L.push("Cannula not needed — remove it (unused cannulas are an infection risk) (expert).");
        if (g("vesic")) L.push("Swelling with vesicant: stop infusion — extravasation; aspirate via cannula, elevate, specific antidotes per drug (expert).");
        if (d >= 3 && s < 2) L.push("Routine change every 72–96 h vs replace when clinically indicated: phlebitis rates similar (Cochrane) — follow local policy; inspect at least daily (VIP).");
        L.push("Insertion: chlorhexidine 2% in 70% alcohol, transparent dressing left for the life of the cannula if intact (NICE CG139).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cathcare(el, U) {
      el.innerHTML = `<h4>Urinary catheter: need, care and infection</h4>
<div class="row">${sel("t", "Catheter", [["ind", "Indwelling urethral"], ["sp", "Suprapubic"], ["ic", "Intermittent self-catheterisation"]])}${num("d", "Days in place", "e.g. 5")}</div>
<div class="checks">${chk("ret", "Retention / obstruction")}${chk("io", "Critically ill — hourly output needed")}${chk("wound", "Sacral/perineal wound in incontinent patient")}${chk("conv", "Convenience / incontinence only")}${chk("fever", "Fever, loin pain, rigors, confusion")}${chk("cloudy", "Cloudy/smelly urine only, no symptoms")}${chk("block", "Blocked / bypassing")}${chk("change", "Due for change, recurrent CAUTI")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], d = parseFloat(v("d")), t = v("t");
        if (v("d") !== "" && !(d >= 0 && d <= 3650)) { out.innerHTML = ul(["Check days."]); return; }
        const valid = g("ret") || g("io") || g("wound");
        if (g("conv") && !valid) L.push("<b>No valid indication — remove the catheter</b>; manage incontinence with pads, toileting, condom drainage (NICE: alternatives first; remove ASAP).");
        else if (t === "ind") L.push("Review the need daily and remove as soon as possible (NICE; Merck). Intermittent catheterisation is preferred where practical (NICE).");
        if (g("fever")) L.push("<b>Catheter-associated UTI</b>: change the catheter (if in > 7 days) then take urine from the new one, blood cultures, antibiotics per local guide (e.g. ceftriaxone if systemic) (expert; see uti-adult).");
        if (g("cloudy") && !g("fever")) L.push("<b>Asymptomatic bacteriuria</b> is universal with long-term catheters — do <b>not</b> send dipsticks/cultures or treat without symptoms (expert).");
        if (g("block")) L.push("Blocked/bypassing: check for kinks, constipation, encrustation — change catheter; bladder washouts are not for infection prevention (NICE).");
        if (g("change")) L.push("Long-term catheter change: no routine antibiotic prophylaxis; consider only with history of symptomatic UTI after changes or trauma at insertion (NICE).");
        L.push("Care: aseptic insertion; closed drainage system; bag below bladder, off the floor; hand hygiene and clean gloves; meatus washed daily with soap and water; sample from port aseptically; balloon 10 mL sterile water (adult) (NICE).");
        if (t === "ic") L.push("Self-catheterisation is a clean (not sterile) technique; single-use hydrophilic catheters (NICE).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
