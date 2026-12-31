/* N-376 calculators: tthcalc, dipcalc, menincalc, pcscalc, myoccalc. Sources on each page (NICE CG150, DIP reviews, EANO 2021, concussion guidelines, MSD myoclonus). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    tthcalc(el, U) {
      build(el, U, "Tension-type headache check", [["hdays", "Headache days per month", "e.g. 10"], ["adays", "Days per month taking painkillers", "e.g. 8"], ["age", "Age (years)", "e.g. 35"]], [["nausea", "Nausea/vomiting with headache"], ["unil", "One-sided, throbbing, worse with activity"], ["red", "Red flag (new after 50, thunderclap, fever, focal signs, worse lying/coughing, papilloedema)"], ["opioid", "Uses codeine/tramadol or combination painkillers"]], (v, g) => {
        const h = v("hdays"), a = v("adays"), y = v("age"), L = [];
        if (!n(h) || h < 0 || h > 31 || !n(a) || a < 0 || a > 31 || !n(y) || y < 5 || y > 110) return null;
        if (g("red")) L.push("Red flag present: not a simple primary headache — urgent assessment/imaging.");
        if (g("nausea") || g("unil")) L.push("Migraine features: treat as migraine (if chronic, diagnose chronic migraine).");
        else L.push(h >= 15 ? "Chronic tension-type headache (" + h + " days/month)." : "Episodic tension-type headache (" + h + " days/month).");
        const lim = g("opioid") ? 10 : 15;
        if (a >= lim) L.push("Painkillers on " + a + " days/month (limit " + lim + "): medication-overuse headache likely — withdraw" + (g("opioid") ? " (taper opioids)." : " abruptly; explain headache may worsen for 1–2 weeks."));
        L.push("Acute: paracetamol, ibuprofen" + (y >= 16 ? " or aspirin" : " (no aspirin under 16)") + "; no opioids.");
        if (h >= 15 && !g("nausea") && !g("unil")) L.push("Prevention: up to 10 acupuncture sessions over 5–8 weeks; amitriptyline 10–25 mg at night (off-label); exercise, sleep, CBT.");
        L.push("Keep a headache diary; review in 6–8 weeks.");
        return L;
      });
    },
    dipcalc(el, U) {
      build(el, U, "Drug-induced parkinsonism likelihood", [["wks", "Weeks between starting drug and symptoms", "e.g. 8"], ["mo", "Months since drug stopped (0 if still taking)", "e.g. 0"]], [["anti", "Antipsychotic (typical or risperidone)"], ["meto", "Metoclopramide or prochlorperazine"], ["flun", "Flunarizine or cinnarizine"], ["other", "Valproate, lithium or amiodarone"], ["sym", "Symmetric signs"], ["rest", "Asymmetric rest tremor"], ["smell", "Loss of smell, REM sleep behaviour or constipation for years"], ["psych", "Drug needed for psychosis"]], (v, g) => {
        const w = v("wks"), m = v("mo"), L = [];
        if (!n(w) || w < 0 || w > 2600 || !n(m) || m < 0 || m > 240) return null;
        const drug = g("anti") || g("meto") || g("flun") || g("other");
        if (!drug) { L.push("No dopamine-blocking drug identified: assess for Parkinson disease and mimics."); return L; }
        let s = 0; if (g("sym")) s++; if (w <= 26) s++; if (!g("rest")) s++; if (!g("smell")) s++;
        L.push("Drug-induced parkinsonism " + (s >= 3 ? "likely" : s === 2 ? "possible" : "less likely — consider underlying PD") + ".");
        if (m === 0) {
          if (g("meto")) L.push("Stop metoclopramide/prochlorperazine; use domperidone or ondansetron.");
          if (g("flun")) L.push("Stop flunarizine/cinnarizine.");
          if (g("other")) L.push("Review valproate/lithium/amiodarone dose or alternative with prescriber.");
          if (g("anti")) L.push(g("psych") ? "Psychosis: switch (with psychiatry) to quetiapine or clozapine; do not stop abruptly." : "Stop or reduce antipsychotic if no longer needed.");
        } else if (m >= 12) L.push("Not recovered " + m + " months after stopping: underlying Parkinson disease likely unmasked — DaT scan if available, trial levodopa.");
        else L.push(m + " months off drug: recovery may take up to 6–12 months; review again.");
        if (g("smell")) L.push("Prodromal PD features: higher chance of persistent parkinsonism.");
        return L;
      });
    },
    menincalc(el, U) {
      build(el, U, "Meningioma approach", [["size", "Largest diameter (mm)", "e.g. 18"], ["grow", "Growth since last scan (mm/year; 0 if first scan)", "e.g. 0"], ["age", "Age (years)", "e.g. 68"]], [["symp", "Symptoms (seizure, deficit, visual loss)"], ["oed", "Brain oedema on MRI"], ["deep", "Skull base/deep location (surgery risky)"], ["grade", "Histology WHO grade 2 or 3"], ["sub", "Subtotal resection"], ["prog", "Taking progestogen/cyproterone"]], (v, g) => {
        const s = v("size"), gr = v("grow"), a = v("age"), L = [];
        if (!n(s) || s < 1 || s > 120 || !n(gr) || gr < 0 || gr > 50 || !n(a) || a < 1 || a > 110) return null;
        if (g("grade")) L.push("WHO grade 2–3: fractionated radiotherapy " + (g("sub") ? "after subtotal resection (recommended)." : "— discuss after resection (grade 3: adjuvant RT)."));
        else if (g("symp") || g("oed") || gr >= 3 || s >= 30) {
          L.push("Treatment indicated (" + [g("symp") ? "symptoms" : "", g("oed") ? "oedema" : "", gr >= 3 ? "growth " + gr + " mm/yr" : "", s >= 30 ? "size " + s + " mm" : ""].filter(Boolean).join(", ") + ").");
          L.push(g("deep") && s < 30 ? "Small deep tumour: radiosurgery is an alternative to surgery." : "Surgery — aim for safe gross total resection.");
          if (g("oed")) L.push("Dexamethasone for symptomatic oedema; antiseizure drug if seizures.");
        } else L.push("Incidental asymptomatic " + s + " mm: observe — MRI at 6 months, then yearly" + (a > 75 ? " (older age: less frequent scans reasonable)." : "."));
        if (g("prog")) L.push("Stop progestogen/cyproterone where possible (can drive growth).");
        return L;
      });
    },
    pcscalc(el, U) {
      build(el, U, "Concussion: persisting symptoms", [["days", "Days since injury", "e.g. 30"], ["score", "Symptom score 0–10 (overall severity)", "e.g. 5"]], [["red", "Worsening headache, repeated vomiting, drowsiness, seizure or focal signs"], ["anticoag", "On anticoagulant or age > 65"], ["dizzy", "Dizziness/balance problems"], ["neck", "Neck pain"], ["mood", "Low mood, anxiety or poor sleep"], ["prior", "Previous concussion or migraine"], ["sport", "Wants to return to contact sport"], ["analg", "Painkillers on ≥ 15 days/month"]], (v, g) => {
        const d = v("days"), s = v("score"), L = [];
        if (!n(d) || d < 0 || d > 3650 || !n(s) || s < 0 || s > 10) return null;
        if (g("red") || (g("anticoag") && d < 14 && s >= 5)) L.push("Red flags/high risk: urgent CT head (subdural, bleed).");
        if (d <= 2) L.push("Relative rest 24–48 h, then start light activity.");
        else if (d < 28) L.push("Within 4 weeks: graded return to activity, school/work below symptom threshold; reassure.");
        else L.push("Persisting symptoms (" + d + " days): multimodal care — education, sub-symptom-threshold aerobic exercise, targeted therapies.");
        if (g("dizzy")) L.push("Vestibular assessment (check BPPV) and vestibular rehabilitation.");
        if (g("neck")) L.push("Cervical physiotherapy.");
        if (g("mood")) L.push("Screen anxiety/depression/PTSD; CBT; sleep hygiene.");
        if (g("analg")) L.push("Medication-overuse headache risk: limit painkillers.");
        if (g("prior")) L.push("Previous concussion/migraine: higher risk of prolonged recovery.");
        if (g("sport")) L.push(s > 0 ? "No contact sport until symptom-free at rest and with exertion, then graded return-to-sport protocol." : "Symptom-free: follow staged return-to-sport protocol with medical clearance.");
        return L;
      });
    },
    myoccalc(el, U) {
      build(el, U, "Myoclonus cause finder", [["egfr", "eGFR (mL/min; 0 if not done)", "e.g. 25"], ["na", "Sodium (mmol/L; 0 if not done)", "e.g. 136"]], [["opioid", "Opioids or tramadol"], ["gaba", "Gabapentin or pregabalin"], ["abx", "Cefepime, carbapenem or penicillin at high dose"], ["ssri", "Serotonergic drugs with fever, agitation, clonus"], ["liver", "Liver failure / jaundice"], ["arrest", "After cardiac arrest/hypoxia"], ["dementia", "Rapidly progressive dementia"], ["young", "Morning jerks in teenager"]], (v, g) => {
        const e = v("egfr"), s = v("na"), L = [];
        if (!n(e) || e < 0 || e > 200 || !n(s) || s < 0 || s > 200 || (s > 0 && s < 90)) return null;
        const drugs = [g("opioid") ? "opioid" : "", g("gaba") ? "gabapentinoid" : "", g("abx") ? "beta-lactam" : ""].filter(Boolean);
        if (drugs.length) L.push("Drug-induced myoclonus likely (" + drugs.join(", ") + ")" + (e > 0 && e < 30 ? " — worsened by eGFR " + e + "; reduce/stop and renally dose." : "; reduce or stop."));
        if (e > 0 && e < 15) L.push("Uraemic myoclonus possible — dialysis assessment.");
        if (s > 0 && s < 125) L.push("Sodium " + s + ": correct slowly (≤ 8–10 mmol/L per 24 h).");
        if (g("ssri")) L.push("Serotonin syndrome: stop serotonergic drugs, cooling, benzodiazepine, cyproheptadine.");
        if (g("liver")) L.push("Asterixis of hepatic encephalopathy: lactulose, rifaximin, find precipitant.");
        if (g("arrest")) L.push("Post-hypoxic myoclonus: EEG; levetiracetam; prognosis needs multimodal assessment (not myoclonus alone).");
        if (g("dementia")) L.push("Rapid dementia with myoclonus: consider CJD or autoimmune encephalitis — MRI DWI, EEG, CSF.");
        if (g("young")) L.push("Morning jerks in teenager: juvenile myoclonic epilepsy — EEG; valproate/levetiracetam.");
        if (L.length === 0) L.push("Check glucose, calcium, magnesium, LFT, U&E, drug list; EEG if unexplained.");
        L.push("Symptomatic if disabling: levetiracetam or valproate (cortical); clonazepam (all types; tolerance).");
        return L;
      });
    }
  });
})();
