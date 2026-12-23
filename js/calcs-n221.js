/* Calculators for batch N-221 (23 Dec 2026): volvcalc, tptcalc, drtbcalc, aincalc, rhtncalc.
   Sources as named on each page: WSES 2023; WHO TPT 2024; WHO DR-TB 2022/2025; AIN reviews; resistant HTN reviews. */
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

    volvcalc(el, U) {
      build(el, U, "Sigmoid volvulus pathway", [["lac", "Lactate (mmol/L)", "e.g. 1.8"], ["hr", "Heart rate (/min)", "e.g. 100"], ["sbp", "Systolic BP (mmHg)", "e.g. 110"]],
        [["perit", "Peritonism / guarding"], ["fever", "Fever"], ["ctisch", "CT: ischaemia / pneumatosis / free air"], ["dusky", "Dusky / black mucosa at endoscopy"], ["failed", "Endoscopic detorsion failed"], ["caecal", "CT shows caecal (not sigmoid) volvulus"], ["unfit", "Unfit for major surgery"], ["prior", "Previous episode(s)"]],
        (v, g) => {
          const l = v("lac"), h = v("hr"), s = v("sbp"), L = [];
          if ((!isNaN(l) && (l < 0 || l > 30)) || (!isNaN(h) && (h < 20 || h > 250)) || (!isNaN(s) && (s < 30 || s > 260))) return null;
          if (g("caecal")) return ["<b>Caecal volvulus: surgery (right hemicolectomy) — endoscopic detorsion not recommended.</b>"];
          const isch = g("perit") || g("ctisch") || g("dusky") || (!isNaN(l) && l > 4);
          const unstable = (!isNaN(s) && s < 90) || (!isNaN(h) && h > 120);
          if (isch || g("failed")) L.push("<b>Emergency laparotomy: sigmoid resection (Hartmann's if unstable/contaminated).</b>");
          else L.push("No ischaemia signs: endoscopic detorsion + flatus tube, after resuscitation.");
          if (unstable) L.push("<b>Haemodynamically unstable: resuscitate, senior surgeon/anaesthetist now.</b>");
          if (!isNaN(l) && l > 2 && l <= 4 && !isch) L.push("Lactate mildly raised: reassess closely; low threshold for CT/surgery.");
          if (!isch && !g("failed")) L.push(g("unfit") ? "Unfit: discuss repeated decompression or PEC; shared decision." : "<b>After detorsion: elective sigmoid colectomy during the same admission (high recurrence).</b>" + (g("prior") ? " Recurrent episode — strongly favour resection." : ""));
          return L;
        });
    },

    tptcalc(el, U) {
      build(el, U, "TB preventive treatment", [["age", "Age (years)", "e.g. 4"], ["wt", "Weight (kg)", "e.g. 16"]],
        [["sym", "Any TB symptom (cough, fever, night sweats, weight loss)"], ["cxr", "Abnormal CXR"], ["hiv", "Living with HIV"], ["contact", "Household contact of pulmonary TB"], ["mdr", "Index case MDR/RR-TB"], ["other", "Anti-TNF / dialysis / transplant / silicosis"], ["dtg", "On dolutegravir-based ART"], ["preg", "Pregnant"], ["liver", "Liver disease / heavy alcohol"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(w) && (w < 1 || w > 250))) return null;
          if (g("sym") || g("cxr")) return ["<b>Possible active TB: investigate (Xpert, CXR, clinical) — do not start TPT until excluded.</b>"];
          const elig = g("hiv") || g("contact") || g("other");
          if (!elig) return ["Not in a priority group ticked — TPT per national policy only."];
          if (g("contact") && g("mdr")) { L.push("<b>Contact of MDR/RR-TB: 6 months daily levofloxacin (6Lfx).</b>"); return L; }
          L.push("Eligible for TPT (after excluding active TB)." + ((g("hiv") || (!isNaN(a) && a < 5)) ? " TST/IGRA not required to start." : ""));
          if (!isNaN(a) && a < 2) L.push("Infant: 3HR (dispersible) or 6H with pyridoxine.");
          else if (!isNaN(a) && a < 13) L.push("Child: 3HR or 3HP (≥ 2 years) or 6H.");
          else L.push(g("preg") ? "Pregnancy: 6H with pyridoxine preferred (rifapentine data limited)." : "Options: 3HP (weekly ×12), 1HP (daily ×28), 3HR, 4R or 6H/9H.");
          if (g("dtg")) L.push("Dolutegravir: 3HP acceptable without DTG change; with rifampicin regimens give DTG 50 mg twice daily.");
          if (g("liver")) L.push("Hepatotoxicity risk: baseline and monthly LFTs; prefer rifamycin-short regimen with monitoring.");
          L.push("Give pyridoxine with isoniazid; monthly review for symptoms and adherence.");
          return L;
        });
    },

    drtbcalc(el, U) {
      build(el, U, "DR-TB regimen pathway", [["age", "Age (years)", "e.g. 32"], ["qtc", "Baseline QTc (ms)", "e.g. 440"], ["hb", "Haemoglobin (g/dL)", "e.g. 11"]],
        [["rr", "Rifampicin resistance detected"], ["fqr", "Fluoroquinolone resistance"], ["prior", "> 1 month prior bedaquiline/linezolid/pretomanid/delamanid"], ["preg", "Pregnant or breastfeeding"], ["extra", "Severe extrapulmonary TB (CNS, bone, miliary)"], ["neuro", "Significant peripheral/optic neuropathy"]],
        (v, g) => {
          const a = v("age"), q = v("qtc"), h = v("hb"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(q) && (q < 250 || q > 700)) || (!isNaN(h) && (h < 2 || h > 22))) return null;
          if (!g("rr")) return ["Tick rifampicin resistance to see DR-TB pathway (otherwise standard first-line TB treatment)."];
          const bpalm = !g("prior") && !g("preg") && !g("extra") && !(!isNaN(a) && a < 14);
          if (bpalm) L.push(g("fqr") ? "<b>Eligible: BPaL (bedaquiline, pretomanid, linezolid) 6 months — FQ-resistant, omit moxifloxacin.</b>" : "<b>Eligible: BPaLM (bedaquiline, pretomanid, linezolid, moxifloxacin) 6 months.</b>");
          else if (!g("fqr")) L.push("<b>BPaLM not suitable: 9-month all-oral bedaquiline-based regimen (FQ-susceptible) or newer 6-month options per programme.</b>");
          else L.push("<b>FQ-resistant and BPaL not suitable: longer individualised regimen — expert DR-TB panel.</b>");
          if (!isNaN(q)) L.push(q > 500 ? "<b>QTc &gt; 500 ms: correct electrolytes, expert review before QT-prolonging drugs.</b>" : q > 450 ? "QTc borderline: weekly ECG initially, monitor K⁺/Mg²⁺." : "QTc normal: ECG at 2 weeks and monthly.");
          if ((!isNaN(h) && h < 8) || g("neuro")) L.push("Linezolid caution (anaemia/neuropathy): close FBC/neurological monitoring, consider ethionamide-based variant.");
          L.push("Monthly smear and culture; DOT/VOT, nutrition support, contact tracing (levofloxacin TPT).");
          return L;
        });
    },

    aincalc(el, U) {
      build(el, U, "Acute interstitial nephritis assessment", [["cr", "Creatinine now (µmol/L)", "e.g. 220"], ["crb", "Baseline creatinine (µmol/L)", "e.g. 85"], ["days", "Days since culprit drug stopped", "e.g. 5"]],
        [["drug", "New PPI / NSAID / antibiotic / allopurinol in past weeks"], ["rash", "Rash"], ["fever", "Fever"], ["eos", "Blood eosinophilia"], ["pyuria", "Sterile pyuria / WBC casts"], ["stopped", "Culprit drug stopped"], ["improve", "Creatinine improving"], ["biopsy", "Biopsy-confirmed AIN"]],
        (v, g) => {
          const c = v("cr"), cb = v("crb"), d = v("days"), L = [];
          if ([c, cb].some(x => !isNaN(x) && (x < 10 || x > 3000)) || (!isNaN(d) && (d < 0 || d > 365))) return null;
          if (!isNaN(c) && !isNaN(cb)) { const r = c / cb; L.push(`Creatinine ${r.toFixed(1)}× baseline${r >= 3 ? " (AKI stage 3)" : r >= 2 ? " (AKI stage 2)" : r >= 1.5 ? " (AKI stage 1)" : ""}.`); }
          const pts = ["drug", "rash", "fever", "eos", "pyuria"].filter(g).length;
          if (!pts && !g("biopsy")) return L.length ? L.concat(["Tick features to assess AIN likelihood."]) : ["Enter creatinine or tick features."];
          L.push(g("biopsy") ? "<b>AIN confirmed.</b>" : pts >= 3 ? "<b>AIN likely</b> — consider biopsy." : g("drug") ? "AIN possible — review drugs, urine microscopy." : "AIN less likely — look for other AKI causes.");
          if (g("drug") && !g("stopped")) L.push("<b>Stop the suspected culprit drug now; record allergy.</b>");
          if (g("stopped") && !g("improve") && !isNaN(d) && d >= 3) L.push("<b>No improvement ≥ 3–5 days after stopping: prednisolone ~1 mg/kg (max 60 mg) tapered over 4–8 weeks, ideally after biopsy.</b>");
          else if (g("stopped") && g("improve")) L.push("Improving after withdrawal: steroids usually unnecessary; monitor creatinine.");
          return L;
        });
    },

    rhtncalc(el, U) {
      build(el, U, "Resistant hypertension checklist", [["sbp", "Clinic systolic BP (mmHg)", "e.g. 158"], ["hsbp", "Home/ABPM daytime systolic (mmHg)", "e.g. 148"], ["n", "Number of BP drugs at full dose", "e.g. 3"], ["k", "Potassium (mmol/L)", "e.g. 4.1"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 60"]],
        [["diur", "Regimen includes a diuretic"], ["adh", "Adherence confirmed"], ["salt", "High salt / alcohol intake"], ["nsaid", "NSAID / steroid / OCP / decongestant"], ["osa", "Snoring / daytime sleepiness (OSA?)"], ["arr", "Aldosterone/renin ratio done"]],
        (v, g) => {
          const s = v("sbp"), hs = v("hsbp"), n = v("n"), k = v("k"), e = v("egfr"), L = [];
          if ((!isNaN(s) && (s < 70 || s > 300)) || (!isNaN(hs) && (hs < 70 || hs > 300)) || (!isNaN(n) && (n < 0 || n > 10)) || (!isNaN(k) && (k < 1.5 || k > 9)) || (!isNaN(e) && (e < 1 || e > 200))) return null;
          if (isNaN(n)) return ["Enter number of drugs and BP readings."];
          if (!isNaN(hs) && hs < 135) { L.push("<b>Home/ABPM controlled: white-coat effect — pseudo-resistance, do not escalate.</b>"); return L; }
          const res = n >= 3 && g("diur") && ((!isNaN(hs) && hs >= 135) || (isNaN(hs) && !isNaN(s) && s >= 140));
          if (n >= 5 && res) L.push("<b>Refractory hypertension (≥ 5 drugs) — specialist referral.</b>");
          else if (res) L.push("<b>Meets resistant hypertension definition.</b>");
          else if (n >= 3 && !g("diur")) L.push("Not truly resistant until a diuretic is included — add thiazide-like diuretic (loop if eGFR &lt; 30).");
          else L.push("Fewer than 3 drugs: optimise standard triple therapy (ACEi/ARB + CCB + diuretic).");
          if (isNaN(hs)) L.push("Confirm with home BP or ABPM.");
          if (!g("adh")) L.push("Check adherence (commonest cause of pseudo-resistance).");
          if (g("salt")) L.push("Salt &lt; 5 g/day, reduce alcohol.");
          if (g("nsaid")) L.push("Stop/reduce interfering drugs.");
          if (g("osa")) L.push("Screen for OSA (STOP-Bang, sleep study).");
          if (!g("arr") || (!isNaN(k) && k < 3.5)) L.push("Screen for primary aldosteronism (aldosterone/renin ratio)" + (!isNaN(k) && k < 3.5 ? " — hypokalaemia increases likelihood" : "") + ".");
          if (res) { if (!isNaN(k) && k > 4.5) L.push("K⁺ &gt; 4.5: spironolactone risky — consider alpha-blocker/beta-blocker, specialist."); else if (!isNaN(e) && e < 45) L.push("eGFR &lt; 45: spironolactone with caution and close K⁺ monitoring."); else L.push("<b>Add spironolactone 25 mg (→ 50 mg); check K⁺/creatinine at 1–2 weeks.</b>"); }
          return L;
        });
    }
  });
})();
