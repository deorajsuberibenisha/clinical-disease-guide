/* N-379 calculators: stuntcalc, livcalc, fmfcalc, episcalc, prscalc. Sources on each page (WHO stunting, WSES liver, EULAR FMF, episcleritis reviews, Robin sequence reviews). */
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
    stuntcalc(el, U) {
      build(el, U, "Stunting check", [["haz", "Length/height-for-age z-score", "e.g. -2.4"], ["whz", "Weight-for-height z-score", "e.g. -1"], ["mo", "Age (months)", "e.g. 18"]], [["bf", "Not exclusively breastfed under 6 months / poor diet diversity"], ["diarr", "Frequent diarrhoea or worms"], ["wash", "No safe water or toilet"], ["slow", "Slow growth velocity despite good diet"], ["dys", "Dysmorphic features or disproportion"], ["anaem", "Pale / anaemic"]], (v, g) => {
        const h = v("haz"), w = v("whz"), m = v("mo"), L = [];
        if (!n(h) || h < -8 || h > 6 || !n(w) || w < -8 || w > 6 || !n(m) || m < 0 || m > 228) return null;
        L.push(h < -3 ? "Severely stunted (HAZ " + h + ")." : h < -2 ? "Stunted (HAZ " + h + ")." : "Not stunted (HAZ " + h + ").");
        if (w < -3) L.push("Severe wasting (WHZ " + w + "): treat as SAM first.");
        else if (w < -2) L.push("Moderate wasting (WHZ " + w + "): supplementary feeding programme.");
        if (h < -2) {
          if (m < 24) L.push("Within first 1000 days: intensive feeding counselling — catch-up most possible now.");
          else L.push("Over 2 years: limited catch-up; prevent further faltering, school-age nutrition.");
          if (g("bf")) L.push(m < 6 ? "Support exclusive breastfeeding." : "Complementary feeding: ≥ 4 food groups, eggs/meat/pulses daily, adequate meal frequency.");
          if (g("diarr")) L.push("Deworm (albendazole from 12 months); zinc + ORS for diarrhoea.");
          if (g("wash")) L.push("WASH counselling: safe water, handwashing, latrine.");
          if (g("anaem")) L.push("Check Hb; iron if anaemic.");
          if (m >= 6) L.push("Vitamin A per national schedule.");
        }
        if (g("slow") || g("dys")) L.push("Red flags: investigate pathological short stature (TSH, coeliac, renal, karyotype in girls, skeletal survey/referral).");
        L.push("Growth monitoring " + (m < 24 ? "monthly." : "every 3 months."));
        return L;
      });
    },
    livcalc(el, U) {
      build(el, U, "Liver injury pathway", [["sbp", "Systolic BP (mmHg)", "e.g. 105"], ["grade", "AAST CT grade (1–6; 0 if no CT yet)", "e.g. 4"], ["day", "Days since injury", "e.g. 0"]], [["resp", "Transient/no response to resuscitation"], ["fast", "Free fluid on FAST"], ["blush", "Active contrast extravasation on CT"], ["perit", "Peritonitis or other laparotomy indication"], ["fever", "Fever, rising bilirubin or RUQ collection"], ["noae", "Angioembolisation not available"]], (v, g) => {
        const s = v("sbp"), gr = v("grade"), d = v("day"), L = [];
        if (!n(s) || s < 30 || s > 260 || !n(gr) || gr < 0 || gr > 6 || !n(d) || d < 0 || d > 120) return null;
        const unstable = s < 90 || g("resp");
        if (unstable) L.push(g("fast") ? "Unstable with free fluid: damage-control laparotomy — packing, Pringle, ligation; re-look 24–48 h; balanced transfusion, tranexamic acid." : "Unstable: resuscitate, FAST, look for other bleeding sources.");
        else if (g("perit")) L.push("Laparotomy indication present: operative management.");
        else if (gr === 0) L.push("Stable: contrast CT (arterial + portal phase).");
        else {
          L.push("Stable grade " + gr + ": non-operative management — monitored bed" + (gr >= 4 ? " (ICU/HDU)" : "") + ", serial Hb and exam, theatre available.");
          if (g("blush")) L.push(g("noae") ? "Active extravasation without angioembolisation: very close monitoring, theatre on standby, consider transfer." : "Active extravasation: angioembolisation (can be repeated).");
          if (gr >= 4) L.push("Grade IV–V: watch for bile leak/biloma — ultrasound/CT if fever, pain, rising bilirubin.");
        }
        if (g("fever") && d >= 2) L.push("Biliary complication/abscess: CT, percutaneous drainage; ERCP stent for bile leak.");
        L.push("Activity: avoid contact sport for weeks–months by grade.");
        return L;
      });
    },
    fmfcalc(el, U) {
      build(el, U, "FMF pattern and colchicine", [["age", "Age (years)", "e.g. 9"], ["att", "Attacks per month on treatment (0 if untreated)", "e.g. 0"], ["mg", "Current colchicine dose (mg/day; 0 if none)", "e.g. 0"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 100"]], [["fever", "Recurrent fever attacks lasting 12–72 h"], ["serosa", "Abdominal/chest pain or monoarthritis in attacks"], ["family", "Family history or relevant ancestry"], ["mefv", "Two MEFV mutations"], ["prot", "Proteinuria"]], (v, g) => {
        const a = v("age"), at = v("att"), mg = v("mg"), e = v("egfr"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(at) || at < 0 || at > 30 || !n(mg) || mg < 0 || mg > 4 || !n(e) || e < 1 || e > 200) return null;
        const pat = g("fever") && g("serosa");
        L.push(pat ? (g("mefv") || g("family") ? "Pattern strongly suggests FMF." : "Pattern consistent with FMF — MEFV testing; exclude other periodic fevers.") : "Typical pattern absent: consider other causes (PFAPA, infection, other autoinflammatory).");
        const max = a < 5 ? 0.5 : a <= 10 ? 1 : 2;
        if (pat || g("mefv")) {
          if (mg === 0) L.push("Start colchicine " + (a < 5 ? "≤ 0.5 mg/day" : a <= 10 ? "0.5–1 mg/day" : "1–2 mg/day") + " lifelong" + (e < 30 ? " — reduce dose (eGFR " + e + "), monitor toxicity." : "."));
          else if (at >= 1) L.push(mg < max ? "Attacks on " + mg + " mg: increase toward " + max + " mg/day (up to maximal tolerated)." : "≥ 1 attack/month on maximal dose: check adherence; if ≥ 6 months, colchicine-resistant — anti-IL-1 (anakinra/canakinumab).");
          else L.push("Attack-free on " + mg + " mg: continue; check SAA/CRP between attacks.");
        }
        if (g("prot")) L.push("Proteinuria: suspect AA amyloidosis — nephrology, maximal colchicine + biologics.");
        L.push("Monitor every 6 months: CRP/SAA, urine protein, CBC, LFT, creatinine.");
        return L;
      });
    },
    episcalc(el, U) {
      build(el, U, "Red eye: episcleritis or not?", [["pain", "Pain score 0–10", "e.g. 2"], ["va", "Visual acuity lines lost (0 if normal)", "e.g. 0"], ["ep", "Episodes in past year", "e.g. 1"]], [["sect", "Sectoral or nodular redness"], ["blanch", "Redness blanches with phenylephrine"], ["violet", "Violaceous/bluish hue"], ["dis", "Discharge"], ["photo", "Photophobia or irregular pupil"], ["sys", "Known RA, IBD, SLE or gout"]], (v, g) => {
        const p = v("pain"), va = v("va"), ep = v("ep"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(va) || va < 0 || va > 20 || !n(ep) || ep < 0 || ep > 50) return null;
        const flags = [p >= 6 ? "severe pain" : "", va > 0 ? "reduced vision" : "", g("violet") ? "violaceous hue" : "", g("photo") ? "photophobia/pupil change" : ""].filter(Boolean);
        if (flags.length) { L.push("Red flags (" + flags.join(", ") + "): not simple episcleritis — urgent ophthalmology (scleritis/uveitis)."); return L; }
        if (g("dis")) { L.push("Discharge: conjunctivitis more likely."); return L; }
        L.push("Likely episcleritis" + (g("blanch") ? " (blanches)." : g("sect") ? " — sectoral, mild." : "."));
        L.push("Cold artificial tears ≥ 4 times daily; oral ibuprofen if uncomfortable; expect resolution in 2–3 weeks.");
        if (ep >= 3 || g("sys")) L.push("Recurrent or systemic disease: screen (RF, ANA, urate, ESR/CRP) and treat underlying condition; ophthalmology review.");
        L.push("Return if pain worsens or vision changes.");
        return L;
      });
    },
    prscalc(el, U) {
      build(el, U, "Robin sequence airway step", [["spo2", "Lowest SpO₂ asleep (%)", "e.g. 88"], ["co2", "Capillary pCO₂ (kPa; 0 if not done)", "e.g. 6"], ["wt", "Weight gain (g/week)", "e.g. 120"]], [["prone", "Already nursed prone/side"], ["npa", "Already on nasopharyngeal airway or CPAP"], ["multi", "Other airway levels on endoscopy (laryngomalacia etc.)"], ["feed", "Feeding difficulty/choking"], ["eye", "High myopia or family history of Stickler"]], (v, g) => {
        const s = v("spo2"), c = v("co2"), w = v("wt"), L = [];
        if (!n(s) || s < 40 || s > 100 || !n(c) || c < 0 || c > 20 || !n(w) || w < -500 || w > 1000) return null;
        const obs = s < 92 || c > 6.5;
        if (!obs) L.push("No significant obstruction: continue monitoring, repeat sleep oximetry before discharge.");
        else if (!g("prone")) L.push("Obstruction (SpO₂ " + s + "%" + (c > 0 ? ", pCO₂ " + c : "") + "): prone/side positioning with continuous monitoring.");
        else if (!g("npa")) L.push("Persisting obstruction despite positioning: nasopharyngeal airway or CPAP.");
        else L.push(g("multi") ? "Failing NPA/CPAP with multilevel obstruction: tracheostomy referral." : "Failing NPA/CPAP: refer for mandibular distraction or tongue–lip adhesion.");
        if (w < 150 || g("feed")) L.push("Weight gain " + w + " g/week: NG/high-calorie feeds, speech/feeding therapy; poor gain may signal airway work.");
        if (g("eye")) L.push("Stickler likely: urgent ophthalmology (retinal detachment risk), hearing test, genetics.");
        else L.push("Genetic review; eye and hearing screening (Stickler commonest association).");
        L.push("Cleft palate repair around 9–12 months.");
        return L;
      });
    }
  });
})();
