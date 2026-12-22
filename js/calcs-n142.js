/* Calculators for batch N-142 (22 Dec 2026): ptbleed, stomaout, trachem, ngcheck, postopfever.
   Sources as named on each page: RCEMLearning post-tonsillectomy bleed (TXA 15 mg/kg child, 1 g adult; nebulised TXA; herald bleeds admitted);
   NHS Scotland/BAPEN/UCSF high output stoma (&gt; 1.5 L/day; loperamide before meals; ORS; restrict hypotonic fluids); NTSP emergency algorithm;
   NPSA 2011/NICE NG tube placement (pH ≤ 5.5, X-ray otherwise; refeeding start ≤ 10 kcal/kg high risk — expert); StatPearls postoperative fever
   timing. Grading and volumes marked expert. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ptbleed(el, U) {
      el.innerHTML = `<h4>Post-tonsillectomy bleed</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 20")}${num("day", "Day after surgery", "e.g. 6")}</div>
<div class="checks">${chk("active", "Active bleeding now")}${chk("clot", "Clot in tonsil fossa")}${chk("tachy", "Tachycardia / pallor / dizziness")}${chk("hypo", "Hypotension / reduced consciousness")}${chk("dark", "Vomiting dark (swallowed) blood")}${chk("coag", "Known bleeding disorder / anticoagulant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, wt = n("wt"), day = n("day"), L = [];
        if ((!isNaN(wt) && (wt < 3 || wt > 250)) || (!isNaN(day) && (day < 0 || day > 30))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(day)) L.push(day < 1 ? "Primary haemorrhage (&lt; 24 h): usually surgical — ENT/theatre." : "Secondary haemorrhage (usually day 5–10): add IV antibiotics (expert).");
        const sev = g("hypo") ? 3 : (g("active") || g("tachy") || g("dark")) ? 2 : 1;
        L.push(["", "<b>Herald / minor bleed</b>: admit under ENT and observe (≥ 24 h).", "<b>Significant bleed</b>: sit up, suction, 2 IV lines, crossmatch, ENT + senior now.", "<b>Life-threatening</b>: resuscitate, blood, airway expert, emergency theatre."][sev]);
        const txa = isNaN(wt) ? "15 mg/kg (max 1 g)" : `${Math.min(Math.round(wt * 15), 1000)} mg`;
        L.push(`Tranexamic acid IV <b>${txa}</b>; nebulised TXA as temporising measure (RCEM).`);
        if (g("clot")) L.push("Clot in fossa: removal by experienced clinician/ENT under suction (can restart bleeding).");
        if (g("coag")) L.push("Bleeding disorder/anticoagulant: haematology; reverse anticoagulation.");
        L.push("Avoid ibuprofen while bleeding.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    stomaout(el, U) {
      el.innerHTML = `<h4>Stoma output assessment</h4>
<div class="row">${num("out", "Output (mL/24 h)", "e.g. 2000")}${num("days", "Days at this level", "e.g. 3")}${num("na", "Serum Na", "e.g. 132")}${num("mg", "Serum Mg (mmol/L)", "e.g. 0.6")}</div>
<div class="checks">${chk("ileo", "Ileostomy / jejunostomy (not colostomy)")}${chk("aki", "Creatinine rising / low urine output")}${chk("early", "Within 6 months of resection")}${chk("pain", "Abdominal pain, distension, vomiting")}${chk("abx", "Recent antibiotics")}${chk("sglt", "On SGLT2 inhibitor / diuretic")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, o = n("out"), dd = n("days"), na = n("na"), mg = n("mg"), L = [];
        if (isNaN(o)) { out.innerHTML = ul(["Enter output."]); return; }
        if (o < 0 || o > 15000 || (!isNaN(na) && (na < 100 || na > 180)) || (!isNaN(mg) && (mg < 0.1 || mg > 3))) { out.innerHTML = ul(["Check values."]); return; }
        const high = o > 1500 && (isNaN(dd) || dd >= 3);
        L.push(o > 1500 ? `<b>High output</b> (${o} mL/day${isNaN(dd) ? "" : ", " + dd + " days"}; &gt; 1.5 L/day &gt; 72 h = HOS).` : o > 1000 ? "Upper-normal/borderline output — monitor." : "Output not high.");
        if (g("pain")) L.push("Pain/distension: exclude obstruction before antidiarrhoeals.");
        if (g("abx")) L.push("Recent antibiotics: test for C. difficile.");
        if (high) { L.push("Restrict hypotonic fluids (~1 L/day); sip ORS ~1 L/day; loperamide 30–60 min before meals (start 2–4 mg QDS; ECG before higher doses)."); if (g("early") || o > 3000) L.push("Add PPI (early post-resection or &gt; 3 L/day) per protocol."); L.push("Dietitian; stop laxatives/prokinetics."); }
        if (g("aki")) L.push("<b>AKI</b>: IV fluids (0.9% saline) and admit.");
        if (!isNaN(na) && na < 135) L.push("Low sodium: sodium depletion — ORS/IV saline.");
        if (!isNaN(mg) && mg < 0.7) L.push("Low magnesium: replace (oral or IV if &lt; 0.4 or symptomatic).");
        if (g("sglt")) L.push("Hold SGLT2 inhibitor/diuretic while output high.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    trachem(el, U) {
      el.innerHTML = `<h4>Tracheostomy emergency — next step</h4>
<div class="row">${sel("air", "Airway type", [["trach", "Tracheostomy (upper airway patent)"], ["lary", "Laryngectomy (neck breather)"]])}</div>
<div class="checks">${chk("breath", "Patient breathing")}${chk("etco", "ETCO₂ trace present / normal")}${chk("inner", "Inner tube / HME / speaking valve removed")}${chk("pass", "Suction catheter passes easily")}${chk("better", "Patient improving")}${chk("cuff", "Cuff deflated")}${chk("removed", "Tube removed")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, lary = U.$("[data-k=air]", el).value === "lary", L = ["Call for airway help (anaesthesia/ENT). Bedside: spare tubes, suction, oxygen, bag."];
        if (!g("breath")) { L.push("<b>Not breathing</b>: start CPR; oxygenate via " + (lary ? "stoma" : "stoma or face (block stoma) — from above") + "."); out.innerHTML = ul(L); return; }
        L.push(lary ? "High-flow oxygen to <b>stoma</b> (laryngectomy — no route from mouth)." : "High-flow oxygen to <b>face AND tracheostomy</b>.");
        if (!g("inner")) { L.push("Next: remove speaking valve, HME and inner tube."); out.innerHTML = ul(L); return; }
        if (!g("pass")) { L.push(g("cuff") ? "Still blocked: <b>remove the tube</b> now." : "Catheter won't pass → assume blocked: <b>deflate cuff</b>, reassess."); }
        else if (!g("better")) L.push("Catheter passes but not improving: deflate cuff; consider displacement/partial obstruction (DOPE); ETCO₂.");
        else L.push("Improving with patent tube: continue assessment, humidify, suction; senior review.");
        if (g("removed")) L.push(lary ? "Oxygenate via stoma; re-insert tube/stoma device; intubate stoma if needed." : "Oxygenate from above (mask, airway) with stoma covered, or via stoma; reinsert new tube (one size smaller) or oral intubation.");
        if (!g("etco")) L.push("No ETCO₂ trace with tube in situ = displaced/blocked until proven otherwise.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ngcheck(el, U) {
      el.innerHTML = `<h4>NG tube check and feed start</h4>
<div class="row">${num("ph", "Aspirate pH (blank if none)", "e.g. 4")}${num("wt", "Weight (kg)", "e.g. 50")}${num("bmi", "BMI", "e.g. 17")}</div>
<div class="checks">${chk("xr", "X-ray confirmed tip in stomach (trained reader)")}${chk("ppi", "On PPI/H2 blocker/antacid")}${chk("event", "Vomiting, coughing, retching or tube moved since last check")}${chk("starve", "Little/no intake &gt; 5 days or weight loss &gt; 10–15%")}${chk("lowe", "Low K/PO₄/Mg before feeding")}${chk("alc", "Alcohol misuse / chemotherapy / diuretics / insulin")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, ph = n("ph"), wt = n("wt"), bmi = n("bmi"), L = [];
        if ((!isNaN(ph) && (ph < 0 || ph > 14)) || (!isNaN(wt) && (wt < 1 || wt > 250)) || (!isNaN(bmi) && (bmi < 8 || bmi > 70))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("xr")) L.push("X-ray confirmed: <b>safe to use</b> (recheck pH/length after events).");
        else if (isNaN(ph)) L.push("No aspirate: reposition patient/ advance or withdraw 10–20 cm, retry; if still none → <b>chest X-ray</b>. Do NOT feed.");
        else if (ph <= 5.5) L.push(`pH ${ph} ≤ 5.5: gastric placement — <b>safe to use</b>.`);
        else L.push(`pH ${ph} &gt; 5.5: <b>do not feed</b> — chest X-ray${g("ppi") ? " (acid suppression may raise pH)" : ""}.`);
        if (g("event")) L.push("After vomiting/coughing/displacement: recheck position before next use.");
        const high = (!isNaN(bmi) && bmi < 16) || (g("starve") && (g("lowe") || g("alc") || (!isNaN(bmi) && bmi < 18.5))) || g("lowe");
        const some = g("starve") || g("alc") || (!isNaN(bmi) && bmi < 18.5);
        if (high) L.push(`<b>High refeeding risk</b>: thiamine first; start ≤ 10 kcal/kg/day${isNaN(wt) ? "" : " (≈ " + Math.round(wt * 10) + " kcal/day)"}, increase over 4–7 days; daily K, PO₄, Mg (expert).`);
        else if (some) L.push(`Refeeding risk: start ~50% of target${isNaN(wt) ? "" : " (≈ " + Math.round(wt * 12.5) + " kcal/day of 25 kcal/kg)"}; monitor electrolytes (expert).`);
        else L.push("No refeeding risk entered: build to target (~25–30 kcal/kg/day) over 24–48 h (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    postopfever(el, U) {
      el.innerHTML = `<h4>Postoperative fever</h4>
<div class="row">${num("day", "Post-operative day", "e.g. 4")}${num("t", "Temperature (°C)", "e.g. 38.4")}</div>
<div class="checks">${chk("sep", "Hypotension, tachycardia &gt; 120, confusion")}${chk("wound", "Wound red/tender/discharge")}${chk("chest", "Cough, crackles, hypoxia")}${chk("cath", "Urinary catheter / urinary symptoms")}${chk("line", "Central line or red cannula site")}${chk("calf", "Calf swelling, pleuritic pain, hypoxia")}${chk("abd", "Bowel surgery with abdominal pain/ileus")}${chk("diar", "Diarrhoea after antibiotics")}${chk("tx", "Blood transfusion in last 24 h")}${chk("exam", "Full examination normal")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, d = n("day"), t = n("t"), L = [];
        if ((!isNaN(d) && (d < 0 || d > 60)) || (!isNaN(t) && (t < 34 || t > 43))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(t) && t >= 41) L.push("<b>Temperature ≥ 41 °C</b>: consider malignant hyperthermia (if peri-anaesthetic), thyroid storm, NMS — urgent.");
        if (g("sep")) L.push("<b>Sepsis features</b>: cultures and antibiotics within 1 hour; find source.");
        if (g("abd")) L.push("Abdominal signs after bowel surgery: <b>anastomotic leak/abscess</b> — urgent CT and surgical review.");
        if (g("wound")) L.push("Wound: surgical site infection — swab, open/drain, antibiotics if cellulitis.");
        if (g("chest")) L.push("Chest: pneumonia/aspiration — CXR, sputum (see hospital-acquired-pneumonia).");
        if (g("cath")) L.push("Catheter: urine culture; remove/replace catheter.");
        if (g("line")) L.push("Line: blood cultures (line + peripheral); remove line if possible.");
        if (g("calf")) L.push("VTE: Doppler/CTPA; anticoagulate if confirmed.");
        if (g("diar")) L.push("C. difficile testing.");
        if (g("tx")) L.push("Transfusion reaction possible: stop any running unit; check for haemolysis.");
        if (!isNaN(d) && d <= 2 && g("exam") && !g("sep")) L.push("Day 0–2, well, normal examination: inflammatory response — <b>observe, no routine tests/antibiotics</b>.");
        else if (!isNaN(d) && L.length === 0) L.push(d <= 2 ? "Day 0–2: examine fully; inflammation most likely." : d <= 5 ? "Day 3–5: UTI, pneumonia, line — FBC, CRP, urine, CXR, cultures." : "Day ≥ 5: SSI, abscess, leak — examine wound, consider imaging.");
        L.push("Drug fever and VTE can occur at any time; atelectasis is not a proven cause.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
