/* Calculators for batch N-210 (23 Dec 2026): amiothy, pdacalc, aaccalc, mhpcalc, bzdtaper.
   Sources as named on each page: ETA 2018 amiodarone thyroid; BeNeDuctus 2023; acalculous cholecystitis reviews/IBCC;
   BSH 2022 major haemorrhage (targets recalled); ASAM 2025 benzodiazepine tapering. */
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

    amiothy(el, U) {
      build(el, U, "Amiodarone and thyroid function", [["tsh", "TSH (mU/L)", "e.g. 0.02"], ["ft4", "Free T4 (pmol/L)", "e.g. 38"], ["ft3", "Free T3 (pmol/L)", "e.g. 7.5"]],
        [["nod", "Nodular goitre / known thyroid disease"], ["dop", "Increased vascularity on colour-flow Doppler"], ["trab", "TRAb positive"], ["tpo", "TPO antibodies positive"], ["cardiac", "Worsening arrhythmia / heart failure"]],
        (v, g) => {
          const t = v("tsh"), f4 = v("ft4"), f3 = v("ft3"), L = [];
          if ((!isNaN(t) && (t < 0 || t > 500)) || (!isNaN(f4) && (f4 < 1 || f4 > 150)) || (!isNaN(f3) && (f3 < 0.5 || f3 > 60))) return null;
          if (isNaN(t)) { L.push("Enter TSH (and fT4)."); return L; }
          if (t > 4.5) {
            const overt = !isNaN(f4) && f4 < 12;
            L.push(overt ? "<b>Overt amiodarone-induced hypothyroidism: start levothyroxine; amiodarone can continue.</b>" : "Raised TSH, normal fT4: subclinical hypothyroidism — monitor (treat if TSH &gt; 10 or symptomatic); continue amiodarone.");
            if (g("tpo")) L.push("TPO positive: higher risk of persistent hypothyroidism.");
          } else if (t < 0.3) {
            if (!isNaN(f4) && f4 <= 22 && (isNaN(f3) || f3 <= 6.8)) L.push("Low TSH with normal fT4/fT3: subclinical — repeat in 4–6 weeks.");
            else {
              L.push("<b>Amiodarone-induced thyrotoxicosis.</b>");
              const t1 = g("nod") || g("dop") || g("trab");
              L.push(t1 ? "Features of type 1 (abnormal gland/hypervascular): carbimazole high dose ± perchlorate; definitive radioiodine/thyroidectomy once euthyroid." : "Features of type 2 (destructive, normal gland): prednisolone ~30–40 mg/day, taper over ~3 months.");
              if (g("nod") && !g("dop")) L.push("Mixed picture possible: thionamide, add steroid if uncertain or poor response.");
              L.push("Beta-blocker for symptoms; amiodarone continuation — joint cardiology/endocrinology decision.");
              if (g("cardiac")) L.push("<b>Cardiac deterioration: urgent specialist review; consider emergency thyroidectomy.</b>");
            }
          } else {
            L.push(!isNaN(f4) && f4 > 22 ? "Raised fT4 with normal TSH: expected amiodarone effect (reduced T4→T3 conversion); repeat." : "Normal thyroid function: repeat every 6 months.");
          }
          return L;
        });
    },

    pdacalc(el, U) {
      build(el, U, "Preterm PDA approach", [["ga", "Gestational age at birth (weeks)", "e.g. 26"], ["dur", "Duct diameter on echo (mm)", "e.g. 2.2"], ["age", "Postnatal age (days)", "e.g. 3"], ["plt", "Platelets (×10⁹/L)", "e.g. 140"], ["uo", "Urine output (mL/kg/h)", "e.g. 2"]],
        [["ddchd", "Duct-dependent congenital heart disease suspected"], ["vent", "Increasing ventilation/oxygen need"], ["hypo", "Hypotension / diastolic flow reversal"], ["nec", "NEC / GI bleeding"], ["ivh", "Active bleeding / severe IVH"]],
        (v, g) => {
          const ga = v("ga"), d = v("dur"), a = v("age"), p = v("plt"), u = v("uo"), L = [];
          if ((!isNaN(ga) && (ga < 22 || ga > 42)) || (!isNaN(d) && (d < 0 || d > 10)) || (!isNaN(a) && (a < 0 || a > 365)) || (!isNaN(p) && (p < 0 || p > 1500)) || (!isNaN(u) && (u < 0 || u > 20))) return null;
          if (g("ddchd")) { L.push("<b>Suspected duct-dependent CHD: do NOT close — prostaglandin E1, urgent cardiology.</b>"); return L; }
          if (!isNaN(d)) L.push(d > 1.5 ? `Duct ${d} mm (&gt; 1.5 mm).` : `Duct ${d} mm — small; likely to close.`);
          const sig = g("vent") || g("hypo");
          if (!isNaN(ga) && ga < 28 && !sig) L.push("&lt; 28 weeks without haemodynamic compromise: expectant management (BeNeDuctus non-inferior to early ibuprofen).");
          else if (sig) {
            L.push("<b>Haemodynamically significant features: optimise fluids, PEEP, haematocrit; consider pharmacological closure after senior discussion.</b>");
            const nsaidBad = g("nec") || g("ivh") || (!isNaN(p) && p < 50) || (!isNaN(u) && u < 1);
            L.push(nsaidBad ? "NSAID contraindication (NEC/bleeding/platelets &lt; 50/oliguria): consider paracetamol." : "Ibuprofen (or paracetamol) per unit protocol.");
          } else L.push("No compromise: monitor; avoid fluid overload.");
          if (!isNaN(a) && a > 14 && sig) L.push("Persistent significant PDA after 2 weeks: discuss catheter/surgical closure.");
          return L;
        });
    },

    aaccalc(el, U) {
      build(el, U, "Acalculous cholecystitis likelihood", [["wall", "Gallbladder wall thickness (mm)", "e.g. 4.5"]],
        [["icu", "Critically ill (ICU, trauma, burns, major surgery, sepsis)"], ["fever", "Unexplained fever / sepsis"], ["ruq", "RUQ tenderness / sonographic Murphy"], ["peri", "Pericholecystic fluid"], ["dist", "Gallbladder distension / sludge"], ["gas", "Intramural gas / perforation / gangrene"], ["overload", "Fluid overload / hypoalbuminaemia / ascites"], ["unstable", "Haemodynamically unstable / unfit for surgery"]],
        (v, g) => {
          const w = v("wall"), L = [];
          if (!isNaN(w) && (w < 0 || w > 30)) return null;
          let s = 0;
          if (!isNaN(w) && w >= 3.5) s++;
          ["ruq", "peri", "dist"].forEach(k => { if (g(k)) s++; });
          if (g("gas")) { L.push("<b>Gas/perforation/gangrene: emergency surgery (cholecystectomy).</b>"); return L; }
          L.push(`Ultrasound/clinical features: ${s}/4.`);
          if (g("overload") && !isNaN(w) && w >= 3.5) L.push("Caution: wall thickening may reflect oedema/fluid overload — interpret clinically.");
          const likely = s >= 2 && (g("icu") || g("fever"));
          if (likely) {
            L.push("<b>AAC likely: blood cultures, broad-spectrum antibiotics (piperacillin–tazobactam or ceftriaxone + metronidazole).</b>");
            L.push(g("unstable") ? "Unstable/high risk: percutaneous cholecystostomy." : "Fit: consider cholecystectomy; cholecystostomy if not.");
          } else L.push(g("fever") ? "Not convincing: CT/HIDA if doubt; search other sepsis sources; repeat ultrasound." : "AAC unlikely on these findings.");
          return L;
        });
    },

    mhpcalc(el, U) {
      build(el, U, "Major haemorrhage: component guide", [["hb", "Hb (g/L)", "e.g. 70"], ["fib", "Fibrinogen (g/L)", "e.g. 1.2"], ["plt", "Platelets (×10⁹/L)", "e.g. 60"], ["ptr", "PT ratio (× normal)", "e.g. 1.6"], ["ica", "Ionised calcium (mmol/L)", "e.g. 0.95"], ["temp", "Temperature (°C)", "e.g. 35.4"], ["hrs", "Hours since injury (trauma)", "e.g. 1"]],
        [["trauma", "Trauma"], ["obs", "Obstetric haemorrhage"], ["head", "Traumatic brain injury"], ["gi", "GI bleeding"], ["warf", "On warfarin"], ["doac", "On DOAC"]],
        (v, g) => {
          const hb = v("hb"), f = v("fib"), p = v("plt"), pt = v("ptr"), ca = v("ica"), t = v("temp"), h = v("hrs"), L = [];
          if ((!isNaN(hb) && (hb < 10 || hb > 220)) || (!isNaN(f) && (f < 0 || f > 15)) || (!isNaN(p) && (p < 0 || p > 1500)) || (!isNaN(pt) && (pt < 0.5 || pt > 15)) || (!isNaN(ca) && (ca < 0.3 || ca > 2)) || (!isNaN(t) && (t < 25 || t > 43)) || (!isNaN(h) && (h < 0 || h > 72))) return null;
          L.push("Activate MHP; control source; red cells:plasma ~1:1 until results guide.");
          if (g("trauma") || g("obs")) L.push(!isNaN(h) && h > 3 && g("trauma") ? "Trauma &gt; 3 h: TXA not recommended (no benefit, possible harm)." : "<b>Tranexamic acid 1 g IV now, then 1 g over 8 h.</b>");
          if (g("gi")) L.push("GI bleeding: no TXA (HALT-IT); urgent endoscopy.");
          const ft = g("obs") ? 2 : 1.5;
          if (!isNaN(f)) L.push(f < ft ? `<b>Fibrinogen ${f} &lt; ${ft}: cryoprecipitate (2 pools) or fibrinogen concentrate.</b>` : "Fibrinogen adequate.");
          const pltT = g("head") ? 100 : 50;
          if (!isNaN(p)) L.push(p < pltT ? `<b>Platelets ${p} &lt; ${pltT}: transfuse 1 adult dose.</b>` : "Platelets adequate.");
          if (!isNaN(pt) && pt > 1.5) L.push("PT &gt; 1.5× normal: more plasma (15–20 mL/kg).");
          if (!isNaN(ca) && ca < 1.0) L.push("<b>Ionised Ca &lt; 1.0: 10 mL 10% calcium chloride or 30 mL 10% gluconate.</b>");
          if (!isNaN(t) && t < 36) L.push("Hypothermia: warm fluids, warming blanket.");
          if (!isNaN(hb) && hb > 100 && !isNaN(p) && p >= 50) L.push("Hb &gt; 100: reassess need for further red cells if bleeding controlled.");
          if (g("warf")) L.push("Warfarin: PCC + vitamin K 5–10 mg IV.");
          if (g("doac")) L.push("DOAC: idarucizumab (dabigatran) or andexanet/PCC (Xa inhibitors).");
          if (g("trauma") && !g("head")) L.push("Permissive hypotension (SBP ~80–90) until haemorrhage control.");
          return L;
        });
    },

    bzdtaper(el, U) {
      build(el, U, "Benzodiazepine taper planner", [["dose", "Current daily dose (mg)", "e.g. 2"], ["pct", "Reduction per step (%)", "e.g. 10"], ["wks", "Weeks between steps", "e.g. 2"]],
        [["alp", "Drug: alprazolam (0.5 mg ≈ diazepam 10 mg)"], ["lor", "Drug: lorazepam (1 mg ≈ diazepam 10 mg)"], ["clon", "Drug: clonazepam (0.5 mg ≈ diazepam 10 mg)"], ["zop", "Drug: zopiclone (7.5 mg ≈ diazepam 10 mg)"], ["seiz", "Seizure history / very high dose / polysubstance"], ["opioid", "Also on opioids"], ["old", "Age ≥ 65"]],
        (v, g) => {
          const d = v("dose"), p = v("pct"), w = v("wks"), L = [];
          if ((!isNaN(d) && (d <= 0 || d > 400)) || (!isNaN(p) && (p <= 0 || p > 50)) || (!isNaN(w) && (w <= 0 || w > 12))) return null;
          if (isNaN(d)) { L.push("Enter current daily dose (diazepam if no drug ticked)."); return L; }
          const drugs = ["alp", "lor", "clon", "zop"].filter(g);
          if (drugs.length > 1) { L.push("Tick only one drug."); return L; }
          const f = { alp: 20, lor: 10, clon: 20, zop: 10 / 7.5 }[drugs[0]] || 1;
          const dz = d * f;
          L.push(`Diazepam equivalent ≈ ${dz.toFixed(dz < 10 ? 1 : 0)} mg/day (equivalences approximate).`);
          if (drugs.length && drugs[0] !== "clon") L.push("Consider switching to diazepam (long-acting) in stages.");
          const rate = isNaN(p) ? 10 : p, gap = isNaN(w) ? 2 : w;
          let x = dz, steps = 0;
          while (x > 1 && steps < 200) { x = x * (1 - rate / 100); steps++; }
          L.push(`At ${rate}% of current dose every ${gap} weeks: about ${steps} steps (~${Math.round(steps * gap / 4.3)} months), with final small doses then stop.`);
          if (rate > 25) L.push("Reduction &gt; 25% per step is faster than usually advised.");
          if (g("seiz")) L.push("<b>High risk: monitored/inpatient withdrawal or specialist-led taper.</b>");
          if (g("opioid")) L.push("Co-prescribed opioids: naloxone; do not stop opioid use disorder medication.");
          if (g("old")) L.push("Age ≥ 65: tapering strongly favoured (falls, cognition).");
          L.push("Pause or slow if withdrawal symptoms; add CBT for insomnia/anxiety.");
          return L;
        });
    }
  });
})();
