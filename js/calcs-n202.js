/* Calculators for batch N-202 (23 Dec 2026): promcalc, swanseacalc, vbaccalc, mascalc, ttncalc.
   Sources as named on each page: NICE NG25 / NG207; Swansea criteria; RCOG GTG 45; NRP/ANZCOR MAS; TTN reviews. */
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

    promcalc(el, U) {
      build(el, U, "Prelabour rupture of membranes plan", [["ga", "Gestation (completed weeks)", "e.g. 31"], ["hrs", "Hours since rupture", "e.g. 10"], ["t", "Maternal temperature (°C)", "e.g. 37.2"], ["hr", "Maternal pulse (bpm)", "e.g. 90"], ["fhr", "Fetal heart rate baseline (bpm)", "e.g. 145"]],
        [["gbs", "GBS positive (or previous GBS baby)"], ["tender", "Uterine tenderness / offensive liquor"], ["lab", "In established labour"], ["ster", "Corticosteroids already given"]],
        (v, g) => {
          const ga = v("ga"), h = v("hrs"), t = v("t"), hr = v("hr"), f = v("fhr"), L = [];
          if ((!isNaN(ga) && (ga < 20 || ga > 43)) || (!isNaN(h) && (h < 0 || h > 2000)) || (!isNaN(t) && (t < 34 || t > 42)) || (!isNaN(hr) && (hr < 30 || hr > 200)) || (!isNaN(f) && (f < 50 || f > 220))) return null;
          const chorio = (!isNaN(t) && t >= 38) && ((!isNaN(hr) && hr > 100) || (!isNaN(f) && f > 160) || g("tender"));
          if (chorio || (g("tender") && !isNaN(t) && t >= 37.8)) L.push("<b>Suspected chorioamnionitis: IV broad-spectrum antibiotics (e.g. ampicillin + gentamicin ± metronidazole) and expedite birth.</b>");
          if (isNaN(ga)) { L.push("Enter gestation."); return L; }
          if (ga >= 37) {
            L.push("Term PROM: offer induction now, or expectant management up to 24 h" + (!isNaN(h) && h >= 24 ? " — <b>&gt; 24 h: induce</b>." : "."));
            if (g("gbs")) L.push("GBS: intrapartum IV penicillin; induce promptly.");
          } else {
            if (!g("lab")) L.push("<b>PPROM: erythromycin 250 mg orally qds for 10 days (or until labour)</b>; not co-amoxiclav.");
            if (ga >= 24 && ga < 35 && !g("ster")) L.push("Antenatal corticosteroids (24–34+6 weeks).");
            if (ga < 32 && g("lab")) L.push("Birth imminent: magnesium sulfate for fetal neuroprotection (&lt; 30–32 weeks).");
            if (ga < 24) L.push("Before 24 weeks: senior counselling (pulmonary hypoplasia, prognosis).");
            if (!chorio) L.push(ga >= 34 ? "34–37 weeks: expectant management to 37 weeks is reasonable if no infection; discuss induction." : "Expectant management with 4–8-hourly observations, CTG, infection markers.");
          }
          L.push("Avoid digital vaginal examination unless in labour.");
          return L;
        });
    },

    swanseacalc(el, U) {
      build(el, U, "Swansea criteria for AFLP", [],
        [["vom", "Vomiting"], ["pain", "Abdominal pain"], ["poly", "Polydipsia/polyuria"], ["enc", "Encephalopathy"], ["bili", "Bilirubin &gt; 14 µmol/L"], ["hypo", "Glucose &lt; 4 mmol/L"], ["urate", "Urate &gt; 340 µmol/L"], ["wbc", "WBC &gt; 11 × 10⁹/L"], ["us", "Ascites or bright liver on US"], ["alt", "AST/ALT &gt; 42 IU/L"], ["amm", "Ammonia &gt; 47 µmol/L"], ["cr", "Creatinine &gt; 150 µmol/L"], ["pt", "PT &gt; 14 s or APTT &gt; 34 s"], ["bx", "Microvesicular steatosis on biopsy"], ["other", "Another cause identified (viral hepatitis, etc.)"]],
        (v, g) => {
          const ks = ["vom", "pain", "poly", "enc", "bili", "hypo", "urate", "wbc", "us", "alt", "amm", "cr", "pt", "bx"];
          const n = ks.filter(g).length, L = [];
          if (!n) { L.push("Tick findings (14 criteria)."); return L; }
          L.push(`<b>${n}/14 Swansea criteria.</b>`);
          if (g("other")) L.push("Another cause present: criteria not diagnostic — treat the alternative, but liver failure still needs urgent care.");
          else if (n >= 6) L.push("<b>Consistent with AFLP: stabilise (10% dextrose, correct coagulopathy) and arrange prompt delivery in HDU/ICU setting.</b>");
          else L.push("&lt; 6 criteria: AFLP less likely — consider HELLP, hepatitis, cholestasis; repeat tests if deteriorating.");
          if (g("hypo")) L.push("Hypoglycaemia: continuous 10% dextrose, hourly glucose.");
          if (g("pt")) L.push("Coagulopathy: FFP, cryoprecipitate (fibrinogen &gt; 1.5–2 g/L), platelets before delivery/neuraxial.");
          if (n >= 6) L.push("Offer the newborn LCHAD/fatty-acid oxidation testing.");
          return L;
        });
    },

    vbaccalc(el, U) {
      build(el, U, "Birth after previous caesarean: counselling helper", [["n", "Number of previous caesareans", "e.g. 1"], ["int", "Months since last caesarean", "e.g. 30"], ["bmi", "BMI (kg/m²)", "e.g. 27"], ["age", "Maternal age (years)", "e.g. 31"]],
        [["vag", "Previous vaginal birth"], ["class", "Classical / T / J / high vertical scar"], ["rupt", "Previous uterine rupture"], ["prev", "Placenta praevia / other contraindication to vaginal birth"], ["ind", "Induction likely needed"], ["macro", "Suspected macrosomia"], ["dyst", "Previous CS for labour dystocia"]],
        (v, g) => {
          const n = v("n"), it = v("int"), b = v("bmi"), a = v("age"), L = [];
          if ((!isNaN(n) && (n < 1 || n > 6 || n % 1)) || (!isNaN(it) && (it < 0 || it > 400)) || (!isNaN(b) && (b < 12 || b > 80)) || (!isNaN(a) && (a < 12 || a > 60))) return null;
          if (g("class") || g("rupt")) { L.push("<b>VBAC contraindicated (classical scar / previous rupture): elective repeat caesarean (often 37–39 weeks).</b>"); return L; }
          if (g("prev")) { L.push("<b>Contraindication to vaginal birth: repeat caesarean; assess for placenta accreta.</b>"); return L; }
          let s = g("vag") ? 87 : 74;
          if (g("dyst")) s -= 10; if (!isNaN(b) && b >= 30) s -= 8; if (!isNaN(a) && a >= 40) s -= 5; if (g("macro")) s -= 7; if (g("ind")) s -= 10;
          if (!isNaN(n) && n >= 2) s -= 5;
          s = Math.max(40, Math.min(92, s));
          L.push(`Approximate planned VBAC success: <b>~${s}%</b> (baseline 72–75%, 85–90% with prior vaginal birth).`);
          let r = 0.5; if (g("ind")) r = 1.2; if (!isNaN(n) && n >= 2) r += 0.4; if (!isNaN(it) && it < 18) r += 0.4;
          L.push(`Uterine rupture risk ≈ <b>${r.toFixed(1)}%</b>${g("ind") ? " (induction/augmentation raises risk 2–3-fold; avoid prostaglandins/misoprostol)" : ""}.`);
          if (!isNaN(it) && it < 18) L.push("Inter-delivery interval &lt; 18 months: higher rupture risk.");
          if (!isNaN(n) && n >= 2) L.push("≥ 2 previous CS: VBAC possible only after senior counselling in an experienced unit.");
          L.push("If VBAC: hospital birth, continuous CTG, IV access, immediate CS available. ERCS alternative at 39 weeks.");
          return L;
        });
    },

    mascalc(el, U) {
      build(el, U, "Meconium aspiration: severity and actions", [["fio2", "FiO₂ needed (0.21–1.0)", "e.g. 0.5"], ["pre", "Pre-ductal SpO₂ (right hand, %)", "e.g. 92"], ["post", "Post-ductal SpO₂ (foot, %)", "e.g. 82"], ["oi", "Oxygenation index (if ventilated)", "e.g. 18"]],
        [["nonvig", "Non-vigorous at birth (apnoea, poor tone, HR &lt; 100)"], ["obst", "Suspected airway obstruction despite PPV"], ["vent", "Ventilated"], ["leak", "Sudden deterioration (possible pneumothorax)"], ["hie", "Encephalopathy signs (HIE)"]],
        (v, g) => {
          const f = v("fio2"), pr = v("pre"), po = v("post"), oi = v("oi"), L = [];
          if ((!isNaN(f) && (f < 0.21 || f > 1)) || (!isNaN(pr) && (pr < 20 || pr > 100)) || (!isNaN(po) && (po < 20 || po > 100)) || (!isNaN(oi) && (oi < 0 || oi > 100))) return null;
          if (g("nonvig")) L.push("<b>Non-vigorous: start PPV within 60 s — no routine intubation/suction.</b>");
          if (g("obst")) L.push("Airway obstruction suspected: intubate and suction trachea.");
          if (!isNaN(f)) L.push(f >= 0.6 ? "<b>Severe: FiO₂ ≥ 0.6 — ventilation, surfactant, NICU.</b>" : f >= 0.4 ? "Moderate: CPAP/ventilation, consider surfactant." : f > 0.21 ? "Mild: oxygen/CPAP, monitor." : "Room air.");
          if (!isNaN(pr) && !isNaN(po)) { const d = pr - po; L.push(d >= 10 ? `<b>Pre-post ductal difference ${d}%: PPHN likely — echo, optimise BP, consider iNO.</b>` : `Pre-post difference ${d}%: no significant ductal shunt.`); }
          if (!isNaN(oi)) L.push(oi >= 40 ? "<b>OI ≥ 40: ECMO referral.</b>" : oi >= 25 ? "<b>OI ≥ 25: start iNO, HFOV; prepare ECMO consultation.</b>" : oi >= 15 ? "OI 15–24: surfactant, optimise ventilation, consider iNO." : "OI &lt; 15.");
          if (g("leak")) L.push("<b>Sudden deterioration: exclude pneumothorax (transillumination/CXR), needle decompression if tension.</b>");
          if (g("hie")) L.push("HIE features: assess for therapeutic hypothermia (within 6 h).");
          L.push("Antibiotics until cultures negative; glucose, temperature, fluids.");
          return L;
        });
    },

    ttncalc(el, U) {
      build(el, U, "Transient tachypnoea of the newborn check", [["ga", "Gestation (weeks)", "e.g. 38"], ["age", "Age (hours)", "e.g. 4"], ["rr", "Respiratory rate (/min)", "e.g. 75"], ["fio2", "FiO₂ needed (0.21–1.0)", "e.g. 0.3"]],
        [["cs", "Caesarean without labour"], ["sep", "Sepsis risk (maternal fever, PROM &gt; 18 h, GBS, chorio)"], ["grunt", "Grunting / marked recession"], ["worse", "Worsening over time"], ["murmur", "Murmur / poor pulses / pre-post SpO₂ difference"]],
        (v, g) => {
          const ga = v("ga"), a = v("age"), rr = v("rr"), f = v("fio2"), L = [];
          if ((!isNaN(ga) && (ga < 22 || ga > 44)) || (!isNaN(a) && (a < 0 || a > 500)) || (!isNaN(rr) && (rr < 10 || rr > 200)) || (!isNaN(f) && (f < 0.21 || f > 1))) return null;
          if (isNaN(rr)) { L.push("Enter respiratory rate (and FiO₂, age)."); return L; }
          const red = (!isNaN(f) && f > 0.4) || g("worse") || g("murmur") || (!isNaN(a) && a > 72 && rr > 60);
          if (rr > 60) L.push(`Tachypnoea ${rr}/min${g("cs") ? " after caesarean without labour — TTN pattern" : ""}.`);
          else L.push("Respiratory rate ≤ 60: normal range.");
          if (red) L.push("<b>Red flags (FiO₂ &gt; 0.4, worsening, &gt; 72 h, or cardiac signs): not typical TTN — reassess for RDS, sepsis, PPHN, pneumothorax, CHD; senior/NICU review.</b>");
          if (g("sep")) L.push("Sepsis risk factors: blood culture, CRP, start IV ampicillin + gentamicin.");
          if (!isNaN(f) && f > 0.21 && !red) L.push("Oxygen to SpO₂ 91–95%; CPAP if grunting/recession.");
          if (g("grunt") && isNaN(f)) L.push("Increased work of breathing: CPAP.");
          if (rr > 80) L.push("RR &gt; 80: hold oral feeds; NG or IV fluids."); else if (rr > 60) L.push("RR 60–80: cautious small feeds or NG.");
          if (!isNaN(ga) && ga < 37) L.push("Late preterm: consider RDS overlap (surfactant if FiO₂ rising on CPAP).");
          return L;
        });
    }
  });
})();
