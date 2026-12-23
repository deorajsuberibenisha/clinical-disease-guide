/* N-276 calculators: pacburdencalc, coranomcalc, athletecalc, sadscalc, commotiocalc. Sources on each page (PAC burden cohorts/ESC, AHA/ACC ACHD 2018/AATS AAOCA, international athlete ECG criteria 2017, ESC 2022 VA/SCD, commotio cordis registry). */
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
    pacburdencalc(el, U) {
      build(el, U, "PAC burden (Holter)", [["pacs", "PACs in 24 h", "e.g. 1200"], ["total", "Total beats in 24 h", "e.g. 100000"], ["age", "Age (years)", "e.g. 65"], ["runs", "Longest atrial run (beats)", "e.g. 4"]], [["sym", "Troublesome palpitations"], ["struct", "Structural heart disease / heart failure"], ["htn", "Hypertension"], ["trig", "High caffeine/alcohol/nicotine or stimulant decongestants"], ["af", "AF documented"], ["lowk", "Low K/Mg or abnormal TSH"]], (v, g) => {
        const p = v("pacs"), t = v("total"), a = v("age"), r = v("runs"), L = [];
        if (!n(p) || p < 0 || p > 100000 || !n(t) || t < 10000 || t > 300000 || !n(a) || a < 1 || a > 110 || !n(r) || r < 0 || r > 10000) return null;
        const pct = (p / t * 100);
        L.push("PAC burden " + pct.toFixed(2) + "% (" + p + "/24 h) → " + (p >= 500 ? "FREQUENT (≥ 500/day: associated with future AF/stroke)." : "low (benign)."));
        if (r >= 3) L.push("Runs of " + r + " beats = atrial tachycardia" + (r >= 30 ? " (sustained) — cardiology review." : " (non-sustained)."));
        if (g("af")) L.push("AF documented: assess stroke risk (CHA₂DS₂-VA) and anticoagulation per AF pathway.");
        else if (p >= 500) L.push("No AF: do not anticoagulate for PACs alone; control BP and risk factors; periodic rhythm screening for AF.");
        if (g("lowk")) L.push("Correct electrolytes/thyroid.");
        if (g("trig")) L.push("Reduce caffeine, alcohol, nicotine and stimulant decongestants; improve sleep.");
        if (g("struct") || p >= 10000 || pct >= 10) L.push("Echo (structural disease or very high burden — rare tachycardia-mediated cardiomyopathy).");
        if (g("sym")) L.push("Troublesome symptoms: beta-blocker (bisoprolol) or verapamil/diltiazem; ablation rarely.");
        else L.push("Asymptomatic: reassure.");
        return L;
      });
    },
    coranomcalc(el, U) {
      build(el, U, "Coronary anomaly risk helper", [["age", "Age (years)", "e.g. 16"]], [["inter", "Interarterial course (between aorta and pulmonary artery)"], ["lfromr", "Left coronary from right sinus"], ["intram", "Intramural segment / slit-like ostium"], ["alcapa", "Coronary from pulmonary artery (ALCAPA)"], ["sym", "Exertional chest pain or syncope / aborted sudden death"], ["isch", "Inducible ischaemia on stress testing"], ["bridge", "Myocardial bridge only"], ["athlete", "Competitive athlete"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 100) return null;
        if (g("alcapa")) L.push("ALCAPA: surgical reimplantation once diagnosed.");
        const high = g("inter") && (g("lfromr") || g("intram") || g("sym") || g("isch"));
        if (high) {
          L.push("HIGH-RISK anomalous aortic origin" + (g("lfromr") ? " (left from right sinus)" : "") + ": refer to congenital cardiac surgery (unroofing/reimplantation)" + (g("sym") || g("isch") ? " — symptoms/ischaemia: surgery recommended." : " — decision in expert centre."));
          if (g("athlete")) L.push("Restrict competitive sport until repaired and assessed (stress test ~3 months post-op).");
        } else if (g("inter")) L.push("Interarterial course without high-risk features: stress imaging; individualised (age " + a + (a > 35 ? ", lower risk in older adults" : "") + ").");
        if (g("bridge") && !g("inter")) L.push("Myocardial bridge: " + (g("sym") || g("isch") ? "beta-blocker or verapamil/diltiazem; avoid nitrates; surgical unroofing if refractory; avoid stenting." : "usually benign — no treatment if asymptomatic."));
        if (!g("inter") && !g("alcapa") && !g("bridge")) L.push("No high-risk anatomy ticked: most anomalies are benign — confirm with coronary CT.");
        return L;
      });
    },
    athletecalc(el, U) {
      build(el, U, "Athlete ECG and grey-zone helper", [["hr", "Resting heart rate (/min)", "e.g. 44"], ["qtc", "QTc (ms)", "e.g. 420"], ["wall", "Max LV wall thickness on echo (mm; 0 if not done)", "e.g. 13"], ["lvedd", "LV end-diastolic diameter (mm; 0 if not done)", "e.g. 57"]], [["female", "Female"], ["twi", "T-wave inversion in lateral/inferolateral leads"], ["st", "ST depression"], ["q", "Pathological Q waves"], ["lbbb", "Complete LBBB or QRS ≥ 140 ms"], ["wpw", "Ventricular pre-excitation"], ["brug", "Brugada type 1 pattern"], ["pvc", "≥ 2 PVCs on 10-s ECG"], ["mob2", "Mobitz II or complete heart block"], ["sym", "Exertional syncope, chest pain or family SCD < 50"], ["dd", "Abnormal diastolic function / LGE on MRI"]], (v, g) => {
        const hr = v("hr"), q = v("qtc"), w = v("wall"), d = v("lvedd"), L = [];
        if (!n(hr) || hr < 20 || hr > 200 || !n(q) || q < 250 || q > 700 || !n(w) || w < 0 || w > 40 || !n(d) || d < 0 || d > 90) return null;
        const ab = [];
        if (hr < 30) ab.push("HR < 30");
        if (q >= (g("female") ? 480 : 470)) ab.push("long QTc " + q);
        ["twi", "st", "q", "lbbb", "wpw", "brug", "pvc", "mob2"].forEach(k => { if (g(k)) ab.push({ twi: "lateral TWI", st: "ST depression", q: "Q waves", lbbb: "LBBB/QRS ≥ 140", wpw: "pre-excitation", brug: "Brugada type 1", pvc: "≥ 2 PVCs", mob2: "high-grade AV block" }[k]); });
        L.push(ab.length ? "ABNORMAL ECG findings (" + ab.join(", ") + ") — not explained by training: echo, MRI, Holter/exercise test, specialist." : "ECG findings consistent with training-related changes (international criteria)" + (hr < 60 ? "; sinus bradycardia " + hr + " normal in athletes." : "."));
        if (w > 0) {
          if (w <= 12) L.push("LV wall " + w + " mm: normal range.");
          else if (w <= 16) L.push("Grey zone (" + w + " mm): " + (d >= 55 && !g("dd") ? "large cavity (" + d + " mm) and normal diastolic function favour athlete's heart; consider detraining 2–3 months + repeat imaging." : "features favour HCM (small cavity and/or abnormal diastolic function/LGE) — MRI, genetics, specialist."));
          else L.push("LV wall " + w + " mm: exceeds physiological range — HCM likely.");
        }
        if (g("sym")) L.push("Symptoms/family history always need full cardiac evaluation regardless of ECG.");
        return L;
      });
    },
    sadscalc(el, U) {
      build(el, U, "Sudden death family screening helper", [["dage", "Age of deceased (years)", "e.g. 22"], ["rage", "Age of relative being screened (years)", "e.g. 16"]], [["fdr", "Relative is first-degree (parent, sibling, child)"], ["autopsy", "Expert cardiac autopsy done"], ["normal", "Autopsy: structurally normal heart (SADS)"], ["cm", "Autopsy: cardiomyopathy (HCM/ARVC/DCM)"], ["dna", "DNA/tissue retained (molecular autopsy possible)"], ["var", "Pathogenic variant found in deceased"], ["exert", "Death during exertion/swimming/emotion or loud noise"], ["sleep", "Death during sleep"], ["rsym", "Relative has syncope, palpitations or seizures"]], (v, g) => {
        const da = v("dage"), ra = v("rage"), L = [];
        if (!n(da) || da < 0 || da > 100 || !n(ra) || ra < 0 || ra > 100) return null;
        if (da < 50 && !g("autopsy")) L.push("Death under 50: comprehensive autopsy by cardiac pathologist + toxicology advised (ESC 2022).");
        if (g("dna") && !g("var")) L.push("Request molecular autopsy (post-mortem genetic testing) on retained DNA.");
        if (!g("fdr")) L.push("Screening mainly targets first-degree relatives; second-degree if a variant/diagnosis is found.");
        else {
          if (g("var")) L.push("Cascade genetic testing for the familial variant; clinical screening for carriers.");
          L.push("Screen relative (age " + ra + "): 12-lead ECG (+ high precordial leads), echo, exercise ECG, 24-h Holter" + (g("normal") ? "; consider ajmaline/flecainide challenge (Brugada) in adults, cardiac MRI if indicated." : g("cm") ? "; cardiac MRI; targeted cardiomyopathy surveillance." : "."));
          if (g("exert")) L.push("Exertional/swimming/emotional trigger: think CPVT, LQT1/2, HCM, ARVC, coronary anomaly.");
          if (g("sleep")) L.push("Death in sleep: think Brugada, LQT3.");
          if (ra < 18) L.push("Young relative: repeat screening every 1–3 years through adolescence (diseases emerge later).");
        }
        if (g("rsym")) L.push("Symptomatic relative: urgent cardiology review.");
        L.push("Refer to inherited cardiac conditions clinic; offer bereavement/psychological support.");
        return L;
      });
    },
    commotiocalc(el, U) {
      build(el, U, "Commotio cordis response", [["cpr", "Time from collapse to CPR (minutes)", "e.g. 1"], ["aed", "Time from collapse to first shock (minutes)", "e.g. 3"]], [["rosc", "Return of spontaneous circulation achieved"], ["trivial", "Low-energy/trivial blow"], ["tropo", "Raised troponin or wall-motion abnormality"], ["prot", "Wearing NOCSAE ND200 chest protector"], ["play", "Wants to return to sport"]], (v, g) => {
        const c = v("cpr"), a = v("aed"), L = [];
        if (!n(c) || c < 0 || c > 120 || !n(a) || a < 0 || a > 120) return null;
        L.push("Collapse → CPR " + c + " min, → shock " + a + " min: " + (a <= 3 ? "rapid defibrillation — best survival (> 50%)." : a <= 5 ? "survival falling (~10% per minute without defibrillation)." : "delayed defibrillation — poor prognosis; improve venue AED access."));
        if (c > 1) L.push("Bystander CPR delayed — train coaches/staff; emergency action plans.");
        if (g("rosc")) {
          L.push("Post-ROSC: post-cardiac arrest care (targeted temperature control, avoid hypotension/hypoxia); ECG, troponin, echo, cardiac MRI.");
          if (g("tropo")) L.push("Troponin/wall-motion abnormality: consider myocardial contusion or underlying disease.");
          if (g("trivial")) L.push("Trivial blow: investigate for channelopathy/cardiomyopathy (Holter, exercise test, genetics).");
          if (g("play")) L.push("Return to play: sports cardiology; usually possible if no underlying disease; ICD generally not needed; use ND200 chest protector" + (g("prot") ? " (already worn — protectors reduce but do not eliminate risk)." : "."));
        } else L.push("Continue ALS: CPR, shocks every 2 min, adrenaline/amiodarone per protocol.");
        return L;
      });
    }
  });
})();
