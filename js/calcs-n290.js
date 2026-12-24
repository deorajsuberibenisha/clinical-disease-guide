/* N-290 calculators: ricpcalc, mgcrisiscalc, cordinfcalc, mimechcalc, taeniacalc. Sources on each page (BTF/SIBICC recalled, MG consensus, Zalewski criteria recalled, AHA 2021, WHO taeniasis). */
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
    ricpcalc(el, U) {
      build(el, U, "Raised ICP action tool", [["wt", "Weight (kg)", "e.g. 70"], ["map", "Mean arterial pressure (mmHg)", "e.g. 90"], ["icp", "ICP if monitored (mmHg; 0 if not)", "e.g. 0"], ["na", "Serum sodium (mmol/L)", "e.g. 140"]], [["pupil", "Unilateral fixed dilated pupil"], ["cushing", "Cushing's triad (high BP, bradycardia, irregular breathing)"], ["gcs8", "GCS ≤ 8"], ["tumour", "Tumour or abscess with oedema"], ["tbi", "Traumatic brain injury"], ["hypo", "SBP < 100 or hypotensive"]], (v, g) => {
        const w = v("wt"), m = v("map"), i = v("icp"), na = v("na"), L = [];
        if (!n(w) || w < 20 || w > 250 || !n(m) || m < 20 || m > 200 || !n(i) || i < 0 || i > 100 || !n(na) || na < 100 || na > 190) return null;
        if (i > 0) { const cpp = m - i; L.push("CPP = " + cpp + " mmHg" + (cpp < 60 ? " — LOW: raise MAP, lower ICP (target 60–70)." : cpp > 80 ? " — high; avoid excessive vasopressor." : " — in target.")); if (i > 22) L.push("ICP " + i + " > 22 mmHg: escalate tiered therapy."); }
        L.push("Tier 0: head up 30°, neck neutral, SpO2 ≥ 94%, PaCO2 4.5–5.0 kPa, normothermia, glucose control, treat seizures, sodium 140–145 (now " + na + ").");
        if (g("pupil") || g("cushing")) {
          L.push("HERNIATION: mannitol " + Math.round(w * 0.5) + "–" + Math.round(w * 1) + " g IV (0.5–1 g/kg)" + (g("hypo") ? " — hypotensive: prefer hypertonic saline" : "") + ", or 3% saline " + Math.round(w * 2) + "–" + Math.round(w * 5) + " mL. Brief hyperventilation (PaCO2 4.0–4.5 kPa) as bridge. Urgent CT + neurosurgery.");
        }
        if (g("gcs8")) L.push("GCS ≤ 8: intubate, ventilate; consider ICP monitoring (TBI with abnormal CT).");
        if (g("tumour")) L.push("Vasogenic oedema: dexamethasone 8–16 mg IV then 4 mg 6-hourly.");
        if (g("tbi")) L.push("TBI: NO steroids; keep SBP ≥ 100–110.");
        if (na > 155) L.push("Sodium > 155: caution with further hypertonic saline.");
        L.push("No LP before CT.");
        return L;
      });
    },
    mgcrisiscalc(el, U) {
      build(el, U, "Myasthenic crisis respiratory tool", [["wt", "Weight (kg)", "e.g. 60"], ["fvc", "Forced vital capacity (mL)", "e.g. 1300"], ["nif", "Negative inspiratory force (cmH2O, e.g. -25; 0 if not done)", "e.g. -25"]], [["bulbar", "Bulbar weakness (dysphagia, pooled secretions, weak cough)"], ["ortho", "Orthopnoea/rapid shallow breathing"], ["infect", "Infection present"], ["drug", "Recent aminoglycoside/fluoroquinolone/macrolide/magnesium/beta-blocker"], ["chol", "Miosis, salivation, diarrhoea, fasciculations"], ["steroid", "Recently started high-dose steroid"]], (v, g) => {
        const w = v("wt"), f = v("fvc"), ni = v("nif"), L = [];
        if (!n(w) || w < 20 || w > 250 || !n(f) || f < 100 || f > 8000 || !n(ni) || ni < -150 || ni > 0) return null;
        const pk = Math.round(f / w * 10) / 10;
        L.push("FVC = " + pk + " mL/kg.");
        const crit = pk < 20 || (ni !== 0 && ni > -30) || g("bulbar") || g("ortho");
        if (pk < 15) L.push("FVC < 15 mL/kg: intubate electively now.");
        else if (crit) L.push("ICU: FVC < 20 mL/kg or NIF worse than -30 or bulbar failure — consider elective intubation; NIV only if secretions cleared.");
        else L.push("Monitor FVC/NIF 4–6 hourly in HDU; escalate if falling.");
        if (crit) L.push("Start plasma exchange or IVIG 2 g/kg (≈ " + Math.round(w * 2) + " g over 2–5 days).");
        if (g("infect")) L.push("Treat infection avoiding aminoglycosides and fluoroquinolones.");
        if (g("drug")) L.push("Stop the offending drug.");
        if (g("chol")) L.push("Cholinergic features: hold pyridostigmine; consider cholinergic crisis.");
        if (g("steroid")) L.push("Steroid-induced worsening possible: monitor closely.");
        return L;
      });
    },
    cordinfcalc(el, U) {
      build(el, U, "Spinal cord infarction tool", [["hrs", "Hours from onset to nadir", "e.g. 4"], ["map", "Mean arterial pressure (mmHg)", "e.g. 75"]], [["pain", "Sudden back/neck pain"], ["para", "Paraparesis/tetraparesis"], ["dc", "Proprioception/vibration preserved"], ["ret", "Urinary retention"], ["aorta", "Recent aortic surgery/TEVAR"], ["tear", "Tearing chest/back pain, pulse deficit"], ["fever", "Fever/infection or gradual onset (> 48 h)"], ["cancer", "Known cancer/back pain for weeks"]], (v, g) => {
        const h = v("hrs"), m = v("map"), L = [];
        if (!n(h) || h < 0 || h > 720 || !n(m) || m < 20 || m > 200) return null;
        const sc = [h <= 12, g("pain"), g("para"), g("dc"), g("ret")].filter(Boolean).length;
        L.push("Infarct features " + sc + "/5" + (sc >= 4 ? " — spinal cord infarction likely" : sc >= 2 ? " — possible" : "") + ".");
        if (g("tear")) L.push("Possible aortic dissection: CT aortogram NOW; no antiplatelets.");
        if (g("cancer")) L.push("Exclude metastatic cord compression: MRI whole spine urgently.");
        if (g("fever") || h > 48) L.push("Consider transverse myelitis/abscess: MRI with contrast, CSF.");
        L.push("MRI spine with DWI (repeat at 24–72 h if early MRI normal).");
        if (m < 85) L.push("MAP " + m + " < 85: augment to 85–90 mmHg (fluids, vasopressor).");
        if (g("aorta")) L.push("Post-aortic repair: lumbar CSF drain (pressure ≤ 10 mmHg) + MAP ≥ 90; vascular team.");
        if (!g("tear")) L.push("Aspirin once dissection/haemorrhage excluded; statin.");
        if (g("ret")) L.push("Catheterise; bowel, pressure and DVT care; early rehabilitation.");
        return L;
      });
    },
    mimechcalc(el, U) {
      build(el, U, "Post-MI complication tool", [["day", "Day after MI", "e.g. 4"], ["sbp", "Systolic BP (mmHg)", "e.g. 85"], ["hr", "Heart rate (/min)", "e.g. 110"]], [["murmur", "New pansystolic murmur"], ["thrill", "Parasternal thrill"], ["oedema", "Sudden pulmonary oedema"], ["jvp", "Raised JVP, clear lungs"], ["inferior", "Inferior/RV infarct"], ["pea", "PEA arrest/muffled heart sounds"], ["block", "Bradycardia/AV block"], ["anterior", "Large anterior MI"], ["pleur", "Pleuritic pain/rub"]], (v, g) => {
        const d = v("day"), s = v("sbp"), h = v("hr"), L = [];
        if (!n(d) || d < 0 || d > 365 || !n(s) || s < 20 || s > 260 || !n(h) || h < 10 || h > 250) return null;
        if (s < 90) L.push("Shock (SBP " + s + "): cardiogenic shock pathway; urgent echo.");
        if (g("murmur") && g("thrill")) L.push("Ventricular septal rupture likely (thrill, day " + d + "): afterload reduction, MCS, cardiac surgery.");
        else if (g("murmur") && g("oedema")) L.push("Papillary muscle rupture/acute MR likely: emergency mitral surgery; MCS.");
        else if (g("murmur")) L.push("New murmur: urgent echo for VSR vs acute MR.");
        if (g("pea")) L.push("Free wall rupture/tamponade: emergency pericardiocentesis as bridge; surgery.");
        if (g("jvp") && g("inferior")) L.push("RV infarct: right-sided ECG, IV fluids, avoid nitrates/diuretics.");
        if (g("block") || h < 50) L.push("Bradycardia/AV block: atropine, temporary pacing if unstable (often transient in inferior MI).");
        if (g("anterior")) L.push("Large anterior MI: echo for LV thrombus; anticoagulate 3–6 months if present.");
        if (g("pleur")) L.push(d <= 4 ? "Early post-MI pericarditis: aspirin; avoid NSAIDs other than aspirin." : "Dressler's syndrome: aspirin + colchicine.");
        if (d >= 3 && d <= 5 && (g("murmur") || g("pea"))) L.push("Days 3–5 = peak rupture window.");
        if (!L.length) L.push("No mechanical complication flagged; continue secondary prevention.");
        return L;
      });
    },
    taeniacalc(el, U) {
      build(el, U, "Taeniasis treatment tool", [["age", "Age (years)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 55"]], [["neuro", "Seizures/headache/neurological symptoms"], ["preg", "Pregnant"], ["solium", "Pork exposure (possible T. solium)"], ["ncc", "Household member has neurocysticercosis"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 3 || w > 250) return null;
        if (a < 2) { L.push("Under 2 years: specialist advice."); return L; }
        const nic = a > 6 ? "2 g" : "1 g";
        const pzq = Math.round(w * 10);
        if (g("neuro") || g("preg")) L.push("Niclosamide " + nic + " single dose (chewed) preferred" + (g("neuro") ? "; neuroimaging for neurocysticercosis before any praziquantel." : " (not absorbed)."));
        else L.push("Praziquantel 10 mg/kg ≈ " + pzq + " mg single dose, OR niclosamide " + nic + " single dose.");
        if (g("solium")) L.push("T. solium carrier: treat promptly; hand hygiene to prevent cysticercosis in self/family.");
        if (g("ncc")) L.push("Screen all household members' stools; treat carriers.");
        L.push("Collect stool after treatment for scolex; repeat stool exam at 1 and 3 months.");
        return L;
      });
    }
  });
})();
