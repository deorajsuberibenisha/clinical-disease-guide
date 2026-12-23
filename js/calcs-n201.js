/* Calculators for batch N-201 (23 Dec 2026): enccheck, caecheck, deecheck, hzocheck, ilocheck.
   Sources as named on each page: IDSA 2008 encephalitis / IEC criteria (simplified); Glauser 2010 / Cochrane;
   DEE reviews; StatPearls/BMJ HZO; ERS/ELS 2017 ILO. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    enccheck(el, U) {
      build(el, U, "Encephalitis check (IEC-style criteria, simplified)", [["wbc", "CSF white cells (/mm³)", "e.g. 40"], ["hrs", "Hours since presentation", "e.g. 6"], ["egfr", "eGFR (mL/min), for aciclovir dosing", "e.g. 80"], ["wt", "Weight (kg)", "e.g. 60"]],
        [["ams", "Altered mental status ≥ 24 h, no other cause"], ["fev", "Fever ≥ 38 °C within 72 h"], ["seiz", "New seizures (not prior epilepsy)"], ["focal", "New focal neurological signs"], ["mri", "MRI parenchymal abnormality (e.g. temporal)"], ["eeg", "EEG consistent with encephalitis"], ["hsvneg", "First CSF HSV PCR negative"], ["je", "Endemic JE area / monsoon / AFP"], ["acv", "Aciclovir already started"]],
        (v, g) => {
          const w = v("wbc"), h = v("hrs"), e = v("egfr"), wt = v("wt"), L = [];
          if ((!isNaN(w) && (w < 0 || w > 100000)) || (!isNaN(h) && (h < 0 || h > 10000)) || (!isNaN(e) && (e < 0 || e > 200)) || (!isNaN(wt) && (wt < 1 || wt > 300))) return null;
          let minor = ["fev", "seiz", "focal", "mri", "eeg"].filter(g).length + (!isNaN(w) && w >= 5 ? 1 : 0);
          if (g("ams")) {
            L.push(`Major criterion + ${minor} minor: <b>${minor >= 3 ? "probable/confirmed encephalitis" : minor === 2 ? "possible encephalitis" : "criteria not yet met"}</b>.`);
          } else if (minor) L.push(`${minor} minor features without altered mental status — encephalitis criteria not met; reassess.`);
          if ((g("ams") || minor >= 2) && !g("acv")) L.push("<b>Start IV aciclovir now (do not wait for LP/MRI).</b>");
          if (!isNaN(wt)) { let dose = 10 * wt, iv = "8-hourly"; if (!isNaN(e)) { if (e < 10) iv = "24-hourly (half dose)"; else if (e < 25) iv = "24-hourly"; else if (e < 50) iv = "12-hourly"; } L.push(`Aciclovir ${Math.round(dose)} mg IV ${iv}; hydrate, monitor creatinine.`); }
          if (g("hsvneg")) L.push("Negative first HSV PCR: continue aciclovir and repeat LP/PCR at 3–7 days if suspicion persists.");
          if (g("je")) L.push("Send JE IgM (CSF/serum); supportive care; notify public health.");
          if (!isNaN(h) && h > 6 && !g("acv")) L.push("&gt; 6 h without aciclovir: delay worsens outcome.");
          if (!L.length) L.push("Tick clinical features and enter CSF results.");
          return L;
        });
    },

    caecheck(el, U) {
      build(el, U, "Childhood absence epilepsy support", [["age", "Age at onset (years)", "e.g. 6"], ["n", "Estimated absences per day", "e.g. 20"]],
        [["hv", "Absence provoked by hyperventilation"], ["eeg", "EEG generalised ~3 Hz spike-wave"], ["brief", "Spells 4–20 s, abrupt start/stop, no post-ictal"], ["gtcs", "Generalised tonic-clonic seizures too"], ["myo", "Myoclonic jerks"], ["girl", "Girl (≥ 10 y or childbearing potential later)"], ["cbz", "On carbamazepine/oxcarbazepine/phenytoin"], ["dev", "Developmental delay / onset &lt; 4 y"]],
        (v, g) => {
          const a = v("age"), n = v("n"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 25)) || (!isNaN(n) && (n < 0 || n > 1000))) return null;
          const typ = ["hv", "eeg", "brief"].filter(g).length;
          if (typ >= 2 && !isNaN(a) && a >= 4 && a <= 10 && !g("dev")) L.push("<b>Typical childhood absence epilepsy.</b>");
          else if (typ >= 2 && !isNaN(a) && a > 10) L.push("Onset &gt; 10 y: consider juvenile absence epilepsy (GTCS more likely, less remission).");
          else if (typ >= 1) L.push("Possible absences — confirm with EEG including hyperventilation.");
          if (g("dev") || (!isNaN(a) && a < 4)) L.push("Onset &lt; 4 y or delay: atypical — consider GLUT1 deficiency (CSF glucose), DEE.");
          if (g("myo")) L.push("Myoclonus: consider JME/eyelid myoclonia — valproate/levetiracetam family.");
          if (g("gtcs")) L.push(g("girl") ? "Absences + GTCS in a girl: lamotrigine (or levetiracetam); valproate only with pregnancy prevention discussion." : "<b>Absences + GTCS: valproate (ethosuximide does not treat GTCS).</b>");
          else if (typ >= 2) L.push("<b>Absences only: ethosuximide first-line</b>; valproate (boys) or lamotrigine second-line.");
          if (g("cbz")) L.push("<b>Carbamazepine/oxcarbazepine/phenytoin can worsen absences — switch.</b>");
          if (!isNaN(n) && n > 0) L.push(`${n} absences/day: school learning impact likely — inform teachers, review attention.`);
          if (!L.length) L.push("Enter age and tick features.");
          return L;
        });
    },

    deecheck(el, U) {
      build(el, U, "DEE syndrome pointer (Dravet / LGS)", [["onset", "Age at seizure onset (months)", "e.g. 7"]],
        [["febst", "Prolonged (&gt; 15 min) febrile or hemiclonic seizures"], ["heat", "Seizures triggered by fever, bath, heat"], ["myo", "Myoclonic seizures"], ["tonic", "Tonic seizures in sleep"], ["drop", "Atonic/drop attacks"], ["atyp", "Atypical absences"], ["ssw", "EEG slow spike-wave &lt; 2.5 Hz"], ["scn1a", "SCN1A pathogenic variant"], ["delay", "Developmental slowing/regression"], ["nablock", "On carbamazepine/lamotrigine/phenytoin"], ["spasm", "Epileptic spasms / hypsarrhythmia"]],
        (v, g) => {
          const o = v("onset"), L = [];
          if (!isNaN(o) && (o < 0 || o > 240)) return null;
          if (g("spasm")) L.push("<b>Spasms/hypsarrhythmia: infantile epileptic spasms syndrome — urgent treatment (steroids/vigabatrin).</b>");
          const dr = (g("febst") ? 2 : 0) + (g("heat") ? 1 : 0) + (g("myo") ? 1 : 0) + (g("scn1a") ? 3 : 0) + (!isNaN(o) && o <= 15 ? 1 : 0);
          const lg = (g("tonic") ? 2 : 0) + (g("drop") ? 1 : 0) + (g("atyp") ? 1 : 0) + (g("ssw") ? 2 : 0) + (!isNaN(o) && o >= 12 && o <= 96 ? 1 : 0);
          if (dr >= 3 && dr >= lg) {
            L.push("<b>Features suggest Dravet syndrome</b> — SCN1A testing if not done.");
            L.push("Valproate + clobazam; escalate to stiripentol, fenfluramine or cannabidiol; rescue benzodiazepine plan; avoid overheating.");
            if (g("nablock")) L.push("<b>Stop sodium-channel blockers — they aggravate Dravet.</b>");
          } else if (lg >= 3) {
            L.push("<b>Features suggest Lennox-Gastaut syndrome.</b>");
            L.push("Valproate; add clobazam, lamotrigine, rufinamide, cannabidiol or fenfluramine; consider ketogenic diet, VNS, callosotomy for drops.");
          } else if (dr || lg) L.push("Some DEE features — EEG (sleep), MRI, genetic panel; specialist review.");
          if (g("delay")) L.push("Developmental support (therapy, school) and SUDEP counselling.");
          if (!L.length) L.push("Tick seizure types and findings.");
          return L;
        });
    },

    hzocheck(el, U) {
      build(el, U, "Herpes zoster ophthalmicus triage", [["days", "Days since rash onset", "e.g. 2"], ["age", "Age (years)", "e.g. 65"], ["egfr", "eGFR (mL/min), optional", "e.g. 70"]],
        [["hut", "Hutchinson sign (nasal tip/side lesions)"], ["red", "Red eye / photophobia / eye pain"], ["vis", "Reduced vision"], ["new", "New vesicles still appearing"], ["imm", "Immunocompromised (HIV, chemo, transplant, steroids)"], ["cn", "Cranial nerve palsy, confusion, or retinitis signs"]],
        (v, g) => {
          const d = v("days"), a = v("age"), e = v("egfr"), L = [];
          if ((!isNaN(d) && (d < 0 || d > 365)) || (!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(e) && (e < 0 || e > 200))) return null;
          if (g("cn") || (g("imm") && (g("vis") || g("red")))) L.push("<b>Severe/complicated: IV aciclovir 10 mg/kg 8-hourly; emergency ophthalmology ± neurology.</b>");
          else if (isNaN(d) || d <= 3 || g("new") || g("red") || g("vis") || g("imm")) L.push("<b>Start oral antiviral 7 days</b>: aciclovir 800 mg 5×/day, or valaciclovir 1 g tds, or famciclovir 500 mg tds.");
          else L.push("&gt; 72 h, no new lesions, eye quiet: antiviral benefit smaller — still reasonable; analgesia and review.");
          if (!isNaN(e) && e < 30) L.push("Reduce antiviral dose for renal impairment.");
          if (g("vis") || g("red")) L.push("<b>Eye involved: same-day ophthalmology (slit lamp, IOP).</b>");
          else if (g("hut")) L.push("Hutchinson sign: high risk of eye involvement — urgent ophthalmology review.");
          else L.push("No eye signs: safety-net (up to 30% without Hutchinson sign still develop eye disease).");
          if (!isNaN(a) && a < 50) L.push("Age &lt; 50: offer HIV test.");
          if (!isNaN(a) && a >= 50) L.push("After recovery: recombinant zoster vaccine (2 doses) where available.");
          return L;
        });
    },

    ilocheck(el, U) {
      build(el, U, "ILO vs asthma pointer", [["fev", "FEV₁ % predicted", "e.g. 95"], ["feno", "FeNO (ppb), optional", "e.g. 15"]],
        [["insp", "Difficulty breathing IN, inspiratory noise/stridor"], ["throat", "Throat tightness / choking sensation"], ["peak", "Symptoms peak DURING exercise, resolve within 5 min of stopping"], ["trig", "Triggered by smells, irritants, stress"], ["voice", "Voice change during episodes"], ["noresp", "Poor response to inhalers/steroids"], ["wheeze", "Expiratory wheeze, symptoms 5–20 min after exercise"], ["brd", "Positive bronchodilator reversibility or challenge test"], ["eos", "Raised eosinophils / atopy"], ["scope", "Laryngoscopy shows inspiratory adduction/supraglottic collapse"]],
        (v, g) => {
          const f = v("fev"), fe = v("feno"), L = [];
          if ((!isNaN(f) && (f < 10 || f > 160)) || (!isNaN(fe) && (fe < 0 || fe > 400))) return null;
          let ilo = ["insp", "throat", "peak", "trig", "voice", "noresp"].filter(g).length, ast = ["wheeze", "brd", "eos"].filter(g).length;
          if (!isNaN(fe)) { if (fe >= 40) ast++; else if (fe < 25) ilo += 0.5; }
          if (!isNaN(f) && f < 80) ast++;
          if (g("scope")) L.push("<b>ILO confirmed on laryngoscopy.</b>");
          if (!ilo && !ast && !g("scope")) { L.push("Tick features and enter lung function."); return L; }
          L.push(`ILO features ${ilo}, asthma features ${ast}.`);
          if (!g("scope")) {
            if (ilo >= 3 && ilo > ast) L.push("<b>ILO likely — arrange laryngoscopy during provocation (CLE for exercise).</b>");
            else if (ast > ilo) L.push("Asthma more likely — but ILO may coexist.");
            else L.push("Uncertain — objective asthma tests plus laryngoscopy.");
          }
          if (ilo >= 3 || g("scope")) L.push("Management: explanation, speech and language therapy (breathing retraining), treat reflux/rhinitis/anxiety; de-escalate asthma drugs if asthma not confirmed.");
          if (ilo >= 2 && ast >= 2) L.push("Both present: treat asthma objectively and refer for ILO therapy.");
          return L;
        });
    }
  });
})();
