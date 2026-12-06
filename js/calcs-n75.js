/* New-disease batch N-75 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n75.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  narselect(el, U) {
    el.innerHTML = `<h4>Chronic rhinitis — type and treatment</h4><div class="row">${sel("main", "Main symptom", [["drip", "Watery runny nose / post-nasal drip"], ["block", "Blocked nose"], ["both", "Both"]])}<label>Duration (weeks)<input type="number" data-k="wk" min="0" max="520"></label></div><div class="checks">${chk("itch", "Itchy nose/eyes, sneezing bouts")}${chk("atopy", "Asthma/eczema or positive allergy test")}${chk("spray", "Decongestant spray > 3 days")}${chk("food", "Runs when eating (spicy) food")}${chk("preg", "Pregnant")}${chk("cold", "Triggered by cold air, smells, smoke")}${chk("crust", "Crusts, foul smell")}${chk("uni", "One side only, bleeding or blood-stained")}${chk("old", "Age ≥ 65")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const m = g("main").value, wk = parseFloat(g("wk").value);
      if (c("uni")) L.push("<b>Unilateral symptoms or bleeding: ENT nasal endoscopy ± biopsy to exclude tumour.</b>");
      if (c("itch") || c("atopy")) L.push("Allergic features: likely <b>allergic or mixed rhinitis</b> — antihistamine + nasal steroid; see Allergic rhinitis.");
      const t = [];
      if (c("spray")) t.push("<b>rhinitis medicamentosa</b> — stop the decongestant; nasal steroid while weaning");
      if (c("food")) t.push("<b>gustatory rhinitis</b> — ipratropium before meals");
      if (c("preg")) t.push("<b>rhinitis of pregnancy</b> — saline, nasal steroid; resolves after delivery");
      if (c("crust")) t.push("<b>atrophic rhinitis</b> — saline irrigation, mupirocin; ENT (exclude GPA, TB, leprosy)");
      if (c("old")) t.push("<b>senile rhinitis</b> — ipratropium; avoid sedating antihistamines");
      if (c("cold") || !t.length) t.push("<b>vasomotor (idiopathic) rhinitis</b> — avoid triggers, humidify");
      L.push("Likely type: " + t.join("; ") + ".");
      if (m === "drip") L.push("Rhinorrhoea-predominant: ipratropium nasal spray.");
      else if (m === "block") L.push("Congestion-predominant: nasal steroid (e.g., fluticasone) ± azelastine.");
      else L.push("Mixed: nasal steroid + azelastine combination; add ipratropium for drip.");
      L.push("Avoid montelukast; decongestant sprays ≤ 3 days only.");
      if (!isNaN(wk) && wk >= 12) L.push("Symptoms ≥ 12 weeks despite treatment: ENT review.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  nosescore(el, U) {
    const opts = [["0", "0 Not a problem"], ["1", "1 Very mild"], ["2", "2 Moderate"], ["3", "3 Fairly bad"], ["4", "4 Severe"]];
    el.innerHTML = `<h4>NOSE score (Nasal Obstruction Symptom Evaluation) — past month</h4><div class="row">${sel("q1", "Nasal congestion or stuffiness", opts)}${sel("q2", "Nasal blockage or obstruction", opts)}${sel("q3", "Trouble breathing through my nose", opts)}${sel("q4", "Trouble sleeping", opts)}${sel("q5", "Not enough air through nose on exercise/exertion", opts)}</div><div class="checks">${chk("dev", "Septal deviation seen on examination")}${chk("rhin", "Rhinitis features (drip, sneeze, bilateral, variable)")}${chk("perf", "Septal perforation seen")}${chk("spray", "Nasal steroid or decongestant spray use")}${chk("sys", "Systemic features (haematuria, haemoptysis, skin patches, numbness)")}${chk("coc", "Cocaine / toxic fumes exposure")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      let s = 0; for (let i = 1; i <= 5; i++) s += +g("q" + i).value;
      const tot = s * 5;
      L.push(`<b>NOSE score ${tot}/100</b> (raw ${s}/20 × 5). Septoplasty cohorts typically start around 73–75; ≤ 25 after surgery = very satisfied.`);
      if (c("dev") && tot >= 50 && !c("rhin")) L.push("Marked obstruction with deviation: refer for septoplasty assessment.");
      else if (c("dev") && c("rhin")) L.push("Deviation plus rhinitis: treat rhinitis first (nasal steroid 4–8 weeks), re-score, then consider septoplasty.");
      else if (!c("dev") && tot >= 50) L.push("Significant obstruction without obvious deviation: nasal endoscopy (polyps, turbinates, valve, tumour).");
      if (c("perf")) {
        L.push("Perforation: saline + mupirocin ointment for crusting; ENT for button or flap repair.");
        const cs = [];
        if (c("spray")) cs.push("nasal spray (stop decongestant; review steroid)");
        if (c("coc")) cs.push("cocaine/toxic exposure");
        if (c("sys")) cs.push("<b>systemic disease — ANCA (GPA), TB, syphilis serology, leprosy check; biopsy edge</b>");
        L.push("Look for cause: " + (cs.length ? cs.join("; ") : "prior surgery, trauma, picking, cautery; biopsy if unexplained") + ".");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  vfptriage(el, U) {
    el.innerHTML = `<h4>Vocal fold paralysis — triage and cause search</h4><div class="row">${sel("side", "Laryngoscopy finding", [["l", "Left fold immobile"], ["r", "Right fold immobile"], ["b", "Both folds immobile"]])}<label>Weeks since onset<input type="number" data-k="wk" min="0" max="520"></label></div><div class="checks">${chk("str", "Stridor or breathless at rest/mild exertion")}${chk("asp", "Coughing/choking on fluids")}${chk("surg", "Recent thyroid, neck, chest or spine surgery / intubation")}${chk("smk", "Smoker, weight loss, haemoptysis")}${chk("cn", "Other cranial nerve signs (IX–XII), dysphagia")}${chk("tb", "TB history or chest nodes")}${chk("vir", "Preceding viral illness, no other cause")}${chk("ra", "Rheumatoid arthritis / long intubation (fixation?)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const side = g("side").value, wk = parseFloat(g("wk").value);
      if (side === "b" || c("str")) L.push("<b>Airway risk: senior anaesthetist/ENT now — prepare for intubation or tracheostomy.</b>");
      if (c("asp")) L.push("Aspiration: thicken fluids, swallow assessment; early injection augmentation helps closure.");
      const w = [];
      if (c("cn")) w.push("MRI brain stem/skull base (high vagal or central lesion)");
      w.push("contrast CT from skull base to aortic arch" + (side === "l" ? " (left RLN loops the aortic arch — include mediastinum)" : ""));
      if (c("smk")) w.push("<b>bronchoscopy/oesophagoscopy — exclude lung, oesophageal cancer</b>");
      if (c("tb")) w.push("chest imaging for mediastinal TB nodes");
      if (c("surg")) w.push("likely iatrogenic RLN injury — document, check calcium if thyroid surgery");
      if (c("ra")) w.push("cricoarytenoid fixation — palpate mobility under GA");
      L.push("Work-up: " + w.join("; ") + ".");
      if (c("vir") && !c("smk")) L.push("If imaging normal: likely idiopathic neuronitis — many recover.");
      if (side !== "b") {
        if (!isNaN(wk) && wk < 26) L.push("Unilateral, < 6 months: voice therapy ± temporary injection; await recovery.");
        else if (!isNaN(wk)) L.push("Unilateral, ≥ 6 months: permanent medialisation or reinnervation.");
      } else L.push("Bilateral: if nerves intact 40–86% may recover — reversible laterofixation or tracheostomy first; later cordotomy/arytenoidectomy.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  myercotton(el, U) {
    el.innerHTML = `<h4>Subglottic stenosis — Myer–Cotton grade and plan</h4><div class="row"><label>Luminal obstruction (%)<input type="number" data-k="pct" min="0" max="100"></label><label>Length of stenosis (cm)<input type="number" data-k="len" min="0" max="10" step="0.1"></label>${sel("cause", "Cause", [["iat", "Intubation / tracheostomy"], ["idio", "Idiopathic (no cause)"], ["auto", "GPA / polychondritis"], ["trau", "External trauma"]])}</div><div class="checks">${chk("dist", "Distress: tracheal tug, recession, stridor at rest")}${chk("ref", "Reflux symptoms")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const p = parseFloat(g("pct").value), len = parseFloat(g("len").value), cause = g("cause").value;
      if (c("dist")) L.push("<b>Severe distress: emergency airway — ENT/anaesthesia; tracheostomy may be needed.</b>");
      if (isNaN(p)) { L.push("Enter % obstruction from endoscopy/CT."); out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`; return; }
      const gr = p >= 100 ? 4 : p > 70 ? 3 : p > 50 ? 2 : 1;
      L.push(`<b>Myer–Cotton grade ${["", "I (0–50%)", "II (51–70%)", "III (71–99%)", "IV (no lumen)"][gr]}</b>.`);
      const short = !isNaN(len) && len < 1.5;
      if (gr === 1 && (short || isNaN(len))) L.push("Grade I: endoscopic laser ± dilation, or monitor if mild symptoms.");
      else if ((gr === 2 || (gr === 3 && p <= 80)) && short) L.push("Low–moderate grade, short (< 1.5 cm): endoscopic treatment reasonable; open surgery if recurrent.");
      else L.push("Higher grade or ≥ 1.5 cm: consider open resection/reconstruction at an airway centre.");
      if (cause === "auto") L.push("Autoimmune: treat systemic disease (ANCA-guided immunosuppression) alongside airway care.");
      if (cause === "idio") L.push("Idiopathic: expect recurrence (endoscopic up to 80%, median ~8 months) — home PEF monitoring; serial office steroid injection may delay surgery.");
      if (cause === "iat") L.push("Iatrogenic: recurrence needing more surgery 25–47%; decannulation rate highest of the causes.");
      if (c("ref")) L.push("Add antireflux treatment.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  lmseverity(el, U) {
    el.innerHTML = `<h4>Laryngomalacia — severity (Landry &amp; Thompson 2012)</h4><div class="row"><label>Resting SpO2 (%)<input type="number" data-k="sat" min="50" max="100"></label><label>Age (months)<input type="number" data-k="age" min="0" max="36"></label></div><div class="checks">${chk("feedocc", "Occasional cough/choke/regurgitation with feeds")}${chk("feedfreq", "Frequent cough, choking or cyanosis with feeds; fussy, hard to feed")}${chk("cyan", "Recurrent cyanosis or apnoeic pauses")}${chk("ftt", "Faltering growth / weight loss")}${chk("asp", "Aspiration / recurrent chest infections")}${chk("retr", "Marked retractions / pectus")}${chk("cry", "Hoarse or weak cry, biphasic stridor")}${chk("comorb", "Neurological disease, CHD or syndrome")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const sat = parseFloat(g("sat").value), age = parseFloat(g("age").value);
      let sev = "mild";
      if (c("feedfreq") || (!isNaN(sat) && sat <= 96)) sev = "moderate";
      if (c("cyan") || c("ftt") || c("asp") || c("retr") || (!isNaN(sat) && sat <= 91)) sev = "severe";
      L.push(`<b>${sev[0].toUpperCase() + sev.slice(1)} laryngomalacia</b>${!isNaN(sat) ? " (resting SpO2 " + sat + "%)" : ""}.`);
      if (sev === "mild") L.push("Reassure; monitor weight and feeding; ~70% have an uneventful course. Review if feeding worsens or SpO2 ≤ 96%.");
      if (sev === "moderate") L.push("Paced, upright, thickened feeds + acid suppression (omeprazole); ENT follow-up. ~72% resolve by 12 months; up to 28% become severe.");
      if (sev === "severe") L.push("<b>Refer ENT urgently — supraglottoplasty (~94% success); admit if cyanosis/apnoea.</b> Check for pulmonary hypertension if chronic hypoxia.");
      if (c("cry")) L.push("Hoarse cry/biphasic stridor is not typical: laryngoscopy for vocal cord palsy or subglottic lesion.");
      if (c("comorb")) L.push("Comorbidity: higher risk of severe disease and revision/tracheotomy (19–45%); airway endoscopy for second lesions.");
      if (!isNaN(age) && age > 24) L.push("Persisting beyond 24 months is atypical — re-evaluate.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
