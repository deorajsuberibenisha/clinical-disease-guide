/* Calculators for batch N-163 (22 Dec 2026): dsdcheck, bbcheck, globuscheck, achcheck, salcalc.
   Sources as named on each page: Endotext/RACGP/PES DSD first steps; CDC/MSD bed bugs; MSD/PMC globus red flags; EMCrit/Calgary
   physostigmine contraindications; urine alkalinisation position paper/RCH salicylate thresholds (toxic mg/kg bands recalled). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    dsdcheck(el, U) {
      el.innerHTML = `<h4>Atypical genitalia — first steps</h4>
<div class="row">${num("day", "Age (days)", "e.g. 2")}${num("na", "Sodium (mmol/L), optional", "e.g. 136")}${num("k", "Potassium (mmol/L), optional", "e.g. 5.2")}${num("glu", "Glucose (mmol/L), optional", "e.g. 3.8")}</div>
<div class="checks">${chk("imp", "Both gonads impalpable")}${chk("one", "One gonad palpable only")}${chk("hyp", "Perineal/scrotal hypospadias")}${chk("mic", "Micropenis / clitoromegaly")}${chk("fus", "Labial fusion / labioscrotal folds")}${chk("vom", "Vomiting / poor feeding / weight loss")}${chk("ut", "Uterus seen on ultrasound")}${chk("pig", "Hyperpigmented genital skin")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const day = v("day"), na = v("na"), k = v("k"), glu = v("glu"), L = [];
        if ((!isNaN(day) && (day < 0 || day > 365)) || (!isNaN(na) && (na < 100 || na > 180)) || (!isNaN(k) && (k < 1.5 || k > 10)) || (!isNaN(glu) && (glu < 0 || glu > 40))) { out.innerHTML = ul(["Check values."]); return; }
        const crisis = (!isNaN(na) && na < 130) || (!isNaN(k) && k > 6.5) || (!isNaN(glu) && glu < 2.6);
        if (crisis || (g("vom") && (g("imp") || g("ut") || g("pig")))) L.push("<b>Possible adrenal (salt-losing) crisis</b>: 0.9% saline 10–20 mL/kg, dextrose for hypoglycaemia, IV hydrocortisone now (after taking cortisol/17-OHP sample if possible); senior/paediatric endocrine advice.");
        const any = ["imp", "one", "hyp", "mic", "fus"].filter(g).length;
        if (any || g("ut")) {
          L.push("<b>Assess as possible DSD</b>: no sex assignment yet; calm, honest explanation to parents.");
          if (g("imp") || g("ut") || g("pig")) L.push("Bilateral impalpable gonads / uterus / pigmentation: <b>CAH (46,XX) most likely</b> — daily U&amp;E and weight for 2 weeks; 17-OHP from day 3.");
          else if (g("one")) L.push("One palpable gonad: think 45,X/46,XY mosaicism or ovotesticular DSD — karyotype.");
          else L.push("Palpable gonads with undervirilisation: 46,XY DSD likely — karyotype, testosterone/LH/FSH, AMH.");
          L.push("Day-1 tests: glucose, electrolytes, karyotype with rapid SRY/Y test, pelvic ultrasound." + (!isNaN(day) && day < 3 ? " 17-OHP from day 3 (birth surge)." : " 17-OHP, cortisol, renin, LH/FSH, testosterone."));
          L.push("Refer early to paediatric endocrine/DSD team.");
        } else if (!crisis) L.push("No atypical features ticked.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bbcheck(el, U) {
      el.innerHTML = `<h4>Itchy bites — bed bugs, scabies or fleas?</h4>
<div class="checks">${chk("line", "Bites in lines or clusters")}${chk("exp", "On exposed skin (face, neck, arms)")}${chk("morn", "Noticed on waking")}${chk("travel", "Recent hotel/hostel/bus travel")}${chk("seen", "Bugs, blood spots or dark specks on bedding")}${chk("web", "Burrows / web spaces, wrists, genitals")}${chk("fam", "Household members itchy at night")}${chk("ank", "Ankles/lower legs; pets at home")}${chk("pus", "Crusting / pus")}${chk("ana", "Facial swelling or breathing difficulty")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("ana")) L.push("<b>Allergic reaction / anaphylaxis</b>: IM adrenaline if airway or breathing affected — emergency.");
        const bb = ["line", "exp", "morn", "travel", "seen"].filter(g).length + (g("seen") ? 2 : 0), sc = ["web", "fam"].filter(g).length * 2, fl = g("ank") ? 2 : 0;
        const best = Math.max(bb, sc, fl);
        if (best === 0) L.push("Tick features to compare.");
        else if (sc === best && sc >= bb) L.push("<b>Scabies more likely</b>: look for burrows; permethrin for patient and all household contacts.");
        else if (fl === best && fl > bb) L.push("<b>Flea bites likely</b>: treat pets and home.");
        else L.push(`<b>Bed bugs likely</b>${g("seen") ? " (evidence found)" : " — inspect mattress seams and bed frame to confirm"}: antihistamine at night, mild topical steroid 5–7 days; professional pest control, hot wash ≥ 60 °C, encase mattress.`);
        if (g("pus")) L.push("Secondary infection: topical mupirocin for small areas; oral antibiotic if spreading.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    globuscheck(el, U) {
      el.innerHTML = `<h4>Lump in the throat — globus or not?</h4>
<div class="row">${num("age", "Age (years)", "e.g. 45")}${num("wk", "Duration (weeks)", "e.g. 8")}</div>
<div class="checks">${chk("stick", "Food sticks / true difficulty swallowing")}${chk("pain", "Pain in throat or on swallowing")}${chk("ear", "Pain radiating to the ear")}${chk("hoar", "Hoarseness &gt; 3 weeks")}${chk("wt", "Weight loss")}${chk("mass", "Neck lump")}${chk("unil", "One-sided symptoms")}${chk("haem", "Coughing/spitting blood")}${chk("regurg", "Regurgitation of undigested food")}${chk("smoke", "Smoker / heavy alcohol / doma")}${chk("reflux", "Heartburn / acid reflux")}${chk("anx", "Stress or anxiety")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const age = parseFloat(U.$("[data-k=age]", el).value), wk = parseFloat(U.$("[data-k=wk]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if ((!isNaN(age) && (age < 5 || age > 110)) || (!isNaN(wk) && (wk < 0 || wk > 1000))) { out.innerHTML = ul(["Check values."]); return; }
        const red = ["stick", "pain", "ear", "hoar", "wt", "mass", "unil", "haem", "regurg"].filter(g);
        if (red.length) {
          L.push(`<b>${red.length} red flag(s)</b>: not typical globus — <b>${["wt", "mass", "haem", "hoar", "ear"].some(g) ? "urgent" : "routine"} ENT referral</b> (nasendoscopy)${g("stick") || g("regurg") ? "; investigate dysphagia (endoscopy/barium for pouch or achalasia)" : ""}.`);
          if (g("smoke")) L.push("Smoking/alcohol/doma raise head and neck cancer risk.");
        } else {
          L.push("<b>Typical globus</b>: explain benign nature; no routine tests.");
          if (!isNaN(age) && age >= 50 && !isNaN(wk) && wk < 12) L.push("New onset over 50: examine neck and mouth carefully; low threshold for ENT.");
          if (g("smoke")) L.push("Smoker/drinker: refer if persistent or worsening.");
          if (g("reflux")) L.push("Reflux: lifestyle measures ± PPI trial 8 weeks.");
          if (g("anx")) L.push("Stress: address anxiety; speech therapy relaxation techniques.");
          L.push("Review in 6–8 weeks; refer if persists or red flags develop.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    achcheck(el, U) {
      el.innerHTML = `<h4>Anticholinergic toxidrome — score and physostigmine check</h4>
<div class="row">${num("hr", "Heart rate", "e.g. 128")}${num("sbp", "Systolic BP", "e.g. 120")}${num("qrs", "QRS (ms)", "e.g. 90")}${num("t", "Temperature (°C)", "e.g. 38.4")}</div>
<div class="checks">${chk("del", "Agitated delirium / hallucinations")}${chk("dry", "Dry skin and mouth")}${chk("flush", "Flushed")}${chk("pup", "Dilated pupils")}${chk("ret", "Urinary retention")}${chk("bs", "Absent bowel sounds")}${chk("sweat", "Sweating (argues against)")}${chk("clonus", "Clonus / hyperreflexia (think serotonin)")}${chk("tca", "TCA ingestion possible")}${chk("asth", "Asthma / bowel or bladder obstruction")}${chk("sz", "Seizure")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const hr = v("hr"), sbp = v("sbp"), q = v("qrs"), t = v("t"), L = [];
        if ((!isNaN(hr) && (hr < 20 || hr > 250)) || (!isNaN(sbp) && (sbp < 40 || sbp > 300)) || (!isNaN(q) && (q < 50 || q > 300)) || (!isNaN(t) && (t < 30 || t > 45))) { out.innerHTML = ul(["Check values."]); return; }
        let s = ["del", "dry", "flush", "pup", "ret", "bs"].filter(g).length + (!isNaN(hr) && hr > 100 ? 1 : 0);
        L.push(`Anticholinergic features: <b>${s}/7</b>${s >= 4 && !g("sweat") ? " — <b>toxidrome likely</b>" : g("sweat") ? " — sweating suggests sympathomimetic or serotonin toxicity" : ""}.`);
        if (g("clonus")) L.push("Clonus: consider serotonin syndrome.");
        L.push("Supportive care, cooling" + (!isNaN(t) && t >= 39 ? " (active cooling now)" : "") + ", catheter if retention; benzodiazepines for agitation; avoid haloperidol.");
        const absolute = (!isNaN(sbp) && sbp < 90) || (!isNaN(hr) && hr < 60) || (!isNaN(q) && q > 100) || g("tca");
        if (s >= 4 && g("del")) {
          if (absolute) L.push("<b>Physostigmine NOT advised</b> (hypotension, bradycardia, QRS &gt; 100 ms or TCA)." + (!isNaN(q) && q > 100 ? " Treat QRS widening with sodium bicarbonate." : ""));
          else if (g("asth") || g("sz")) L.push("Relative contraindication present: physostigmine only with toxicology advice.");
          else L.push("Physostigmine may be considered (expert advice): 0.5–1 mg slow IV over 5 min, repeat after 10–15 min to ~2 mg; ECG monitoring; atropine ready.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    salcalc(el, U) {
      el.innerHTML = `<h4>Salicylate poisoning — severity and plan</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${num("mg", "Aspirin ingested (mg)", "e.g. 15000")}${num("lvl", "Salicylate level (mmol/L)", "e.g. 4.8")}${num("ph", "Blood pH", "e.g. 7.38")}${num("upH", "Urine pH", "e.g. 6.5")}${num("k", "Potassium (mmol/L)", "e.g. 3.4")}</div>
<div class="checks">${chk("cns", "Confusion, agitation or seizures")}${chk("po", "Pulmonary oedema")}${chk("aki", "AKI / unable to tolerate fluids")}${chk("chr", "Chronic ingestion / elderly")}${chk("intub", "Intubation being considered")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const wt = v("wt"), mg = v("mg"), lv = v("lvl"), ph = v("ph"), up = v("upH"), k = v("k"), L = [];
        if ((!isNaN(wt) && (wt < 2 || wt > 250)) || (!isNaN(mg) && (mg < 0 || mg > 300000)) || (!isNaN(lv) && (lv < 0 || lv > 15)) || (!isNaN(ph) && (ph < 6.5 || ph > 7.8)) || (!isNaN(up) && (up < 4 || up > 9)) || (!isNaN(k) && (k < 1 || k > 9))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(wt) && !isNaN(mg)) { const d = mg / wt; L.push(`Dose ≈ <b>${Math.round(d)} mg/kg</b> — ${d > 500 ? "potentially fatal" : d > 300 ? "severe" : d > 150 ? "moderate" : "mild"} risk.`); }
        const thr = g("chr") || g("aki") ? 6.5 : 7.2;
        const dial = (!isNaN(lv) && lv > thr) || g("cns") || g("po") || g("aki") || (!isNaN(ph) && ph < 7.2);
        if (!isNaN(lv)) L.push(`Level ${lv} mmol/L (${Math.round(lv * 13.8)} mg/dL).`);
        if (dial) L.push(`<b>Haemodialysis indicated</b>${!isNaN(lv) && lv > thr ? ` (level &gt; ${thr})` : ""} — contact nephrology now; continue bicarbonate meanwhile.`);
        if ((!isNaN(lv) && lv >= 2.5) || dial || (!isNaN(mg) && !isNaN(wt) && mg / wt > 150)) {
          L.push(`<b>Urinary alkalinisation</b>: sodium bicarbonate${!isNaN(wt) ? ` ${Math.round(wt)}–${Math.round(wt * 2)} mmol bolus, then infusion up to ${Math.round(wt)} mmol/h` : " 1–2 mmol/kg bolus then infusion ≤ 1 mmol/kg/h"}; urine pH ≥ 7.5; blood pH ≤ 7.55.`);
          if (!isNaN(up) && up < 7.5) L.push(`Urine pH ${up}: increase bicarbonate${!isNaN(k) && k < 4 ? " — and correct potassium first (alkalinisation fails with low K)" : ""}.`);
        } else if (!isNaN(lv)) L.push("Low level: fluids, repeat level in 2–4 h (rising levels with enteric-coated tablets).");
        if (!isNaN(k) && k < 3.5) L.push(`Potassium ${k}: IV replacement to 4–4.5.`);
        if (g("cns")) L.push("Confusion: give IV glucose even if blood glucose normal (brain hypoglycaemia).");
        if (g("intub")) L.push("<b>Intubation danger</b>: senior help, bicarbonate preload, maintain hyperventilation (match pre-intubation PaCO₂).");
        if (!L.length) L.push("Enter details.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
