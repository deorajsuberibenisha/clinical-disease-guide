/* Calculators for batch N-198 (23 Dec 2026): tampcheck, ppcmcalc, flutcalc, hecalc, carotidcalc.
   Sources as named on each page: ESC 2025 myocarditis/pericarditis; ESC 2018 pregnancy / HFA PPCM; ACC/AHA 2023 AF (flutter);
   ESC hypertensive emergencies position paper; ESO 2021 / ESVS 2023 carotid. */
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

    tampcheck(el, U) {
      build(el, U, "Cardiac tamponade check", [["sbp", "Systolic BP (mmHg)", "e.g. 85"], ["hr", "Heart rate (bpm)", "e.g. 120"], ["pp", "Pulsus paradoxus (mmHg)", "e.g. 15"], ["size", "Effusion depth in diastole (mm)", "e.g. 22"]],
        [["jvp", "Raised JVP"], ["muff", "Muffled heart sounds"], ["ra", "Echo: RA collapse"], ["rv", "Echo: RV diastolic collapse"], ["ivc", "Echo: plethoric IVC (&gt; 2.1 cm, &lt; 50% collapse)"], ["alt", "ECG electrical alternans / low voltage"], ["acute", "Trauma, dissection, or post-procedure (haemopericardium)"], ["tb", "Suspected TB / malignancy / purulent"]],
        (v, g) => {
          const s = v("sbp"), hr = v("hr"), pp = v("pp"), sz = v("size"), L = [];
          if ((!isNaN(s) && (s < 20 || s > 260)) || (!isNaN(hr) && (hr < 20 || hr > 250)) || (!isNaN(pp) && (pp < 0 || pp > 60)) || (!isNaN(sz) && (sz < 0 || sz > 80))) return null;
          let pts = 0;
          if (!isNaN(s) && s < 90) pts += 2; if (!isNaN(hr) && hr > 100) pts++; if (!isNaN(pp) && pp > 10) pts += 2;
          pts += ["jvp", "muff", "alt"].filter(g).length;
          const echo = ["ra", "rv", "ivc"].filter(g).length; pts += echo * 2;
          if (!isNaN(sz)) L.push(`Effusion ${sz} mm: ${sz < 10 ? "small" : sz <= 20 ? "moderate" : "large"}.`);
          if (!pts && isNaN(sz)) { L.push("Enter vital signs/effusion size and tick findings."); return L; }
          if ((g("rv") || g("ra")) && ((!isNaN(s) && s < 90) || (!isNaN(pp) && pp > 10))) L.push("<b>Tamponade very likely: urgent drainage.</b>");
          else if (pts >= 5) L.push("<b>Tamponade likely: echo confirmation and urgent drainage planning.</b>");
          else if (pts >= 2) L.push("Possible haemodynamic compromise: echo, close monitoring.");
          else L.push("Tamponade unlikely on these findings.");
          if (g("acute")) L.push("<b>Haemopericardium (trauma/dissection/rupture): surgical drainage preferred.</b>");
          else if (pts >= 5) L.push("Echo-guided pericardiocentesis; IV fluid bolus as bridge; avoid diuretics and positive-pressure ventilation if possible.");
          if (g("tb")) L.push("Send fluid: ADA, Xpert, AFB culture, cytology, Gram/culture.");
          return L;
        });
    },

    ppcmcalc(el, U) {
      build(el, U, "Peripartum cardiomyopathy helper", [["ef", "LVEF (%)", "e.g. 30"], ["wk", "Weeks postpartum (negative if still pregnant, e.g. −4)", "e.g. 2"]],
        [["shock", "Cardiogenic shock / SBP &lt; 90"], ["thr", "LV thrombus or AF"], ["bf", "Breastfeeding / wishes to breastfeed"], ["htn", "Pre-eclampsia / hypertension"], ["future", "Asking about future pregnancy"]],
        (v, g) => {
          const ef = v("ef"), wk = v("wk"), L = [];
          if ((!isNaN(ef) && (ef < 5 || ef > 80)) || (!isNaN(wk) && (wk < -20 || wk > 104))) return null;
          if (isNaN(ef)) { L.push("Enter LVEF (and timing relative to delivery)."); return L; }
          if (ef >= 45) L.push("LVEF ≥ 45%: does not meet usual PPCM threshold — consider other causes; repeat echo if symptomatic.");
          else {
            if (!isNaN(wk) && wk > 26) L.push("Onset &gt; 6 months postpartum: consider other cardiomyopathy.");
            L.push(`<b>LVEF ${ef}% — consistent with PPCM</b> if no other cause.`);
            if (g("shock")) L.push("<b>Shock: specialist centre, mechanical support/ECMO; bromocriptine; avoid dobutamine where possible.</b>");
            if (!isNaN(wk) && wk < 0) L.push("Pregnant: beta-blocker, hydralazine + nitrate, loop diuretic if congested; no ACE-I/ARB/ARNI/MRA; MDT delivery plan.");
            else L.push("Postpartum: beta-blocker + ACE-I/ARB/ARNI + MRA + SGLT2i (adjust if breastfeeding) + diuretic.");
            if (ef <= 35 && !g("bf")) L.push("Consider bromocriptine (2.5 mg bd 2 weeks, then daily 6 weeks) with prophylactic anticoagulation (IIb).");
            if (g("bf")) L.push("Breastfeeding: bromocriptine stops lactation; enalapril and metoprolol are compatible.");
            if (g("htn")) L.push("Hypertension/pre-eclampsia: bromocriptine may raise BP — use with caution.");
            if (g("thr") || ef <= 35) L.push("Anticoagulation: therapeutic if thrombus/AF; prophylactic-to-therapeutic if EF ≤ 35% on bromocriptine.");
            if (ef <= 35) L.push("EF ≤ 35%: consider wearable defibrillator while awaiting recovery (ICD decision after 6 months of therapy).");
          }
          if (g("future")) L.push(ef < 50 ? "<b>Persistent LV dysfunction: advise against further pregnancy (high relapse/death risk).</b>" : "Recovered EF: still higher relapse risk — pre-pregnancy cardiology review.");
          return L;
        });
    },

    flutcalc(el, U) {
      build(el, U, "Atrial flutter: stroke risk and plan", [["age", "Age (years)", "e.g. 70"], ["hr", "Ventricular rate (bpm)", "e.g. 150"], ["dur", "Duration (hours)", "e.g. 72"]],
        [["f", "Female sex"], ["chf", "Heart failure / LV dysfunction"], ["htn", "Hypertension"], ["dm", "Diabetes"], ["stroke", "Prior stroke/TIA/thromboembolism"], ["vasc", "Vascular disease (MI, PAD, aortic plaque)"], ["unst", "Unstable (hypotension, ischaemia, shock, acute HF)"], ["rec", "Recurrent / symptomatic typical flutter"], ["ic", "On flecainide/propafenone without AV-nodal blocker"]],
        (v, g) => {
          const a = v("age"), hr = v("hr"), d = v("dur"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(hr) && (hr < 20 || hr > 350)) || (!isNaN(d) && (d < 0 || d > 100000))) return null;
          if (g("unst")) L.push("<b>Unstable: synchronised DC cardioversion (low energy, e.g. 50–100 J).</b>");
          if (!isNaN(hr) && hr > 250) L.push("<b>Rate &gt; 250: possible 1:1 conduction — emergency.</b>");
          if (g("ic")) L.push("Class IC drug without AV-nodal blocker: risk of 1:1 conduction — add beta-blocker/diltiazem.");
          if (isNaN(a)) { L.push("Enter age to calculate CHA₂DS₂-VASc."); return L; }
          let s = (a >= 75 ? 2 : a >= 65 ? 1 : 0) + (g("stroke") ? 2 : 0) + ["chf", "htn", "dm", "vasc", "f"].filter(g).length;
          const male = g("f") ? s - 1 : s;
          L.push(`CHA₂DS₂-VASc <b>${s}</b>.`);
          L.push(male >= 2 ? "<b>Oral anticoagulation recommended (DOAC preferred).</b>" : male === 1 ? "Consider anticoagulation (shared decision)." : "Anticoagulation not indicated on risk score alone.");
          if (!isNaN(d)) L.push(d >= 48 ? "Duration ≥ 48 h: ≥ 3 weeks anticoagulation or TOE before elective cardioversion; ≥ 4 weeks after." : "&lt; 48 h: cardioversion possible; ≥ 4 weeks anticoagulation after if risk factors.");
          if (g("rec")) L.push("Recurrent typical flutter: refer for cavotricuspid isthmus ablation (curative); continue OAC by risk score after.");
          return L;
        });
    },

    hecalc(el, U) {
      build(el, U, "Severe hypertension: emergency vs urgency", [["sbp", "Systolic BP (mmHg)", "e.g. 220"], ["dbp", "Diastolic BP (mmHg)", "e.g. 125"]],
        [["enc", "Encephalopathy / seizures"], ["ich", "Intracerebral haemorrhage"], ["isch", "Acute ischaemic stroke"], ["diss", "Aortic dissection suspected"], ["acs", "ACS / pulmonary oedema"], ["aki", "AKI / TMA (haemolysis, low platelets)"], ["fund", "Retinal haemorrhages / papilloedema (malignant HTN)"], ["preg", "Pregnant / postpartum (pre-eclampsia)"], ["cat", "Catecholamine excess (phaeo, cocaine, amphetamine)"], ["lysis", "Candidate for thrombolysis"]],
        (v, g) => {
          const s = v("sbp"), d = v("dbp"), L = [];
          if ((!isNaN(s) && (s < 50 || s > 320)) || (!isNaN(d) && (d < 20 || d > 220)) || (!isNaN(s) && !isNaN(d) && d >= s)) return null;
          if (isNaN(s) || isNaN(d)) { L.push("Enter systolic and diastolic BP."); return L; }
          const map = (s + 2 * d) / 3;
          L.push(`MAP ${map.toFixed(0)} mmHg; a 20–25% fall = ${(map * 0.75).toFixed(0)}–${(map * 0.8).toFixed(0)} mmHg.`);
          const hmod = ["enc", "ich", "isch", "diss", "acs", "aki", "fund", "preg", "cat"].some(g);
          if (g("diss")) L.push("<b>Dissection: IV beta-blocker (esmolol/labetalol) then vasodilator; SBP &lt; 120, HR &lt; 60 within 20 min.</b>");
          if (g("ich")) L.push("ICH: aim SBP 140 (avoid &lt; 110 or drops &gt; 70) within 1 h.");
          if (g("isch")) L.push(g("lysis") ? "Thrombolysis candidate: lower to &lt; 185/110 before, &lt; 180/105 for 24 h." : "Ischaemic stroke, no lysis: lower only if &gt; 220/120, by ~15% in 24 h.");
          if (g("acs")) L.push("ACS/pulmonary oedema: IV GTN (+ loop diuretic if oedema); SBP &lt; 140.");
          if (g("preg")) L.push("Pre-eclampsia: treat ≥ 160/110 within 1 h — labetalol, oral nifedipine or hydralazine; MgSO₄; target &lt; 160/110 (often 135–150/80–100).");
          if (g("cat")) L.push("Catecholamine crisis: phentolamine/alpha-blocker, benzodiazepines for stimulants; avoid beta-blocker first.");
          if (g("enc") || g("fund") || g("aki")) L.push("Encephalopathy/malignant HTN/TMA: IV labetalol or nicardipine; MAP ↓ 20–25% over hours.");
          if (hmod) L.push("<b>Hypertensive emergency: HDU/ICU, titratable IV agent, organ-specific target.</b>");
          else if (s >= 180 || d >= 110) L.push("No acute organ damage: <b>severe hypertension (urgency)</b> — oral agents (e.g. amlodipine), reduce over 24–48 h, review in 1–3 days; avoid sublingual nifedipine.");
          else L.push("Below severe range: routine hypertension management.");
          return L;
        });
    },

    carotidcalc(el, U) {
      build(el, U, "Carotid stenosis management (ESO 2021 / ESVS 2023)", [["st", "NASCET stenosis (%)", "e.g. 75"], ["days", "Days since last carotid-territory event (blank if asymptomatic)", "e.g. 5"], ["age", "Age (years)", "e.g. 68"]],
        [["occ", "Near-occlusion / total occlusion"], ["hr", "Asymptomatic high-risk feature (silent infarct, progression, microemboli, lucent plaque)"], ["neck", "Hostile neck (radiation, prior surgery, high lesion)"], ["unfit", "High surgical risk / limited life expectancy"]],
        (v, g) => {
          const st = v("st"), dy = v("days"), a = v("age"), L = [];
          if ((!isNaN(st) && (st < 0 || st > 100)) || (!isNaN(dy) && (dy < 0 || dy > 10000)) || (!isNaN(a) && (a < 18 || a > 110))) return null;
          L.push("Best medical therapy for all: antiplatelet, high-intensity statin, BP/diabetes control, stop smoking.");
          if (isNaN(st)) { L.push("Enter NASCET stenosis."); return L; }
          if (g("occ") || st >= 100) { L.push("Occlusion/near-occlusion: medical therapy; revascularisation generally not indicated."); return L; }
          const sym = !isNaN(dy) && dy <= 180;
          if (sym) {
            if (st >= 50) {
              L.push(`<b>Symptomatic ${st}%: carotid endarterectomy ${dy <= 14 ? "now — within 14 days of event" : "as soon as possible (benefit falls after 2 weeks)"}.</b>`);
              if (st < 70) L.push("50–69%: benefit smaller (greater in men, recent events).");
              if (g("neck") || (g("unfit"))) L.push("Hostile neck/high surgical risk: consider stenting.");
              else if (!isNaN(a) && a < 70) L.push("Age &lt; 70: stenting a reasonable alternative after the first 14 days.");
            } else L.push("Symptomatic &lt; 50%: medical therapy only.");
          } else {
            if (st >= 60 && g("hr") && !g("unfit")) L.push("Asymptomatic ≥ 60% with high-risk features: consider CEA (if perioperative risk &lt; 3%).");
            else if (st >= 60) L.push("Asymptomatic ≥ 60% without high-risk features: best medical therapy; surveillance.");
            else L.push("Asymptomatic &lt; 60%: best medical therapy.");
          }
          return L;
        });
    }
  });
})();
