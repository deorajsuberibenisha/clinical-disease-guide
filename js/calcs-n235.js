/* N-235 calculators: ihgcalc, tpcalc, schcalc, fallcalc, noctcalc. Sources on each page: ADA 2025 hospital; pregnancy thrombocytopenia guidelines; BMJ/ETA subclinical hypothyroidism; World Falls Guidelines 2022; ICS nocturia 2019. */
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
    ihgcalc(el, U) {
      build(el, U, "Inpatient insulin starting regimen", [["wt", "Weight (kg)", "e.g. 70"], ["glu", "Current glucose (mmol/L)", "e.g. 14"]], [["eat", "Eating regular meals"], ["old", "Age > 65 or eGFR < 45 or frail"], ["t1", "Type 1 diabetes"], ["ster", "On morning prednisolone"], ["ket", "Ketones ≥ 1.5 or very unwell"]], (v, g) => {
        const w = v("wt"), gl = v("glu"), L = [];
        if (!n(w) || w < 25 || w > 300 || !n(gl) || gl < 0.5 || gl > 80) return null;
        if (gl < 4) { L.push("Glucose " + gl + " < 4: HYPOGLYCAEMIA — 15–20 g fast carbohydrate (or IV glucose/IM glucagon), recheck in 15 min, review insulin."); return L; }
        if (g("ket") || gl > 30) L.push("Check ketones/osmolality: exclude DKA/HHS — use DKA/HHS protocol if present.");
        if (gl < 10 && !g("t1")) { L.push("Glucose " + gl + ": within/near target (7.8–10) — monitor; start insulin if ≥ 10 twice in 24 h."); return L; }
        const k = g("old") ? 0.25 : 0.4, tdd = Math.round(w * k);
        if (g("eat")) L.push("Basal-bolus: total daily dose ≈ " + tdd + " units (" + k + " U/kg) — basal " + Math.round(tdd / 2) + " units once daily + prandial " + Math.round(tdd / 6) + " units with each meal, plus correction doses.");
        else L.push("Not eating: basal " + Math.round(tdd / 2) + " units once daily + correction insulin 4–6-hourly (or VRIII if persistently high/NPO T1DM).");
        if (g("t1")) L.push("Type 1: never stop basal insulin (continue with VRIII if NPO).");
        if (g("ster")) L.push("Steroid: add morning NPH ≈ " + Math.round(w * 0.1) + " units per 10 mg prednisolone (0.1 U/kg per 10 mg, max 0.4 U/kg) — taper with steroid.");
        L.push("Target 7.8–10 mmol/L; check glucose before meals and bedtime; avoid sliding scale alone.");
        return L;
      });
    },
    tpcalc(el, U) {
      build(el, U, "Thrombocytopenia in pregnancy", [["plt", "Platelets (×10⁹/L)", "e.g. 95"], ["ga", "Gestation (weeks)", "e.g. 34"]], [["htn", "Hypertension or proteinuria"], ["lft", "Raised ALT or LDH / RUQ pain"], ["maha", "Fragmented red cells / haemolysis / neuro or renal signs"], ["prior", "Known ITP or low platelets before pregnancy"], ["bleed", "Bleeding"], ["clump", "Clumping on film"]], (v, g) => {
        const p = v("plt"), ga = v("ga"), L = [];
        if (!n(p) || p < 0 || p > 1500 || !n(ga) || ga < 0 || ga > 45) return null;
        if (p >= 150) { L.push("Platelets " + p + ": normal."); return L; }
        if (g("clump")) { L.push("Clumping: pseudothrombocytopenia likely — repeat in citrate tube."); return L; }
        if (g("maha")) L.push("MAHA features: TTP/aHUS — URGENT haematology, ADAMTS13, plasma exchange.");
        if ((g("htn") || g("lft")) && ga >= 20) L.push("Pre-eclampsia/HELLP likely — stabilise BP, magnesium, plan delivery.");
        if (!g("maha") && !g("htn") && !g("lft")) {
          if (p >= 70 && ga >= 20 && !g("prior")) L.push("Platelets " + p + ", late, no other features: gestational thrombocytopenia likely — recheck FBC each 2–4 weeks.");
          else L.push("Platelets " + p + (g("prior") ? " with prior low platelets" : ga < 20 ? " early in pregnancy" : "") + ": possible ITP — film, HIV/HCV, B12/folate, APS; haematology.");
        }
        if (p < 30 || g("bleed")) L.push("Platelets < 30 or bleeding: treat (ITP — prednisolone 10–20 mg or IVIG 1 g/kg).");
        L.push(p >= 80 ? "Neuraxial anaesthesia acceptable if stable and coagulation normal." : p >= 70 ? "Neuraxial: usually acceptable (≥ 70) if stable — anaesthetist review." : p >= 50 ? "Neuraxial: case-by-case (50–70); delivery threshold ≥ 50 met." : "Below 50: avoid neuraxial; raise platelets for delivery (target ≥ 50).");
        if (g("prior")) L.push("Maternal ITP: neonatal platelet count at birth and days 2–5; avoid scalp electrodes/FBS.");
        return L;
      });
    },
    schcalc(el, U) {
      build(el, U, "Subclinical hypothyroidism", [["tsh", "TSH (mIU/L)", "e.g. 8.5"], ["ft4", "Free T4 (pmol/L)", "e.g. 13"], ["ft4l", "Free T4 lower limit (pmol/L)", "e.g. 10"], ["age", "Age (years)", "e.g. 50"]], [["rep", "Raised on repeat test ≥ 2–3 months apart"], ["tpo", "TPO antibodies positive"], ["preg", "Pregnant or planning pregnancy"], ["symp", "Hypothyroid symptoms"], ["ill", "Recent acute illness/thyroiditis"]], (v, g) => {
        const t = v("tsh"), f = v("ft4"), fl = v("ft4l"), a = v("age"), L = [];
        if (!n(t) || t < 0 || t > 500 || !n(f) || f < 0 || f > 150 || !n(fl) || fl <= 0 || fl > 50 || !n(a) || a < 12 || a > 110) return null;
        if (f < fl) { L.push("FT4 below range: overt hypothyroidism — levothyroxine."); return L; }
        if (t <= 4.5 && !g("preg")) { L.push("TSH " + t + ": not raised for non-pregnant adult."); return L; }
        if (g("preg")) {
          if (t > 10) L.push("Pregnancy, TSH " + t + " > 10: treat — levothyroxine 50 µg, TSH every 4 weeks.");
          else if (t > 4) L.push("Pregnancy, TSH " + t + " > 4: treat (ATA 2017) — levothyroxine 25–50 µg.");
          else if (t > 2.5 && g("tpo")) L.push("Pregnancy, TSH " + t + " > 2.5 with TPO+: consider levothyroxine 25–50 µg.");
          else L.push("Pregnancy, TSH " + t + ": monitor each trimester (use local trimester ranges).");
          return L;
        }
        if (g("ill") || !g("rep")) L.push("Repeat TSH + FT4 (and TPO) in 2–3 months before deciding" + (g("ill") ? " — recent illness/thyroiditis may cause a transient rise." : "."));
        if (g("rep")) {
          if (t >= 10 && a < 70) L.push("Persistent TSH ≥ 10, age < 70: consider levothyroxine 25–50 µg; TSH at 6–8 weeks.");
          else if (t >= 10) L.push("Age ≥ 70, TSH " + t + ": treat only if > 10–20 with symptoms; start 25 µg; avoid overtreatment.");
          else if (g("symp") && a < 65) L.push("TSH < 10, symptomatic, younger: optional 3–6-month trial — stop if no benefit (BMJ 2019 advises against routine treatment).");
          else L.push("TSH 4.5–10: do not treat (BMJ 2019/TRUST) — recheck TSH every 6–12 months.");
        }
        if (g("tpo")) L.push("TPO+: higher progression risk (~4%/year) — yearly TSH.");
        return L;
      });
    },
    fallcalc(el, U) {
      build(el, U, "Falls risk stratification (WFG 2022)", [["tug", "Timed Up and Go (seconds) if done", "e.g. 16"], ["gs", "Gait speed (m/s) if done", "e.g. 0.7"], ["drugs", "Number of fall-risk drugs", "e.g. 2"]], [["fell", "Fall in last 12 months"], ["inj", "Fall with injury"], ["two", "≥ 2 falls in last year"], ["frail", "Frailty"], ["lie", "Unable to get up / long lie"], ["sync", "Suspected syncope"], ["fear", "Fear of falling / unsteadiness"], ["ortho", "Orthostatic BP drop"]], (v, g) => {
        const t = v("tug"), s = v("gs"), d = v("drugs"), L = [];
        if ((n(t) && (t < 3 || t > 300)) || (n(s) && (s < 0.05 || s > 3)) || (n(d) && (d < 0 || d > 30))) return null;
        const high = g("inj") || g("two") || g("frail") || g("lie") || g("sync");
        const gait = (n(t) && t >= 15) || (n(s) && s <= 0.8);
        if (high) L.push("HIGH risk: multifactorial falls assessment and individualised interventions (medication review, orthostatic BP, vision, feet, cognition, continence, home hazards, osteoporosis).");
        else if ((g("fell") || g("fear")) && gait) L.push("INTERMEDIATE risk (gait/balance impaired): strength and balance exercise ≥ 3 h/week (Otago, tai chi), education.");
        else if (g("fell") || g("fear")) L.push("Fall/concern with normal gait: LOW risk — education, exercise for general health; reassess yearly.");
        else L.push(gait ? "No falls but impaired gait: advise strength and balance exercise; reassess." : "LOW risk: education; ask about falls yearly.");
        if (g("sync")) L.push("Suspected syncope: ECG, lying/standing BP, cardiology assessment.");
        if (g("ortho")) L.push("Orthostatic hypotension: review antihypertensives/diuretics, hydration, slow rising.");
        if (n(d) && d >= 1) L.push(d + " fall-risk drug(s): deprescribe using STOPPFall (sedatives, antipsychotics, antidepressants, opioids, anticholinergics).");
        if (g("inj") || g("frail")) L.push("Assess fracture risk (FRAX) and treat osteoporosis.");
        return L;
      });
    },
    noctcalc(el, U) {
      build(el, U, "Bladder diary interpretation", [["nv", "Night-time voided volume (mL, incl. first morning void)", "e.g. 900"], ["tv", "Total 24-h voided volume (mL)", "e.g. 2000"], ["wt", "Weight (kg)", "e.g. 65"], ["age", "Age (years)", "e.g. 72"], ["mvv", "Maximum single voided volume (mL)", "e.g. 300"], ["nn", "Night voids per night", "e.g. 3"]], [["oed", "Ankle oedema / heart failure"], ["osa", "Snoring/apnoea"], ["low", "Low sodium or heart failure (desmopressin caution)"]], (v, g) => {
        const nv = v("nv"), tv = v("tv"), w = v("wt"), a = v("age"), m = v("mvv"), nn = v("nn"), L = [];
        if (!n(nv) || !n(tv) || nv < 0 || tv <= 0 || nv > tv || tv > 20000 || !n(w) || w < 20 || w > 300 || !n(a) || a < 16 || a > 110 || (n(m) && (m < 10 || m > 2000)) || (n(nn) && (nn < 0 || nn > 20))) return null;
        const npi = nv / tv, cut = a > 65 ? 0.33 : 0.2, glob = tv / w;
        L.push("NPI " + npi.toFixed(2) + " (cut-off " + cut + "); 24-h output " + glob.toFixed(0) + " mL/kg.");
        if (glob > 40) L.push("Global polyuria (> 40 mL/kg): glucose/HbA1c, calcium, sodium, osmolality — DM, DI, polydipsia, diuretics.");
        if (npi > cut) L.push("Nocturnal polyuria: reduce evening fluid/caffeine/alcohol; morning diuretics; leg elevation/stockings" + (g("oed") ? " (oedema present — assess HF)" : "") + "; check for OSA.");
        if (n(m) && n(nn) && nv / Math.max(1, nn + 1) < 200 && m < 250) L.push("Small voided volumes: reduced bladder capacity — OAB, BPH/outlet obstruction, UTI; PVR and urinalysis.");
        if (g("osa")) L.push("Snoring/apnoea: STOP-BANG, sleep study — CPAP reduces nocturia.");
        if (npi > cut && glob <= 40) L.push(g("low") || a > 65 ? "Desmopressin: high hyponatraemia risk — " + (g("low") ? "avoid." : "only low dose with sodium at baseline, day 3–7 and 1 month.") : "If behavioural measures fail: low-dose desmopressin with sodium monitoring.");
        return L;
      });
    }
  });
})();
