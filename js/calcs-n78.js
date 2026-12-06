/* New-disease batch N-78 calculators (7 Dec 2026, session f75a768b). File: js/calcs-n78.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  dystclass(el, U) {
    el.innerHTML = `<h4>Dystonia — body distribution and next step</h4><div class="row"><label>Age at onset (years)<input type="number" data-k="age" min="0" max="100" step="1"></label></div><div class="checks">${chk("eye", "Eyelids (blepharospasm)")}${chk("jaw", "Jaw / mouth / tongue")}${chk("lar", "Larynx (voice)")}${chk("neck", "Neck")}${chk("ra", "Right arm")}${chk("la", "Left arm")}${chk("tr", "Trunk")}${chk("rl", "Right leg")}${chk("ll", "Left leg")}${chk("task", "Only during a specific task")}${chk("diur", "Worse later in day, better after sleep")}${chk("drug", "On antipsychotic / metoclopramide / prochlorperazine")}${chk("other", "Other neuro signs (parkinsonism, ataxia, cognitive, liver)")}</div><div class="out" aria-live="polite"></div>`;
    const adj = { eye: ["jaw"], jaw: ["eye", "lar", "neck"], lar: ["jaw", "neck"], neck: ["jaw", "lar", "ra", "la", "tr"], ra: ["neck", "tr"], la: ["neck", "tr"], tr: ["neck", "ra", "la", "rl", "ll"], rl: ["tr"], ll: ["tr"] };
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const R = Object.keys(adj).filter(c), age = parseFloat(g("age").value);
      let dist = "";
      if (!R.length) dist = "Tick the affected body regions.";
      else if (R.length === 1) dist = "<b>Focal</b> dystonia.";
      else if (c("tr") && R.length >= 3) dist = "<b>Generalised</b> dystonia (trunk + ≥ 2 other parts).";
      else if (R.length === 2 && ((c("ra") && c("rl")) || (c("la") && c("ll")))) dist = "<b>Hemidystonia</b> — look for a structural lesion (stroke, tumour) in the opposite hemisphere.";
      else {
        const seen = new Set([R[0]]), st = [R[0]];
        while (st.length) { const x = st.pop(); adj[x].forEach(y => { if (R.includes(y) && !seen.has(y)) { seen.add(y); st.push(y); } }); }
        dist = seen.size === R.length ? "<b>Segmental</b> dystonia (contiguous parts)." : "<b>Multifocal</b> dystonia (non-contiguous parts).";
      }
      L.push(dist);
      if (c("drug")) L.push("<b>Drug-induced dystonia likely</b> — stop or reduce the drug; acute reactions respond to a parenteral anticholinergic.");
      const kid = !isNaN(age) && age < 20;
      if (kid || c("diur")) L.push("<b>Levodopa trial</b> (≥ 1 month; up to 4–5 mg/kg/day children, 300–400 mg/day adults) — dopa-responsive dystonia must not be missed.");
      if (kid || c("other")) L.push("Young onset or combined signs: check caeruloplasmin, copper, slit-lamp (Wilson) and MRI brain.");
      if (c("task")) L.push("Task-specific dystonia (e.g. writer's cramp) — botulinum toxin, adaptive grips.");
      if (R.length === 1 || (R.length === 2 && !c("tr"))) L.push("Focal/segmental: botulinum toxin into the affected muscles every 3–4 months (not sooner).");
      if (R.length >= 3 || c("tr")) L.push("Generalised: trihexyphenidyl — start low, go slow (benefit may take 2–4 weeks); add baclofen or clonazepam; GPi DBS if refractory.");
      if (!isNaN(age) && age >= 20 && R.length === 1 && (c("tr") || c("rl") || c("ll"))) L.push("Adult-onset leg or trunk dystonia is unusual — consider Parkinson disease or a secondary cause.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ppsort(el, U) {
    el.innerHTML = `<h4>Periodic paralysis — type and acute potassium</h4><div class="row"><label>Serum K⁺ in attack (mmol/L)<input type="number" data-k="k" min="1" max="9" step="0.1"></label><label>Weight (kg)<input type="number" data-k="wt" min="3" max="200" step="1"></label><label>Age at first attack (years)<input type="number" data-k="age" min="0" max="90" step="1"></label></div><div class="checks">${chk("carb", "After carbohydrate meal / rest after exercise / alcohol")}${chk("fast", "After fasting or cold; short frequent attacks")}${chk("myo", "Myotonia (stiffness, eyelid lag)")}${chk("thy", "Tremor, palpitations, weight loss, low TSH")}${chk("qt", "Long QT / ventricular ectopy / dysmorphic features")}${chk("bulb", "Ptosis, swallowing or breathing affected")}${chk("sens", "Sensory loss or persistent weakness")}${chk("swal", "Cannot swallow tablets/liquid")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const k = parseFloat(g("k").value), wt = parseFloat(g("wt").value), age = parseFloat(g("age").value);
      if (c("bulb") || c("sens")) L.push("<b>Atypical</b> — bulbar/respiratory or sensory involvement is not periodic paralysis: consider GBS, myasthenia, botulism.");
      if (c("qt")) L.push("<b>Andersen-Tawil syndrome</b> possible — ECG monitoring, cardiology; arrhythmia risk.");
      if (c("thy")) L.push("<b>Thyrotoxic periodic paralysis</b> likely — check TSH/free T4; propranolol; make euthyroid.");
      if (!isNaN(k)) {
        if (k < 3.5) {
          L.push(`Hypokalaemic attack (K⁺ ${k}). ${c("thy") ? "" : "Primary HypoPP if onset young and secondary causes excluded."}`);
          if (!isNaN(wt)) L.push(`Oral KCl <b>${(0.2 * wt).toFixed(0)}–${(0.4 * wt).toFixed(0)} mmol every 30 min</b> (0.2–0.4 mmol/kg), max 200–250 mmol/day; avoid slow-release. Recheck K⁺ often.`);
          if (c("swal")) L.push("IV only if cannot swallow: 40 mmol/L in 5% mannitol, ≤ 20 mmol/h, ≤ 200 mmol/day, ECG monitored. <b>Avoid glucose or saline</b> carriers.");
          L.push("K⁺ is shifted into muscle, not lost — rebound hyperkalaemia possible with large doses.");
        } else if (k > 5) L.push(`Hyperkalaemic attack (K⁺ ${k}): light exercise, carbohydrate snack, inhaled salbutamol; if severe, calcium gluconate and insulin–glucose per protocol.`);
        else L.push(`Normal K⁺ (${k}): consider HyperPP/normokalaemic form or Andersen-Tawil; treat as HyperPP strategies.`);
      } else L.push("Measure K⁺ during the attack.");
      if (c("fast") || c("myo") || (!isNaN(age) && age < 10)) L.push("Features favour <b>hyperkalaemic</b> PP (early onset, fasting, myotonia).");
      if (c("carb") && !c("thy")) L.push("Triggers favour <b>hypokalaemic</b> PP — avoid high-carbohydrate/high-salt meals, alcohol, rest after strenuous exercise.");
      L.push("Prevention: acetazolamide or dichlorphenamide (specialist); ECG for all.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  dm1review(el, U) {
    el.innerHTML = `<h4>Myotonic dystrophy type 1 — annual review triggers</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="1"></label><label>Heart rate (/min)<input type="number" data-k="hr" min="20" max="200" step="1"></label><label>PR interval (ms)<input type="number" data-k="pr" min="60" max="500" step="5"></label><label>QRS duration (ms)<input type="number" data-k="qrs" min="40" max="250" step="5"></label><label>FVC (% predicted)<input type="number" data-k="fvc" min="5" max="150" step="1"></label><label>Peak cough flow (L/min)<input type="number" data-k="pcf" min="0" max="900" step="10"></label><label>Max inspiratory pressure (cmH₂O)<input type="number" data-k="mip" min="0" max="200" step="1"></label></div><div class="checks">${chk("arr", "AF/flutter, fascicular block, Q waves or ventricular ectopy on ECG")}${chk("sym", "Syncope, palpitations, chest pain or breathlessness")}${chk("cardev", "Already had cardiology evaluation")}${chk("inf", "Recurrent chest infections / loud snoring")}${chk("sleep", "Daytime sleepiness")}${chk("surg", "Surgery or sedation planned")}${chk("preg", "Pregnant")}${chk("myo", "Myotonia limits function (considering mexiletine)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const v = k => parseFloat(g(k).value), age = v("age"), hr = v("hr"), pr = v("pr"), qrs = v("qrs"), fvc = v("fvc"), pcf = v("pcf"), mip = v("mip");
      const ecg = [];
      if (!isNaN(hr) && hr < 50) ecg.push(`rate ${hr} < 50`);
      if (!isNaN(pr) && pr > 200) ecg.push(`PR ${pr} > 200 ms`);
      if (!isNaN(qrs) && qrs > 100) ecg.push(`QRS ${qrs} > 100 ms`);
      if (c("arr")) ecg.push("arrhythmia/conduction pattern");
      const cardiac = ecg.length > 0;
      if (cardiac || c("sym")) L.push(`<b>Cardiac involvement${ecg.length ? " (" + ecg.join(", ") + ")" : ""}${c("sym") ? " + symptoms" : ""}</b> — refer to cardiology (conduction disease, pacemaker/ICD).`);
      else if (!isNaN(age) && age > 40 && !c("cardev")) L.push("Age over 40 without cardiac evaluation — refer to cardiology.");
      else L.push("No ECG trigger entered — repeat ECG every 1–2 years.");
      const resp = [];
      if (!isNaN(fvc) && fvc < 50) resp.push(`FVC ${fvc}% < 50%`);
      if (!isNaN(pcf) && pcf <= 270) resp.push(`cough flow ${pcf} ≤ 270 L/min`);
      if (!isNaN(mip) && mip < 60) resp.push(`MIP ${mip} < 60 cmH₂O`);
      if (c("inf")) resp.push("infections/snoring");
      L.push(resp.length ? `<b>Respiratory referral</b> (${resp.join(", ")}) — consider NIV; give oxygen only with NIV.` : "Respiratory: repeat FVC (sitting and supine) at least yearly.");
      if (c("sleep")) L.push("Sleepiness: Epworth score, sleep study; check supine FVC; modafinil if central cause.");
      if (c("surg")) L.push("<b>Anaesthetic risk</b> even in mild DM1 — warn the anaesthetist; minimise opioids/sedatives; monitor closely after surgery.");
      if (c("preg")) L.push("Pregnancy: high-risk care — miscarriage, preterm birth, 3rd-trimester respiratory failure, failed labour; baby may have congenital DM1.");
      if (c("myo")) L.push(cardiac ? "Mexiletine is <b>contraindicated</b> with cardiac involvement — consider other options with specialist." : "Mexiletine may be considered for limiting myotonia after cardiology review of the ECG.");
      L.push("Every year: slit-lamp (cataract), HbA1c/fasting glucose, LFT; TSH at least every 3 years; routine cancer screening.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  cmtsort(el, U) {
    el.innerHTML = `<h4>Hereditary neuropathy — type and first gene test</h4><div class="row">${sel("ncs", "Nerve conduction", [["na", "Not done"], ["slow", "Uniformly slowed (demyelinating)"], ["int", "Intermediate slowing"], ["ax", "Near-normal speed, low amplitudes (axonal)"]])}${sel("inh", "Family pattern", [["ad", "Parent and child affected (incl. male-to-male)"], ["x", "Males worse, no male-to-male transmission"], ["ar", "Siblings only / consanguinity"], ["sp", "No family history known"]])}<label>Age at onset (years)<input type="number" data-k="age" min="0" max="90" step="1"></label></div><div class="checks">${chk("cav", "High arches / hammertoes")}${chk("drop", "Footdrop, distal wasting")}${chk("focal", "Recurrent painless focal palsies (peroneal, ulnar) after pressure")}${chk("ulc", "Painless foot ulcers, loss of pain/temperature, autonomic signs")}${chk("cidp", "Subacute or relapsing course, proximal weakness, or high CSF protein")}${chk("vinc", "Vincristine planned or given")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const ncs = g("ncs").value, inh = g("inh").value, age = parseFloat(g("age").value);
      if (c("focal")) L.push("<b>HNPP</b> likely — PMP22 deletion test; avoid pressure/leaning on elbows and crossing legs; most palsies recover, surgery only if persistent.");
      if (c("ulc")) L.push("<b>Hereditary sensory and autonomic neuropathy</b> — foot protection, ulcer and osteomyelitis care.");
      if (c("cidp")) L.push("<b>Red flag for acquired neuropathy</b> (CIDP) — but CMT is often misdiagnosed as CIDP; examine relatives before immunotherapy.");
      if (ncs === "na") L.push("Arrange nerve conduction studies — they decide the type.");
      if (ncs === "slow") L.push(inh === "x" ? "Demyelinating with X-linked pattern — test <b>GJB1</b> (CMTX1)." : inh === "ar" ? "Recessive demyelinating — <b>CMT4</b>; gene panel." : (!isNaN(age) && age < 2) ? "Very early severe demyelinating — consider <b>CMT3 / Dejerine-Sottas</b>; panel." : "<b>CMT1</b> — test <b>PMP22 duplication</b> first (70–80% of CMT1).");
      if (ncs === "int") L.push("Intermediate NCV — <b>CMTX1 (GJB1)</b> most relevant, especially if males more affected.");
      if (ncs === "ax") L.push("Axonal — <b>CMT2</b>; MFN2 commonest (CMT2A); gene panel or exome.");
      if (c("cav") || c("drop")) L.push("Function: insoles/AFOs, stretching, moderate strengthening and aerobic exercise; orthopaedic review of feet.");
      if (c("vinc")) L.push("<b>Vincristine</b> can cause severe GBS-like neuropathy in CMT — discuss alternatives with oncology.");
      L.push("Pain: neuropathic agents (amitriptyline, gabapentin), avoid opioids. Genetic counselling for family.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ataxsort(el, U) {
    el.innerHTML = `<h4>Ataxia — cause sorter</h4><div class="row">${sel("tempo", "Onset", [["chr", "Slowly progressive (months–years)"], ["sub", "Subacute (weeks)"], ["acu", "Sudden (minutes–days)"]])}${sel("fam", "Family history", [["none", "None known"], ["ad", "Parent affected (dominant)"], ["ar", "Sibling only / consanguinity"]])}<label>Age at onset (years)<input type="number" data-k="age" min="0" max="100" step="1"></label></div><div class="checks">${chk("alc", "Heavy alcohol use")}${chk("drug", "Phenytoin, lithium, sedatives, solvents")}${chk("areflex", "Absent reflexes + lost vibration/position")}${chk("heart", "Cardiomyopathy, diabetes, scoliosis or pes cavus")}${chk("tel", "Eye/skin telangiectasia, recurrent infections")}${chk("park", "Parkinsonism, ophthalmoplegia or dystonia")}${chk("gi", "Malabsorption, diarrhoea, weight loss")}${chk("ca", "Known or suspected cancer (breast, ovary, lung)")}${chk("vir", "Child after viral illness")}${chk("head", "Headache, vomiting, papilloedema")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const tempo = g("tempo").value, fam = g("fam").value, age = parseFloat(g("age").value);
      if (tempo === "acu" || c("head")) L.push("<b>Urgent imaging</b> — cerebellar stroke, haemorrhage or posterior fossa mass can compress the brainstem.");
      if (c("vir") && tempo !== "chr") L.push("Post-viral acute cerebellar ataxia of childhood — usually recovers; image if atypical.");
      if (c("alc")) L.push("Alcohol: give thiamine, stop alcohol — commonest cause of cerebellar degeneration.");
      if (c("drug")) L.push("Drug/toxin cause — check phenytoin/lithium levels; stop or adjust.");
      if (c("gi")) L.push("Check coeliac serology and vitamin E (malabsorption).");
      if (tempo === "sub" && c("ca")) L.push("<b>Paraneoplastic cerebellar degeneration</b> — anti-Yo (PCA-1) and other antibodies; search for tumour.");
      else if (tempo === "sub") L.push("Subacute course: also MS, paraneoplastic, hypothyroid, thiamine deficiency — MRI and labs.");
      const young = !isNaN(age) && age < 25;
      if ((c("areflex") || c("heart")) && (young || fam === "ar")) L.push("<b>Friedreich ataxia</b> pattern — FXN GAA repeat test; ECG + echo and HbA1c at diagnosis and yearly.");
      if (c("tel")) L.push("<b>Ataxia-telangiectasia</b> — immunodeficiency and cancer risk; specialist referral.");
      if (fam === "ad" || c("park")) L.push("Dominant/combined pattern — <b>spinocerebellar ataxia</b> (SCA3 commonest worldwide); SCA panel.");
      if (tempo === "chr" && fam === "none" && !isNaN(age) && age > 50 && c("park")) L.push("Late onset with parkinsonism — consider multiple system atrophy.");
      L.push("Everyone: MRI brain, TSH, B12, vitamin E; rehab ≥ 3 days/week with balance and endurance work; gait aids.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
