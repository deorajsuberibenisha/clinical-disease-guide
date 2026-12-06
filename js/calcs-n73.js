/* New-disease batch N-73 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n73.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  goitreplan(el, U) {
    el.innerHTML = `<h4>Goitre / thyroid nodule work-up (Merck 2026, ACR TI-RADS)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="1" max="110"></label>${sel("tsh", "TSH", [["", "Not done"], ["low", "Low"], ["norm", "Normal"], ["high", "High"]])}<label>Largest nodule (cm, ultrasound)<input type="number" data-k="sz" min="0" max="15" step="0.1"></label>${sel("tr", "TI-RADS category", [["0", "Not graded / no nodule"], ["1", "TR1 benign"], ["2", "TR2 not suspicious"], ["3", "TR3 mildly suspicious"], ["4", "TR4 moderately suspicious"], ["5", "TR5 highly suspicious"]])}</div><div class="checks">${chk("cyst", "Purely cystic")}${chk("comp", "Compression: dysphagia, breathlessness, stridor")}${chk("hoarse", "Hoarseness")}${chk("hard", "Hard/fixed or neck nodes")}${chk("rad", "Childhood neck radiation")}${chk("fam", "Family history thyroid cancer/MEN")}${chk("grow", "Rapid growth")}${chk("iod", "Iodine-deficient diet / non-iodised salt")}${chk("preg", "Pregnant")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value), tsh = g("tsh").value, sz = parseFloat(g("sz").value), tr = +g("tr").value;
      if (c("comp")) L.push("<b>Compressive symptoms — urgent surgical referral; assess airway; CT for retrosternal extension.</b>");
      const red = ["hoarse", "hard", "rad", "fam", "grow"].filter(c);
      if (red.length) L.push(`<b>Cancer risk features: ${red.length}</b> — lower threshold for FNA and surgical review.`);
      if (!isNaN(age) && age > 55) L.push("Age > 55 is a cancer risk factor.");
      if (!tsh) L.push("Step 1: check TSH.");
      else if (tsh === "low") L.push("TSH low: radioiodine scan — hot (autonomous) nodule is seldom malignant; treat hyperthyroidism (radioiodine/surgery).");
      else if (tsh === "high") L.push("TSH high: check antibodies (Hashimoto); thyroxine replacement may shrink goitre/nodules. Still ultrasound discrete nodules.");
      else L.push("TSH normal: thyroid ultrasound.");
      if (tsh && tsh !== "low") {
        if (c("cyst")) L.push("Purely cystic: FNA not recommended (may aspirate if symptomatic).");
        else if (isNaN(sz) || !tr) L.push("Enter nodule size and TI-RADS for FNA decision.");
        else if ((tr === 5 && sz > 1) || (tr === 4 && sz > 1.5)) L.push(`<b>FNA indicated</b> (TR${tr}, ${sz} cm). Report by Bethesda: II benign, III–IV indeterminate (repeat/molecular/calcitonin), V–VI → surgery.`);
        else if (sz < 1) L.push("< 1 cm: FNA not generally recommended — follow clinically" + (red.length ? " (specialist may biopsy given risk features)." : "."));
        else L.push(`TR${tr}, ${sz} cm: below Merck FNA thresholds (TR5 > 1 cm, TR4 > 1.5 cm) — periodic exam, repeat ultrasound if growth.` + (tr === 3 ? " ACR TI-RADS also biopsies larger TR3 nodules — check local protocol." : ""));
      }
      if (c("iod")) L.push("Iodine deficiency: iodised salt for household; stop goitrogens (cassava, cabbage); iodised oil in severe areas.");
      if (c("preg")) L.push("Pregnancy: needs 220 µg iodine/day; radioiodine scanning contraindicated — ultrasound/FNA only.");
      if (tsh === "norm" && !isNaN(age)) L.push(age < 40 ? "Euthyroid diffuse goitre in a younger patient: levothyroxine 100–150 mcg to low-normal TSH may shrink it (Merck)." : "Older patient with nodular goitre: avoid levothyroxine suppression (risk of hyperthyroidism).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.filter(Boolean).map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  larynxplan(el, U) {
    el.innerHTML = `<h4>Laryngeal cancer: referral and stage-based plan (Merck 2024, KSTHNS 2017)</h4><div class="row"><label>Hoarseness duration (weeks)<input type="number" data-k="wk" min="0" max="200"></label><label>Pack-years<input type="number" data-k="py" min="0" max="200"></label>${sel("site", "Site (if diagnosed)", [["", "Not yet diagnosed"], ["g", "Glottic"], ["s", "Supraglottic"], ["sub", "Subglottic"]])}${sel("t", "T category", [["", "—"], ["12", "T1–T2 (early)"], ["3", "T3 (e.g. fixed cord)"], ["4", "T4 (cartilage destruction / beyond larynx)"]])}${sel("n", "Neck nodes", [["0", "N0"], ["1", "N+"]])}</div><div class="checks">${chk("str", "Stridor / breathing difficulty")}${chk("dys", "Dysphagia or ear pain")}${chk("lump", "Neck lump")}${chk("m1", "Distant metastases (lung/liver)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const wk = parseFloat(g("wk").value), py = parseFloat(g("py").value), site = g("site").value, t = g("t").value, n = g("n").value;
      if (c("str")) L.push("<b>Stridor: airway emergency — ENT/anaesthesia now; may need tracheostomy.</b>");
      if (!site) {
        if (!isNaN(wk) && wk >= 2) L.push(`<b>Hoarseness ${wk} weeks: refer for laryngoscopy by a head and neck specialist</b> (Merck: > 2–3 weeks).`);
        else L.push("Hoarseness < 2 weeks: review; refer if persisting beyond 2–3 weeks or red flags.");
        if (c("dys") || c("lump")) L.push("Dysphagia, otalgia or neck mass: refer without delay (possible supraglottic cancer).");
        if (!isNaN(py) && py >= 15) L.push(`${py} pack-years: high risk (15 pack-years ≈ 30-fold risk).`);
      } else {
        L.push("Work-up: operative endoscopy + biopsy (look for second primary, up to 10%), contrast CT neck, chest imaging ± PET; MDT.");
        if (c("m1")) L.push("<b>Distant metastases: systemic therapy/palliative care; 5-year relative survival ~34%.</b>");
        else if (t === "12") L.push(site === "g" ? "Early glottic: transoral laser excision or RT — similar cure, voice preserved; 5-year survival 85–95%. Elective neck dissection not routine if N0." : site === "s" ? "Early supraglottic: RT or partial/laser laryngectomy; treat the neck (consider elective ipsilateral neck dissection)." : "Early subglottic: RT is mainstay.");
        else if (t === "3") L.push("T3: radiotherapy ± chemotherapy (larynx preservation); salvage laryngectomy if failure." + (site === "g" ? " Consider elective neck dissection (levels II–IV) if N0." : ""));
        else if (t === "4") L.push("T4 with cartilage destruction/extralaryngeal spread: total laryngectomy + neck dissection, then RT ± chemo (some minimally invasive T4: chemoRT).");
        if (n === "1" && !c("m1")) L.push("N+: treat neck (dissection and/or RT); regional disease 5-year survival ~48%." + (site === "s" ? " Supraglottic: consider contralateral neck." : ""));
        L.push("Stop smoking now; baseline TSH; plan speech and swallow rehab; follow-up 1–3-monthly in year 1, 2–6-monthly in year 2, ≥ 5 years.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  npcstage(el, U) {
    el.innerHTML = `<h4>Nasopharyngeal cancer — AJCC 8 stage and treatment (Merck 2024, SEOM-TTCC 2025)</h4><div class="row">${sel("t", "Primary tumour (T)", [["1", "T1 nasopharynx ± oropharynx/nasal cavity, no parapharyngeal"], ["2", "T2 parapharyngeal space / adjacent soft tissue"], ["3", "T3 skull base bone, cervical vertebra, pterygoid, sinuses"], ["4", "T4 intracranial, cranial nerves, hypopharynx, orbit, parotid"]])}${sel("n", "Nodes (N)", [["0", "N0 none"], ["1", "N1 unilateral cervical or bilateral retropharyngeal ≤ 6 cm"], ["2", "N2 bilateral cervical ≤ 6 cm"], ["3", "N3 > 6 cm and/or below cricoid"]])}${sel("m", "Metastasis (M)", [["0", "M0"], ["1", "M1"]])}</div><div class="checks">${chk("ebv", "Pre-treatment EBV DNA > 4000 copies/mL")}${chk("bulky", "Bulky T2")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const t = +g("t").value, n = +g("n").value, m = +g("m").value;
      let st;
      if (m) st = "IVB"; else if (n === 3 || t === 4) st = "IVA"; else if (t === 3 || n === 2) st = "III"; else if (t === 2 || n === 1) st = "II"; else st = "I";
      L.push(`<b>T${t} N${n} M${m} → Stage ${st}</b>`);
      const os = { I: "82%", II: "72%", IVA: "49% (stage IV)", IVB: "49% (stage IV, lower if metastatic)", III: "" }[st];
      if (os) L.push(`5-year overall survival (SEOM): ${os}.`);
      if (st === "I") L.push("IMRT alone (70 Gy/33–35 fractions; both necks II–V + retropharyngeal).");
      else if (st === "II") L.push((n === 1 || c("bulky") || c("ebv")) ? "IMRT + concurrent cisplatin (N1, bulky T2 or high EBV DNA)." : "IMRT alone; concurrent cisplatin optional.");
      else if (st === "IVB") L.push("Metastatic: gemcitabine–cisplatin + anti-PD-1 antibody; consider locoregional RT in selected; palliative care.");
      else L.push("Locally advanced: induction gemcitabine–cisplatin then IMRT + cisplatin 100 mg/m² 3-weekly; adjuvant capecitabine if high risk." + (t === 4 && n === 0 ? " T4N0: initial CRT may be considered." : ""));
      L.push("Before RT: dental assessment, nutrition, hearing and thyroid baseline. Follow-up 3–4-monthly in year 1 with fibroscopy; yearly TSH.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  epigcroup(el, U) {
    el.innerHTML = `<h4>Stridor: epiglottitis or croup? (Merck 2026, IMNCI 2024)</h4><div class="row"><label>Age (years; months ÷ 12)<input type="number" data-k="age" min="0" max="100" step="0.1"></label><label>Weight (kg)<input type="number" data-k="wt" min="2" max="150" step="0.5"></label></div><div class="checks">${chk("drool", "Drooling / cannot swallow saliva")}${chk("bark", "Barking cough")}${chk("tox", "Toxic, high fever")}${chk("abrupt", "Abrupt onset (hours)")}${chk("tri", "Tripod posture")}${chk("vac", "Fully Hib (pentavalent) vaccinated")}${chk("memb", "Grey membrane / bull neck")}${chk("choke", "Sudden choking episode")}${chk("arrest", "Exhausted, cyanosed, falling silent")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value), wt = parseFloat(g("wt").value);
      if (c("arrest")) L.push("<b>Impending arrest: bag-mask ventilate with 100% O₂ and call the most experienced airway operator now.</b>");
      let e = 0, k = 0;
      if (c("drool")) e += 2; if (c("tox")) e++; if (c("abrupt")) e++; if (c("tri")) e++; if (!c("bark")) e++; else k += 2;
      if (!isNaN(age)) { if (age >= 0.5 && age <= 3) k++; if (age >= 2 && age <= 8 || age >= 15) e++; }
      if (!c("vac")) e++;
      if (c("memb")) L.push("<b>Grey membrane/bull neck: think diphtheria</b> — isolate, antitoxin, refer.");
      if (c("choke")) L.push("<b>Sudden choking: foreign body</b> — do not blind sweep; paediatric choking algorithm/ENT.");
      if (c("drool") && !c("bark")) L.push("<b>Drooling without barking cough — highly suggestive of epiglottitis.</b>");
      L.push(`Features favouring epiglottitis: ${e}; croup: ${k}.`);
      if (e > k) {
        L.push("<b>Treat as epiglottitis:</b> keep upright and calm, humidified O₂, NO throat examination, no X-ray trip, no forced cannulation; call anaesthesia + ENT; secure airway in theatre (adults: ICU/fibreoptic).");
        if (!isNaN(wt)) { const lo = Math.min(50 * wt, 2000), hi = Math.min(75 * wt, 2000); L.push(`After airway secured: ceftriaxone ${lo.toFixed(0)}–${hi.toFixed(0)} mg IV once daily (50–75 mg/kg, max 2 g); blood and epiglottic cultures.`); }
        else L.push("Enter weight for ceftriaxone dose.");
      } else L.push("Pattern favours croup — oral dexamethasone, nebulised adrenaline if stridor at rest; reassess for toxicity (bacterial tracheitis).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  tinnplan(el, U) {
    el.innerHTML = `<h4>Tinnitus work-up (Merck 2025)</h4><div class="row">${sel("side", "Side", [["b", "Both ears"], ["u", "One ear"]])}${sel("kind", "Character", [["c", "Constant tone"], ["p", "Pulsatile (with heartbeat)"], ["k", "Clicking"]])}<label>Duration (months)<input type="number" data-k="mo" min="0" max="600"></label></div><div class="checks">${chk("hl", "Hearing loss (or asymmetric on tuning fork)")}${chk("vert", "Vertigo / imbalance")}${chk("neuro", "Other neurological signs (diplopia, weakness, facial numbness)")}${chk("bruit", "Bruit over neck, mastoid or ear")}${chk("mass", "Red/blue mass behind ear drum")}${chk("wax", "Wax, discharge or foreign body in canal")}${chk("drug", "Aspirin high dose, aminoglycoside, loop diuretic or cisplatin")}${chk("noise", "Loud noise exposure")}${chk("ha", "Headache ± visual blurring (raised ICP?)")}${chk("dist", "Severe distress, insomnia or low mood")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const side = g("side").value, kind = g("kind").value, mo = parseFloat(g("mo").value);
      if (c("neuro")) L.push("<b>Neurological signs: urgent neurological evaluation and MRI.</b>");
      if (c("wax")) L.push("Treat canal cause first (wax removal, otitis treatment), then reassess.");
      L.push("Audiometry for every patient (degree and type of hearing loss).");
      if (kind === "p" || c("bruit")) {
        L.push("<b>Pulsatile/bruit: CT angiography head and neck (arterial + venous phases, bone windows).</b> DSA if aneurysm, dural AVF or AVM suspected; MRA/MRV if CTA normal (~20% unexplained).");
        if (c("ha") && side === "b") L.push("Bilateral pulsatile tinnitus with headache: consider idiopathic intracranial hypertension — fundoscopy.");
      }
      if (c("mass")) L.push("Vascular middle-ear mass (glomus tumour): CT + gadolinium MRI, ENT subspecialist.");
      if (kind === "k") L.push("Clicking: tympanometry and inspect palate for myoclonus; MRI if neurological features.");
      if (side === "u" && (c("hl") || c("vert"))) L.push("<b>Unilateral with hearing loss/dizziness: gadolinium-enhanced MRI of internal auditory canals</b> (exclude vestibular schwannoma/meningioma).");
      else if (side === "u") L.push(!isNaN(mo) && mo > 6 ? "Unilateral > 6 months with normal hearing: MRI now indicated." : "Unilateral, normal hearing and exam: MRI only if it persists > 6 months.");
      if (c("drug")) L.push("Review ototoxic drugs — stop or change if possible; monitor hearing.");
      if (c("noise")) L.push("Noise exposure: hearing protection; audiogram.");
      L.push(c("hl") ? "Hearing aid relieves tinnitus in ~50%; consider aids with masking sound." : "Sound therapy (white noise), reassurance, reduce caffeine.");
      if (c("dist")) L.push("Distress: screen for depression/anxiety; CBT-based tinnitus therapy; use Tinnitus Handicap Inventory.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
