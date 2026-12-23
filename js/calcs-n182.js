/* Calculators for batch N-182 (23 Dec 2026): svtcalc, bradycheck, ascalc, mrcalc, hcmcalc.
   Sources as named on each page: 2019 ESC SVT; 2021 ESC pacing; 2021 ESC/EACTS VHD; 2023 ESC cardiomyopathies. */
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

    svtcalc(el, U) {
      build(el, U, "Regular narrow-complex tachycardia — next step", [["hr", "Heart rate (/min)", "e.g. 190"]],
        [["unst", "Shock, syncope, ischaemic chest pain or heart failure"], ["wide", "QRS ≥ 120 ms"], ["irreg", "Irregular rhythm"], ["vag", "Modified Valsalva tried, failed"], ["aden", "Adenosine up to 18 mg failed"], ["asth", "Asthma / severe COPD"], ["prex", "Pre-excitation (delta wave) on resting ECG"], ["preg", "Pregnant"]],
        (v, g) => {
          const h = v("hr"), L = [];
          if (!isNaN(h) && (h < 20 || h > 350)) return null;
          if (!isNaN(h) && h < 120) return [`HR ${h}: not a typical SVT rate — consider sinus tachycardia/other.`];
          if (g("unst")) return ["<b>Unstable: synchronised DC cardioversion</b> (sedation if conscious)."];
          if (g("irreg")) { L.push("Irregular: likely AF/flutter with variable block or MAT — not SVT pathway."); if (g("prex")) L.push("<b>Pre-excited AF: avoid AV-nodal blockers</b> — procainamide/ibutilide or cardioversion."); return L; }
          if (g("wide")) { L.push("<b>Wide-complex: treat as VT unless certain</b>; adenosine only if no pre-excitation on resting ECG."); return L; }
          if (!g("vag")) L.push("Step 1: record 12-lead ECG; <b>modified Valsalva</b> (strain 15 s, then supine with legs raised).");
          else if (!g("aden")) L.push(g("asth") ? "Step 2 (asthma): avoid adenosine — <b>IV verapamil</b> (or diltiazem/beta-blocker)." : "Step 2: <b>adenosine 6 mg rapid IV + flush</b>, then 12 mg, 18 mg (warn about transient chest discomfort).");
          else L.push("Step 3: IV verapamil/diltiazem or beta-blocker; if fails, synchronised cardioversion.");
          if (g("preg")) L.push("Pregnancy: vagal manoeuvres and adenosine are acceptable first-line.");
          L.push("After conversion: ECG for pre-excitation; refer recurrent SVT for ablation.");
          return L;
        });
    },

    bradycheck(el, U) {
      build(el, U, "Bradycardia assessment", [["hr", "Heart rate (/min)", "e.g. 38"], ["k", "Potassium (mmol/L)", "e.g. 5.0"]],
        [["adv", "Shock, syncope, ischaemia or heart failure"], ["m2", "Mobitz II / 2:1 / high-grade AV block"], ["chb", "Complete heart block"], ["pause", "Pauses &gt; 3 s"], ["drug", "On beta-blocker / CCB / digoxin / amiodarone"], ["imi", "Acute inferior MI"], ["hypo", "Hypothyroid / hypothermia"], ["ath", "Asymptomatic athlete / asleep"]],
        (v, g) => {
          const h = v("hr"), k = v("k"), L = [];
          if ((!isNaN(h) && (h < 5 || h > 200)) || (!isNaN(k) && (k < 1 || k > 10))) return null;
          if (g("adv")) L.push("<b>Adverse features: atropine 500 µg IV (repeat to 3 mg)</b>; if ineffective — adrenaline 2–10 µg/min or isoprenaline, transcutaneous pacing; call cardiology.");
          if (g("m2") || g("chb") || g("pause")) L.push("<b>Risk of asystole</b>: monitored bed, pads on; plan temporary/permanent pacing.");
          if (!isNaN(k) && k >= 6) L.push(`K⁺ ${k}: hyperkalaemia — calcium gluconate, insulin–dextrose.`);
          if (g("drug")) L.push("Review/stop rate-slowing drugs; consider digoxin level, glucagon/calcium for overdose.");
          if (g("imi")) L.push("Inferior MI: AV-nodal block often transient — reperfusion, atropine, temporary pacing if needed.");
          if (g("hypo")) L.push("Treat hypothyroidism/rewarm.");
          if ((g("m2") || g("chb")) && !g("drug") && !(k >= 6) && !g("imi") && !g("hypo")) L.push("No reversible cause: <b>permanent pacemaker indicated</b> (2021 ESC).");
          if (g("ath") && !g("adv") && !g("m2") && !g("chb")) L.push("Likely physiological bradycardia.");
          if (!L.length) L.push(isNaN(h) ? "Enter HR and tick findings." : `HR ${h}: no adverse features ticked — ECG, look for cause, monitor.`);
          return L;
        });
    },

    ascalc(el, U) {
      build(el, U, "Aortic stenosis severity", [["vmax", "Peak velocity Vmax (m/s)", "e.g. 4.3"], ["mg", "Mean gradient (mmHg)", "e.g. 45"], ["ava", "Valve area (cm²)", "e.g. 0.8"], ["ef", "LVEF (%)", "e.g. 60"], ["age", "Age (years)", "e.g. 78"]],
        [["sym", "Symptoms (dyspnoea, angina, syncope)"], ["ex", "Abnormal exercise test"]],
        (v, g) => {
          const vm = v("vmax"), m = v("mg"), a = v("ava"), e = v("ef"), ag = v("age"), L = [];
          if ((!isNaN(vm) && (vm < 0.5 || vm > 8)) || (!isNaN(m) && (m < 0 || m > 150)) || (!isNaN(a) && (a < 0.1 || a > 6)) || (!isNaN(e) && (e < 5 || e > 85)) || (!isNaN(ag) && (ag < 10 || ag > 110))) return null;
          if (isNaN(vm) && isNaN(m) && isNaN(a)) return ["Enter echo values."];
          const sev = (vm >= 4 || m >= 40) ? "severe" : (!isNaN(a) && a <= 1 && (vm < 4 || m < 40)) ? "discordant (AVA severe, gradient not) — assess flow: low-flow low-gradient?" : (vm >= 3 || m >= 20) ? "moderate" : "mild";
          L.push(`Severity: <b>${sev}</b>${vm >= 5 ? " (very severe)" : ""}.`);
          if (sev === "severe") {
            if (g("sym")) L.push("<b>Symptomatic severe AS: valve replacement</b> — Heart Team.");
            else if ((!isNaN(e) && e < 50) || g("ex") || vm >= 5) L.push("Asymptomatic but LVEF &lt; 50%, abnormal exercise test or very severe: intervention should be considered.");
            else L.push("Asymptomatic severe: exercise test, BNP, review every 6 months.");
            if (!isNaN(ag)) L.push(ag >= 75 ? "Age ≥ 75: TAVI generally favoured if anatomy suitable." : ag < 65 ? "Age &lt; 65: SAVR generally favoured." : "Age 65–74: SAVR or TAVI by Heart Team.");
          } else if (/discordant/.test(sev)) L.push("Dobutamine stress echo (if LVEF low) or CT calcium score.");
          else L.push(sev === "moderate" ? "Echo yearly; review symptoms." : "Echo every 2–3 years.");
          return L;
        });
    },

    mrcalc(el, U) {
      build(el, U, "Mitral regurgitation severity and indication", [["eroa", "EROA (mm²)", "e.g. 45"], ["rvol", "Regurgitant volume (mL)", "e.g. 65"], ["lvesd", "LVESD (mm)", "e.g. 38"], ["ef", "LVEF (%)", "e.g. 62"], ["spap", "SPAP (mmHg)", "e.g. 35"]],
        [["sec", "Secondary (functional) MR"], ["sym", "Symptomatic"], ["af", "AF secondary to MR"], ["acute", "Acute onset / papillary muscle rupture"]],
        (v, g) => {
          const er = v("eroa"), rv = v("rvol"), d = v("lvesd"), e = v("ef"), sp = v("spap"), L = [];
          if ((!isNaN(er) && (er < 0 || er > 200)) || (!isNaN(rv) && (rv < 0 || rv > 250)) || (!isNaN(d) && (d < 10 || d > 90)) || (!isNaN(e) && (e < 5 || e > 85)) || (!isNaN(sp) && (sp < 10 || sp > 130))) return null;
          if (g("acute")) return ["<b>Acute severe MR: emergency</b> — diuretics, vasodilators, IABP; urgent surgery."];
          if (isNaN(er) && isNaN(rv)) return ["Enter EROA or regurgitant volume."];
          const thr = g("sec") ? 30 : 40;
          const severe = (er >= thr) || (rv >= 60);
          L.push(`MR: <b>${severe ? "severe" : "not severe by quantitative criteria"}</b>${g("sec") ? " (secondary; ≥ 30 mm² if elliptical orifice)" : ""}.`);
          if (severe && !g("sec")) {
            if (g("sym")) L.push("<b>Symptomatic primary severe MR: surgery (repair preferred).</b>");
            else if ((!isNaN(d) && d >= 40) || (!isNaN(e) && e <= 60)) L.push("<b>LV dysfunction (LVESD ≥ 40 mm and/or LVEF ≤ 60%): surgery indicated.</b>");
            else if (g("af") || (!isNaN(sp) && sp > 50)) L.push("AF or SPAP &gt; 50 mmHg: surgery should be considered (repair).");
            else L.push("Asymptomatic, preserved LV: echo every 6–12 months; early repair at experienced centre may be considered.");
          }
          if (severe && g("sec")) L.push(g("sym") ? "Symptomatic despite GDMT ± CRT: valve surgery or TEER (Heart Team)." : "Optimise GDMT (ARNI/ACEi, BB, MRA, SGLT2i) and CRT if indicated.");
          if (g("af")) L.push("AF: anticoagulate.");
          return L;
        });
    },

    hcmcalc(el, U) {
      build(el, U, "HCM summary tool", [["wt", "Max LV wall thickness (mm)", "e.g. 22"], ["lvot", "LVOT gradient (mmHg, rest or provoked)", "e.g. 60"], ["scd", "HCM Risk-SCD 5-year (%)", "e.g. 4.5"]],
        [["arr", "Previous cardiac arrest / sustained VT"], ["rel", "First-degree relative of HCM patient"], ["sym", "Symptoms despite beta-blocker/verapamil"], ["af", "Atrial fibrillation"], ["nsvt", "NSVT on Holter"], ["syn", "Unexplained syncope"], ["fh", "Family history of sudden cardiac death"]],
        (v, g) => {
          const w = v("wt"), l = v("lvot"), s = v("scd"), L = [];
          if ((!isNaN(w) && (w < 5 || w > 60)) || (!isNaN(l) && (l < 0 || l > 250)) || (!isNaN(s) && (s < 0 || s > 100))) return null;
          if (!isNaN(w)) { const cut = g("rel") ? 13 : 15; L.push(w >= cut ? `Wall ${w} mm: meets HCM threshold (≥ ${cut} mm${g("rel") ? " in relatives" : ""}) if unexplained.` : `Wall ${w} mm: below HCM threshold.`); }
          if (!isNaN(l)) L.push(l >= 50 ? `LVOT ${l}: obstructive — beta-blocker; mavacamten if still symptomatic; septal reduction if refractory.` : l >= 30 ? `LVOT ${l}: obstruction present (≥ 30); provoke/exercise to assess.` : `LVOT ${l}: non-obstructive.`);
          if (g("sym") && l >= 30) L.push("Symptomatic on first-line: mavacamten (IIa) or disopyramide; septal myectomy/alcohol ablation if gradient ≥ 50.");
          if (g("arr")) L.push("<b>Secondary prevention ICD.</b>");
          else if (!isNaN(s)) L.push(s >= 6 ? `Risk-SCD ${s}%: <b>ICD should be considered</b>.` : s >= 4 ? `Risk-SCD ${s}%: ICD may be considered (shared decision).` : `Risk-SCD ${s}%: ICD generally not indicated.`);
          else if (g("nsvt") || g("syn") || g("fh")) L.push("Risk factors present: calculate HCM Risk-SCD.");
          if (g("af")) L.push("AF: anticoagulate regardless of CHA₂DS₂-VASc.");
          L.push("Avoid dehydration and vasodilators; screen first-degree relatives.");
          return L;
        });
    }
  });
})();
