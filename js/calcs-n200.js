/* Calculators for batch N-200 (23 Dec 2026): ohscalc, cpacalc, hpcheck, fbacheck, ventcalc.
   Sources as named on each page: ATS 2019 OHS; ESCMID/ERS 2016 CPA; ATS/JRS/ALAT 2020 HP; paediatric FBA reviews;
   ESICM 2023 / ATS 2023 ARDS ventilation. */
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

    ohscalc(el, U) {
      build(el, U, "Obesity hypoventilation screen (ATS 2019)", [["bmi", "BMI (kg/m²)", "e.g. 42"], ["hco3", "Serum bicarbonate (mmol/L)", "e.g. 29"], ["co2", "Awake PaCO₂ (kPa; mmHg ÷ 7.5)", "e.g. 6.6"], ["ahi", "AHI (events/h), if known", "e.g. 35"]],
        [["adm", "Hospitalised with acute hypercapnic respiratory failure"], ["alt", "Other cause of hypoventilation (COPD, neuromuscular, chest wall, drugs)"], ["cpapfail", "Persistent hypercapnia on CPAP"]],
        (v, g) => {
          const b = v("bmi"), h = v("hco3"), c = v("co2"), a = v("ahi"), L = [];
          if ((!isNaN(b) && (b < 12 || b > 100)) || (!isNaN(h) && (h < 5 || h > 60)) || (!isNaN(c) && (c < 2 || c > 20)) || (!isNaN(a) && (a < 0 || a > 200))) return null;
          if (!isNaN(b) && b < 30) L.push("BMI &lt; 30: OHS definition not met — look for other causes of hypoventilation.");
          if (!isNaN(h) && isNaN(c)) L.push(h < 27 ? "Bicarbonate &lt; 27: OHS very unlikely (low/moderate probability) — ABG not needed." : "<b>Bicarbonate ≥ 27: measure awake arterial PaCO₂.</b>");
          if (!isNaN(c)) {
            if (c > 6 && (isNaN(b) || b >= 30)) {
              L.push(`<b>PaCO₂ ${c} kPa (&gt; 6): daytime hypercapnia${g("alt") ? " — exclude other causes first" : " — consistent with OHS"}.</b>`);
              if (g("adm")) L.push("Inpatient: NIV, controlled O₂ (SpO₂ 88–92%); discharge on NIV; sleep study/titration within 2–3 months.");
              else if (g("cpapfail")) L.push("Inadequate response to CPAP: switch to NIV.");
              else if (!isNaN(a)) L.push(a >= 30 ? "Stable OHS + severe OSA (AHI ≥ 30): start CPAP." : "Stable OHS without severe OSA: NIV.");
              else L.push("Arrange sleep study to choose CPAP (severe OSA) vs NIV.");
              L.push("Weight loss of 25–30% (consider bariatric surgery) to resolve hypoventilation; avoid sedatives.");
            } else L.push("PaCO₂ ≤ 6 kPa: no daytime hypercapnia — OHS not present (treat OSA if present).");
          }
          if (!L.length) L.push("Enter BMI, bicarbonate and/or PaCO₂.");
          return L;
        });
    },

    cpacalc(el, U) {
      build(el, U, "Chronic pulmonary aspergillosis check (ESCMID/ERS)", [["mon", "Symptom / radiological duration (months)", "e.g. 4"]],
        [["cav", "Cavity on CT (± fungal ball)"], ["ball", "Single fungal ball, no progression"], ["multi", "Multiple/expanding cavities, pericavitary infiltrate"], ["fib", "Extensive fibrosis of ≥ 2 lobes"], ["igg", "Positive Aspergillus IgG/precipitins"], ["cult", "Aspergillus on culture/PCR/biopsy"], ["tb", "Xpert/AFB positive (active TB)"], ["imm", "Moderate immunosuppression (diabetes, steroids, malnutrition)"], ["haem", "Significant haemoptysis"]],
        (v, g) => {
          const m = v("mon"), L = [];
          if (!isNaN(m) && (m < 0 || m > 600)) return null;
          if (g("tb")) L.push("<b>Active TB present: treat TB; CPA can coexist — reassess later.</b>");
          const asp = g("igg") || g("cult"), img = g("cav") || g("ball") || g("multi") || g("fib");
          if (img && asp) {
            if (g("imm") && !isNaN(m) && m < 3) L.push("<b>Subacute invasive aspergillosis likely (&lt; 3 months, immunocompromised): treat as invasive (voriconazole).</b>");
            else if (g("ball") && !g("multi") && !g("fib")) L.push("<b>Simple aspergilloma.</b> Surgical resection if symptomatic and fit; otherwise observe with CT and IgG.");
            else if (g("fib")) L.push("<b>Chronic fibrosing pulmonary aspergillosis</b>: long-term antifungal; prognosis poor.");
            else L.push("<b>Chronic cavitary pulmonary aspergillosis</b>: itraconazole 200 mg bd (or voriconazole) ≥ 6 months, levels + LFT monitoring.");
            if (!isNaN(m) && m < 3 && !g("imm")) L.push("Duration &lt; 3 months: CPA definition usually requires ≥ 3 months — repeat assessment.");
          } else if (img) L.push("Cavity without Aspergillus evidence: send Aspergillus IgG and cultures; exclude TB, NTM, cancer.");
          else if (asp) L.push("Aspergillus evidence without cavity/nodule: consider colonisation or ABPA; CT chest.");
          if (g("haem")) L.push("Haemoptysis: tranexamic acid; bronchial artery embolisation if significant; surgery if localised.");
          if (!L.length) L.push("Tick imaging and microbiology findings.");
          return L;
        });
    },

    hpcheck(el, U) {
      build(el, U, "Hypersensitivity pneumonitis confidence (ATS/JRS/ALAT 2020, simplified)", [["bal", "BAL lymphocytes (%)", "e.g. 35"]],
        [["exp", "Identified exposure (birds, feathers, mould, hay, chemicals)"], ["igg", "Positive serum IgG to the antigen"], ["typ", "Typical HRCT (centrilobular nodules/GGO + mosaic/air trapping; three-density)"], ["comp", "Compatible but non-typical HRCT"], ["fib", "Fibrosis on HRCT (reticulation, traction bronchiectasis, honeycombing)"], ["hist", "Typical histology (bronchiolocentric, poorly formed granulomas)"], ["better", "Improves on antigen removal"]],
        (v, g) => {
          const b = v("bal"), L = [];
          if (!isNaN(b) && (b < 0 || b > 100)) return null;
          const exp = g("exp") || g("igg");
          let conf = "";
          if (g("hist") && exp && (g("typ") || g("comp"))) conf = "definite (≥ 90%)";
          else if (exp && g("typ")) conf = !isNaN(b) && b > 30 ? "definite (≥ 90%)" : "high (80–89%)";
          else if (exp && g("comp")) conf = !isNaN(b) && b > 30 ? "high (80–89%)" : "moderate (70–79%)";
          else if (g("typ")) conf = !isNaN(b) && b > 30 ? "high/moderate" : "low (51–69%)";
          else if (g("comp") || exp) conf = "low — consider other ILD";
          if (!conf && isNaN(b)) { L.push("Tick exposure, HRCT and histology findings."); return L; }
          if (conf) L.push(`Diagnostic confidence: <b>${conf}</b>.`);
          if (!isNaN(b)) L.push(b > 30 ? `BAL lymphocytes ${b}%: supports HP.` : b > 20 ? `BAL lymphocytes ${b}%: mildly supportive.` : `BAL lymphocytes ${b}%: not supportive.`);
          L.push(g("fib") ? "<b>Fibrotic HP</b>: antigen avoidance, ILD MDT; consider mycophenolate/azathioprine; nintedanib if progressive." : "Non-fibrotic HP: strict antigen avoidance ± prednisolone taper if symptomatic/impaired.");
          if (g("better")) L.push("Improvement on avoidance strongly supports HP.");
          return L;
        });
    },

    fbacheck(el, U) {
      build(el, U, "Airway foreign body: bronchoscopy decision", [["age", "Age (years)", "e.g. 2"], ["days", "Days since suspected event", "e.g. 1"]],
        [["choke", "Witnessed choking / sudden cough episode"], ["doubt", "Unclear / possible choking history only"], ["wheeze", "Unilateral wheeze or reduced air entry"], ["dist", "Respiratory distress / stridor"], ["cxr", "Abnormal CXR (hyperinflation, collapse, opaque FB)"], ["rec", "Recurrent pneumonia in same lobe / chronic cough"], ["comp", "Complete obstruction (cannot cough/speak/breathe)"], ["batt", "Button battery possible"]],
        (v, g) => {
          const a = v("age"), d = v("days"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(d) && (d < 0 || d > 3650))) return null;
          if (g("comp")) { L.push(`<b>Complete obstruction: ${!isNaN(a) && a < 1 ? "5 back blows + 5 chest thrusts (infant)" : "5 back blows + 5 abdominal thrusts"}; if unresponsive start CPR and look in mouth before breaths.</b>`); return L; }
          if (g("batt")) L.push("<b>Button battery: emergency localisation and removal.</b>");
          const signs = ["wheeze", "dist", "cxr"].filter(g).length;
          if (g("choke")) L.push("<b>Positive choking history: rigid bronchoscopy indicated even if examination and CXR normal.</b>");
          else if (g("doubt") && signs) L.push("<b>Doubtful history + signs: rigid bronchoscopy recommended.</b>");
          else if (g("doubt")) L.push("Doubtful history, normal exam/CXR: lower yield (~10%) — consider CT/virtual bronchoscopy or flexible bronchoscopy, or close observation.");
          else if (signs >= 2) L.push("Signs suggestive without history: consider FB — CT or bronchoscopy.");
          if (g("rec")) L.push("Recurrent same-lobe pneumonia/chronic cough: exclude retained FB (CT/bronchoscopy).");
          if (g("dist")) L.push("Distress: oxygen, position of comfort, avoid agitation; urgent transfer to bronchoscopy-capable centre.");
          if (!isNaN(d) && d > 7) L.push("Delayed presentation: more granulation/inflammation — anticipate antibiotics/steroids, possible repeat procedure.");
          if (!L.length) L.push("Tick history and findings.");
          return L;
        });
    },

    ventcalc(el, U) {
      build(el, U, "Lung-protective ventilation calculator", [["ht", "Height (cm)", "e.g. 165"], ["pplat", "Plateau pressure (cmH₂O)", "e.g. 28"], ["peep", "PEEP (cmH₂O)", "e.g. 10"], ["pao2", "PaO₂ (kPa; mmHg ÷ 7.5)", "e.g. 9"], ["fio2", "FiO₂ (0.21–1.0)", "e.g. 0.6"], ["vt", "Current tidal volume (mL)", "e.g. 450"]],
        [["female", "Female"], ["hyperc", "Chronic hypercapnia (COPD/OHS)"], ["obstr", "Obstructive lung disease (asthma/COPD)"]],
        (v, g) => {
          const h = v("ht"), pp = v("pplat"), pe = v("peep"), po = v("pao2"), f = v("fio2"), vt = v("vt"), L = [];
          if ((!isNaN(h) && (h < 100 || h > 230)) || (!isNaN(pp) && (pp < 0 || pp > 80)) || (!isNaN(pe) && (pe < 0 || pe > 30)) || (!isNaN(po) && (po < 2 || po > 80)) || (!isNaN(f) && (f < 0.21 || f > 1)) || (!isNaN(vt) && (vt < 50 || vt > 1500))) return null;
          if (!isNaN(h)) {
            const pbw = (g("female") ? 45.5 : 50) + 0.91 * (h - 152.4);
            if (pbw < 20) return null;
            L.push(`PBW <b>${pbw.toFixed(1)} kg</b>; Vt 6 mL/kg = <b>${Math.round(pbw * 6)} mL</b> (range 4–8: ${Math.round(pbw * 4)}–${Math.round(pbw * 8)} mL).`);
            if (!isNaN(vt)) { const r = vt / pbw; L.push(`Current Vt ${r.toFixed(1)} mL/kg PBW${r > 8 ? " — <b>too high, reduce</b>" : r < 4 ? " — very low, check ventilation" : " — acceptable"}.`); }
          }
          if (!isNaN(pp)) {
            L.push(pp >= 30 ? "<b>Plateau ≥ 30: reduce Vt (to 4 mL/kg minimum).</b>" : "Plateau &lt; 30: acceptable.");
            if (!isNaN(pe)) { const dp = pp - pe; if (dp < 0) return null; L.push(`Driving pressure ${dp} cmH₂O${dp > 15 ? " — <b>&gt; 15, aim to lower</b>" : ""}.`); }
          }
          if (!isNaN(po) && !isNaN(f)) {
            const pf = po / f, pfm = pf * 7.5;
            L.push(`P/F ${pf.toFixed(1)} kPa (${pfm.toFixed(0)} mmHg): ${pfm <= 100 ? "severe" : pfm <= 200 ? "moderate" : pfm <= 300 ? "mild" : "no"} ARDS-range hypoxaemia (if ARDS criteria met).`);
            if (pfm < 150) L.push("<b>P/F &lt; 150: prone positioning &gt; 12–16 h/day; consider higher PEEP, early neuromuscular blockade; ECMO referral if refractory.</b>");
          }
          L.push(g("hyperc") ? "Target SpO₂ 88–92%." : "Target SpO₂ 92–96%; accept permissive hypercapnia (pH &gt; 7.20).");
          if (g("obstr")) L.push("Obstructive disease: low rate (10–12), I:E ≥ 1:3, check auto-PEEP.");
          if (L.length === 1) L.unshift("Enter height (and pressures/blood gas) to calculate.");
          return L;
        });
    }
  });
})();
