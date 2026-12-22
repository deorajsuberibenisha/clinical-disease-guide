/* Calculators for batch N-138 (22 Dec 2026): palpwork, sobwork, heartscore, chrdiarrhoea, vomitwork.
   Sources as named on each page: AAFP 2017/2024/2005 palpitations + Merck (red flags; Holter for daily, event recorder for less frequent);
   BMJ Best Practice dyspnoea + reviews (ABC, ECG, CXR, BNP); 2021 AHA/ACC chest pain guideline (hs-troponin, pathways) + original HEART
   score (Six 2008: 0–3 low, 4–6 moderate, 7–10 high — marked); BSG 2018 chronic diarrhoea (calprotectin, FIT, coeliac serology);
   AAFP 2024/2004 nausea and vomiting (drug class by cause). Marked: thresholds (expert). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    palpwork(el, U) {
      el.innerHTML = `<h4>Palpitations work-up</h4>
<div class="row">${sel("freq", "How often?", [["daily", "Daily"], ["weekly", "Weekly"], ["rare", "Monthly or rarer"]])}</div>
<div class="checks">${chk("sync", "Syncope or near-syncope")}${chk("ex", "During exercise")}${chk("hd", "Known heart disease / murmur / heart failure")}${chk("fam", "Family history of sudden death &lt; 40 y")}${chk("ecg", "Abnormal ECG (pre-excitation, long QT, Brugada, block, non-specific ST/T)")}${chk("now", "Ongoing now with chest pain, breathlessness or hypotension")}${chk("sudden", "Sudden onset and offset, regular, fast")}${chk("thy", "Weight loss, tremor, heat intolerance")}${chk("drug", "Caffeine, stimulants, salbutamol, decongestants")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, f = U.$("[data-k=freq]", el).value, L = [];
        if (g("now")) L.push("<b>Unstable now</b>: emergency — 12-lead ECG, monitor, treat arrhythmia (see arrhythmia-adult).");
        const red = ["sync", "ex", "hd", "fam", "ecg"].filter(g).length;
        if (red) L.push(`<b>${red} red flag(s)</b>: urgent cardiology review; echo; monitoring (AAFP/Merck).`);
        else L.push("No red flags: low risk — TSH, FBC, electrolytes; reassure if ECG normal.");
        L.push(f === "daily" ? "Monitor: 24–48 h Holter (daily symptoms)." : "Monitor: 2-week event recorder or patch (symptoms less than daily) — more efficient than Holter.");
        if (g("sudden")) L.push("Sudden regular episodes: SVT likely — teach vagal manoeuvres; ECG during episode.");
        if (g("thy")) L.push("Check TSH — thyrotoxicosis.");
        if (g("drug")) L.push("Reduce/stop stimulant drugs and caffeine.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    sobwork(el, U) {
      el.innerHTML = `<h4>Acute breathlessness triage</h4>
<div class="row">${num("spo2", "SpO₂ (%)", "e.g. 90")}${num("rr", "Resp. rate /min", "e.g. 28")}${num("sbp", "Systolic BP", "e.g. 110")}</div>
<div class="checks">${chk("copd", "COPD / CO₂ retention risk")}${chk("orth", "Orthopnoea, crackles, raised JVP")}${chk("pe", "Sudden onset, pleuritic pain or leg swelling")}${chk("ptx", "Unilateral absent breath sounds")}${chk("whz", "Wheeze")}${chk("fev", "Fever, focal crackles")}${chk("str", "Stridor, urticaria, lip swelling")}${chk("cp", "Central chest pain")}${chk("conf", "Confusion / cannot speak sentences")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const s = n("spo2"), rr = n("rr"), bp = n("sbp");
        if ((!isNaN(s) && (s < 50 || s > 100)) || (!isNaN(rr) && (rr < 4 || rr > 70)) || (!isNaN(bp) && (bp < 40 || bp > 280))) { out.innerHTML = ul(["Check the values entered."]); return; }
        const danger = (s < 92) || (rr > 30) || (bp < 90) || g("conf");
        L.push(danger ? "<b>Danger signs</b>: resuscitation area, senior help, continuous monitoring." : "No danger signs entered: assess promptly; ECG and CXR early.");
        L.push(g("copd") ? "Oxygen target 88–92% (CO₂ retention risk)." : "Oxygen target 94–98%.");
        if (g("str")) L.push("Stridor/urticaria: <b>anaphylaxis or airway obstruction</b> — IM adrenaline, airway help.");
        if (g("ptx")) L.push("Absent breath sounds: pneumothorax — decompress if tension (hypotension).");
        if (g("orth")) L.push("Heart failure features: sit up, furosemide, BNP, echo.");
        if (g("pe")) L.push("PE possible: Wells score; CTPA or empirical anticoagulation if high probability.");
        if (g("whz")) L.push("Wheeze: nebulised salbutamol; asthma/COPD pathway.");
        if (g("fev")) L.push("Fever/crackles: pneumonia — CURB-65, antibiotics.");
        if (g("cp")) L.push("Chest pain: ECG now — ACS.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    heartscore(el, U) {
      const o = [["0", "0"], ["1", "1"], ["2", "2"]];
      el.innerHTML = `<h4>HEART score</h4>
<div class="row">${sel("h", "History", [["0", "Slightly suspicious (0)"], ["1", "Moderately suspicious (1)"], ["2", "Highly suspicious (2)"]])}${sel("e", "ECG", [["0", "Normal (0)"], ["1", "Non-specific repolarisation / LBBB / LVH (1)"], ["2", "Significant ST deviation (2)"]])}</div>
<div class="row">${num("age", "Age (years)", "e.g. 58")}${sel("r", "Risk factors", [["0", "None known (0)"], ["1", "1–2 risk factors (1)"], ["2", "≥ 3, or known atherosclerotic disease (2)"]])}${sel("t", "Troponin", [["0", "≤ normal limit (0)"], ["1", "1–3 × limit (1)"], ["2", "&gt; 3 × limit (2)"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseInt(U.$(`[data-k=${k}]`, el).value, 10), age = parseFloat(U.$("[data-k=age]", el).value);
        if (isNaN(age)) { out.innerHTML = ul(["Enter age."]); return; }
        if (age < 18 || age > 110) { out.innerHTML = ul(["Check age (18–110)."]); return; }
        const a = age >= 65 ? 2 : age >= 45 ? 1 : 0, s = v("h") + v("e") + a + v("r") + v("t");
        const band = s <= 3 ? "<b>Low (0–3)</b>: with serial troponins negative, early discharge with follow-up is usually appropriate." : s <= 6 ? "<b>Moderate (4–6)</b>: observe, serial troponin, further testing/cardiology." : "<b>High (7–10)</b>: early invasive strategy — cardiology now.";
        out.innerHTML = ul([`Score <b>${s}</b> (age points ${a}).`, band, "Not for STEMI; always use with serial (hs-)troponin and clinical judgement (AHA/ACC 2021; score bands from original HEART score)."]);
      };
      wire(el, go);
    },

    chrdiarrhoea(el, U) {
      el.innerHTML = `<h4>Chronic diarrhoea pathway</h4>
<div class="row">${num("age", "Age (years)", "e.g. 35")}${sel("cal", "Faecal calprotectin", [["na", "Not done"], ["n", "Normal"], ["h", "Raised"]])}${sel("tt", "Coeliac serology", [["na", "Not done"], ["n", "Negative"], ["p", "Positive"]])}</div>
<div class="checks">${chk("blood", "Rectal bleeding / FIT positive")}${chk("wt", "Weight loss")}${chk("noc", "Nocturnal diarrhoea")}${chk("anaem", "Iron-deficiency anaemia")}${chk("fh", "Family history of bowel cancer or IBD")}${chk("fat", "Pale, greasy stools")}${chk("hiv", "HIV positive / risk")}${chk("ova", "Ova/cysts seen or eosinophilia")}${chk("drugs", "Metformin, PPI, magnesium, NSAID, recent antibiotics")}${chk("ibs", "Pain relieved by defecation, bloating")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, v = k => U.$(`[data-k=${k}]`, el).value, age = parseFloat(v("age")), L = [];
        if (!isNaN(age) && (age < 16 || age > 110)) { out.innerHTML = ul(["Adult tool: age 16–110."]); return; }
        const alarm = g("blood") || g("wt") || g("noc") || g("anaem") || g("fh") || age >= 50 || v("cal") === "h";
        if (g("ova")) L.push("Parasites/eosinophilia: treat (Giardia — metronidazole/tinidazole; Strongyloides — ivermectin) before steroids.");
        if (g("hiv")) L.push("HIV: stool for Cryptosporidium/Isospora/microsporidia; CD4; see hiv-adult.");
        if (v("tt") === "p") L.push("Positive coeliac serology: duodenal biopsy on gluten diet.");
        if (g("fat")) L.push("Steatorrhoea: faecal elastase, pancreatic imaging (MRI preferred), consider alcohol.");
        if (g("drugs")) L.push("Review drugs; C. difficile test if recent antibiotics.");
        if (alarm) L.push("<b>Alarm features / raised calprotectin / age ≥ 50</b>: colonoscopy with biopsies (include TB culture/histology in Bhutan).");
        else if (g("ibs") && v("cal") === "n" && v("tt") !== "p") L.push("No alarms, normal calprotectin, negative coeliac: <b>IBS-D</b> likely — diet, loperamide, consider bile acid diarrhoea.");
        else L.push("Baseline: FBC, CRP, TSH, coeliac serology, stool microscopy ×3, calprotectin, FIT (BSG 2018).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vomitwork(el, U) {
      el.innerHTML = `<h4>Antiemetic selector</h4>
<div class="row">${sel("c", "Likely cause", [["ge", "Gastroenteritis / GI irritation"], ["po", "Postoperative"], ["vest", "Vestibular / motion"], ["stasis", "Gastric stasis / gastroparesis"], ["mig", "Migraine"], ["drug", "Drug/opioid/metabolic (CTZ)"], ["preg", "Pregnancy"], ["obst", "Bowel obstruction"], ["unk", "Unknown"]])}</div>
<div class="checks">${chk("qt", "Long QT / QT drugs")}${chk("park", "Parkinson's disease")}${chk("young", "Age &lt; 20")}${chk("alarm", "Alarm features (severe pain, blood, neuro signs, dehydration)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const c = U.$("[data-k=c]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("alarm")) L.push("<b>Alarm features</b>: find the cause (obstruction, raised ICP, DKA, MI, pregnancy) before relying on antiemetics.");
        const m = { ge: "5-HT3 antagonist (ondansetron)", po: "5-HT3 antagonist (ondansetron)", vest: "Antihistamine/anticholinergic (promethazine, cyclizine, hyoscine)", stasis: "Prokinetic (metoclopramide, domperidone)", mig: "Metoclopramide (with aspirin/NSAID)", drug: "Dopamine antagonist (haloperidol, metoclopramide)", preg: "See hyperemesis-preg (antihistamine first-line)", obst: "No prokinetic. NG tube, surgery; haloperidol/cyclizine in palliative obstruction", unk: "5-HT3 or dopamine antagonist" };
        L.push("Suggested class: <b>" + m[c] + "</b> (AAFP 2004/2024).");
        if (g("qt") && /ondansetron|haloperidol|domperidone/.test(m[c])) L.push("QT risk: ECG first or choose another class.");
        if ((g("park") || g("young")) && /metoclopramide|haloperidol/.test(m[c])) L.push("Avoid dopamine antagonists in Parkinson's; young people have higher dystonia risk with metoclopramide.");
        L.push("Use the shortest course needed; rehydrate.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
