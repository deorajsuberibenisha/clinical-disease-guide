/* New-disease batch N-24 calculators (4 Dec 2026, scheduled run). File: js/calcs-n24.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* anccheck: Merck Evaluation of the obstetric patient (Oct 2026): EDD = LMP + 280 d + (cycle − 28); visit intervals; fundal landmarks */
  anccheck(el, U) {
    el.innerHTML = `<h4>EDD, gestational age and next visit</h4><div class="row"><label>First day of LMP<input type="date" data-k="lmp"></label><label>Cycle length (days)<input type="number" data-k="cyc" value="28"></label><label>Today<input type="date" data-k="today"></label></div><div class="out" aria-live="polite"></div>`;
    const t0 = new Date(); U.$(`[data-k=today]`, el).value = t0.toISOString().slice(0, 10);
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), out = U.$(".out", el), L = [];
      const lv = g("lmp").value, tv = g("today").value;
      if (!lv || !tv) { out.innerHTML = "<ul style='margin:0;padding-left:18px'><li>Enter the first day of the last menstrual period.</li></ul>"; return; }
      const cyc = U.num(g("cyc")) || 28, lmp = new Date(lv + "T00:00:00"), td = new Date(tv + "T00:00:00");
      const edd = new Date(lmp.getTime() + (280 + (cyc - 28)) * 864e5);
      const ga = Math.round((td - lmp) / 864e5) - (cyc - 28), w = Math.floor(ga / 7), d = ga - w * 7;
      const fmt = x => x.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
      if (ga < 0 || ga > 300) { out.innerHTML = "<ul style='margin:0;padding-left:18px'><li>Check the dates (gestation out of range).</li></ul>"; return; }
      L.push(`EDD <b>${fmt(edd)}</b>${cyc !== 28 ? ` (adjusted for a ${cyc}-day cycle)` : ""}. Gestation today <b>${w} week${w === 1 ? "" : "s"} ${d} day${d === 1 ? "" : "s"}</b>.`);
      L.push(`Normal birth window: ${fmt(new Date(edd.getTime() - 21 * 864e5))} to ${fmt(new Date(edd.getTime() + 14 * 864e5))}. Preterm before 37 weeks; post-term after 42.`);
      const nxt = w < 28 ? 4 : w < 36 ? 2 : 1;
      L.push(`Next routine visit in about <b>${nxt} week${nxt > 1 ? "s" : ""}</b> (4-weekly to 28 wk, 2-weekly 28–36, weekly from 36); sooner if high risk.`);
      if (w >= 12 && w < 16) L.push("Fundus at the pubic symphysis (12 weeks).");
      else if (w >= 16 && w < 20) L.push("Fundus about midway between symphysis and umbilicus (16 weeks).");
      else if (w >= 20 && w <= 24) L.push("Fundus at about the umbilicus (20 weeks); after 20 weeks fundal height in cm ≈ weeks.");
      else if (w > 24) L.push(`Expected symphysis–fundal height ≈ ${w} cm (± a few cm); measure each visit after 24 weeks.`);
      if (w >= 12 && w <= 16) L.push("If pre-eclampsia risk factors: start aspirin 150 mg now (12–16 weeks) until 36 weeks (STG).");
      if (w >= 20) L.push("BP ≥140/90 for the first time after 20 weeks → refer to hospital within 24 hours.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* growthcheck: Merck Physical growth (Oct 2025) expected gains; IMNCI 2024 §12.2 SAM criteria (no z-score computation) */
  growthcheck(el, U) {
    el.innerHTML = `<h4>Expected weight gain and SAM check</h4><div class="row"><label>Birth weight kg<input type="number" data-k="bw" step="0.01" placeholder="e.g. 3.0"></label><label>Age (months)<input type="number" data-k="m" step="0.5" placeholder="e.g. 9"></label><label>Weight now kg<input type="number" data-k="w" step="0.01" placeholder="e.g. 6.4"></label><label>MUAC mm (6–59 mo)<input type="number" data-k="muac" placeholder="e.g. 118"></label></div><div class="checks" style="margin-top:8px">${chk("oed", "Bilateral pitting oedema of feet")}${chk("whz", "Weight-for-length/height below −3 Z on WHO card")}${chk("flat", "Line flat or falling on the chart for 2+ visits")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const bw = n("bw"), m = n("m"), w = n("w"), mu = n("muac");
      const sam = c("oed") || c("whz") || (mu > 0 && mu < 115);
      if (sam) L.push(`<b>Severe acute malnutrition</b> (${[c("whz") && "WHZ &lt; −3", mu > 0 && mu < 115 && `MUAC ${mu} mm &lt;115`, c("oed") && "bilateral oedema"].filter(Boolean).join(", ")}) — appetite test and complications: inpatient if complicated/poor appetite, else outpatient therapeutic care (IMNCI).`);
      if (bw > 0 && m > 0) {
        let exp = null, txt = "";
        if (m <= 0.5) txt = "Should be back to birth weight by 2 weeks.";
        else if (m <= 3) { exp = bw + 0.0275 * 30.4 * m; txt = "25–30 g/day to 3 months"; }
        else if (m <= 5) { exp = bw + (2 * bw - bw) * (m / 5); txt = "about double birth weight by 5 months"; }
        else if (m <= 12) { exp = 2 * bw + (bw) * ((m - 5) / 7); txt = "about triple birth weight by 12 months"; }
        else if (m <= 24) { exp = 3 * bw + bw * ((m - 12) / 12); txt = "almost quadruple by 2 years"; }
        else { exp = 4 * bw + 2 * ((m - 24) / 12); txt = "about +2 kg/year after 2 years"; }
        if (exp) {
          L.push(`Rough expected weight at ${m} months ≈ <b>${exp.toFixed(1)} kg</b> (${txt}) — a guide only; use the WHO chart.`);
          if (w > 0) { const pct = Math.round(100 * w / exp); L.push(`Weight ${w} kg = ${pct}% of the rough expectation${pct < 85 ? " — <b>possible faltering: plot on WHO chart, feeding and illness review, recheck in 2 weeks</b>" : ""}.`); }
        } else L.push(txt);
      }
      if (c("flat")) L.push("Flat/falling line: growth faltering — feeding assessment, look for diarrhoea, worms, TB, HIV, social problems.");
      if (!L.length) L.push("Enter birth weight, age and weight; MUAC for 6–59 months.");
      L.push("Also: length/height (average of 3), head circumference to 36 months; development screen (C4CD Plus, BCDST).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* hiprehab: Merck Hip surgery rehabilitation (Dec 2025) day-by-day course after replacement; Overview of fractures (Nov 2026) */
  hiprehab(el, U) {
    el.innerHTML = `<h4>Hip surgery rehabilitation: where should the patient be?</h4><div class="row">${sel("op", "Operation", [["r", "Hip replacement / hemiarthroplasty"], ["f", "Fixation (nail, plate, pins)"]])}<label>Days since surgery<input type="number" data-k="d" placeholder="e.g. 4"></label>${sel("wb", "Surgeon's weight-bearing order", [["", "— not stated —"], ["n", "Non-weight-bearing"], ["p", "Partial"], ["t", "As tolerated / full"]])}</div><div class="checks" style="margin-top:8px">${chk("pil", "Pillow under the knee")}${chk("bal", "Can stand and balance")}${chk("pe", "Sudden breathlessness or chest pain")}${chk("calf", "Calf pain/swelling")}${chk("disl", "Sudden hip pain with leg shortening/rotation")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, d = U.num(g("d")), wb = g("wb").value, rep = g("op").value === "r", out = U.$(".out", el), L = [];
      if (c("pe")) L.push("<b>Possible pulmonary embolism — urgent assessment</b> (high risk after hip/pelvic fracture).");
      if (c("calf")) L.push("Calf pain/swelling — assess for DVT.");
      if (c("disl")) L.push("<b>Possible dislocation — stop, x-ray, orthopaedics.</b>");
      if (c("pil")) L.push("<b>Remove the pillow under the knee</b> — causes hip/knee flexion contracture.");
      if (!wb) L.push("Weight-bearing order not stated — ask the surgeon and write it on the rehab referral.");
      if (wb === "n") L.push("Non-weight-bearing: isometrics, strengthen other leg and arms, transfers and frame/crutch walking without loading the operated leg.");
      if (g("d").value !== "") {
        if (rep) {
          const st = d <= 2 ? "Days 1–2: bed rest or mobility with partial weight-bearing as tolerated; isometrics of the straight leg; strengthen the other side." : d <= 5 ? "Days 3–5: partial weight-bearing with frame." : d <= 10 ? "Days 6–8+: progressing to full weight-bearing with aids; walking exercises once balanced." : "Day 11+: stair-climbing exercises (good leg up first), home programme.";
          L.push(st);
        } else L.push("Fixation usually progresses more slowly than replacement — follow the surgeon's order; isometrics and transfers early.");
      }
      if (c("bal") && (wb === "t" || wb === "p")) L.push("Can balance: walking exercises with aids; one or two canes give similar hip stress.");
      L.push("Daily trunk + quadriceps exercises; avoid low chairs, crossing legs, stooping, heavy lifting; OT aids (reacher, long shoe horn, raised seat).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* ckdlytes: Merck Chronic kidney disease (Feb 2026); Bhutan STG §6.6–6.7 */
  ckdlytes(el, U) {
    el.innerHTML = `<h4>CKD bloods: what needs action?</h4><div class="row"><label>eGFR<input type="number" data-k="egfr" placeholder="e.g. 22"></label><label>K mmol/L<input type="number" data-k="k" step="0.1" placeholder="e.g. 6.0"></label><label>HCO₃ mmol/L<input type="number" data-k="hco" placeholder="e.g. 16"></label><label>Phosphate mmol/L<input type="number" data-k="po" step="0.01" placeholder="e.g. 2.1"></label><label>Corrected Ca mmol/L<input type="number" data-k="ca" step="0.01" placeholder="e.g. 2.1"></label></div><div class="checks" style="margin-top:8px">${chk("ecg", "ECG changes of hyperkalaemia")}${chk("drug", "On ACEi/ARB, NSAID, co-trimoxazole or similar")}${chk("oed", "Pulmonary oedema / fluid overload not responding")}${chk("ur", "Pericarditis, encephalopathy, seizures or uncontrolled uraemic symptoms")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const e = n("egfr"), k = n("k"), h = n("hco"), po = n("po"), ca = n("ca");
      if (e > 0) L.push(`eGFR ${e}: ${e < 15 ? "stage G5 — dialysis/transplant planning" : e < 30 ? "G4 — nephrology, prepare for renal replacement" : e < 45 ? "G3b" : e < 60 ? "G3a — start monitoring Ca, PO₄, PTH, 25-OH-D, ALP" : "G1–2 (if kidney damage present)"}.`);
      if (k >= 6.5 || c("ecg")) L.push("<b>Hyperkalaemia emergency</b> — treat now per the Potassium page (calcium, insulin–glucose, salbutamol); dialysis if refractory (STG).");
      else if (k >= 5.5) L.push(`K ${k}: review drugs${c("drug") ? " (ACEi/ARB, NSAID, co-trimoxazole flagged)" : ""} and high-potassium foods; ${k >= 6 ? "moderate: ECG now, repeat K within 1 day, see the Potassium page" : "mild: repeat K within 3 days"}. Hospital if unwell or AKI.`);
      if (h > 0 && h <= 18) L.push(`HCO₃ ${h}: treat acidosis — sodium bicarbonate 1–2 g orally twice daily, titrate to &gt;18 (watch sodium/fluid), or more fruit and vegetables.`);
      if (po > 1.5) L.push(`Phosphate ${po} mmol/L high — dietary phosphate 0.8–1 g/day; phosphate binder (calcium acetate/carbonate or sevelamer).`);
      if (ca > 0 && ca < 2.1) L.push(`Calcium ${ca} low — vitamin D (STG: calcium + vitamin D); check PTH; specialist for calcitriol if PTH rising.`);
      if (ca > 2.6) L.push(`Calcium ${ca} high — avoid calcium binders (use sevelamer), review vitamin D.`);
      if (c("oed") || c("ur")) L.push("<b>Indication for dialysis</b> — pulmonary oedema or uraemic complications not controlled medically: refer urgently.");
      if (!L.length) L.push("Enter eGFR and blood results.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* signcheck: Merck Evaluation of the patient with pulmonary issues (Sept 2026); Cardiovascular examination (Sept 2026) */
  signcheck(el, U) {
    el.innerHTML = `<h4>Clubbing: likely cause · Pulsus paradoxus</h4><div class="checks">${chk("child", "Present since early childhood, no illness")}${chk("smk", "Smoker / weight loss / haemoptysis")}${chk("sput", "Chronic productive cough (bronchiectasis, abscess, post-TB)")}${chk("crack", "Fine basal crackles, progressive breathlessness")}${chk("cyan", "Central cyanosis since childhood or murmur")}${chk("fev", "Fever + new murmur")}${chk("liv", "Jaundice, ascites, alcohol")}${chk("bow", "Chronic diarrhoea/blood per rectum")}${chk("joint", "Painful swollen wrists/ankles")}</div><div class="row" style="margin-top:8px"><label>SBP: first sounds (expiration only)<input type="number" data-k="s1" placeholder="e.g. 120"></label><label>SBP: sounds in every beat<input type="number" data-k="s2" placeholder="e.g. 104"></label></div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("child") && !["smk", "sput", "crack", "cyan", "fev", "liv", "bow"].some(c)) L.push("Lifelong clubbing without disease: possibly <b>benign hereditary clubbing</b>.");
      if (c("smk")) L.push("<b>Lung cancer</b> (commonest cause) — chest x-ray now; urgent referral if suspicious.");
      if (c("joint")) L.push("Painful wrists/ankles: hypertrophic osteoarthropathy — strongly suggests lung cancer; image the chest.");
      if (c("sput")) L.push("Chronic suppurative lung disease (bronchiectasis, abscess, empyema, cystic fibrosis) — sputum incl. TB, chest imaging.");
      if (c("crack")) L.push("Pulmonary fibrosis (e.g. IPF) — chest imaging, see ILD page.");
      if (c("cyan")) L.push("Cyanotic congenital heart disease / Eisenmenger — oximetry, echo.");
      if (c("fev")) L.push("<b>Infective endocarditis</b> — 3 sets of blood cultures, echo.");
      if (c("liv")) L.push("Cirrhosis — LFTs, ultrasound.");
      if (c("bow")) L.push("Inflammatory bowel disease — stool tests, colonoscopy referral.");
      const s1 = U.num(g("s1")), s2 = U.num(g("s2"));
      if (s1 > 0 && s2 > 0) { const pp = s1 - s2; L.push(`Pulsus paradoxus = ${pp} mmHg — ${pp > 10 ? "<b>abnormal (&gt;10)</b>: consider tamponade, severe asthma/COPD" : "within normal (≤10)"}. Deflate ≤2 mmHg per beat.`); }
      if (!L.length) L.push("Tick findings; for pulsus paradoxus enter both systolic readings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
