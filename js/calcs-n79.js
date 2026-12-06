/* New-disease batch N-79 calculators (7 Dec 2026, session f75a768b). File: js/calcs-n79.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  lemsplan(el, U) {
    el.innerHTML = `<h4>LEMS — diagnosis and tumour search</h4><div class="row"><label>Post-exercise CMAP increment (%)<input type="number" data-k="inc" min="0" max="1000" step="5"></label>${sel("vgcc", "P/Q VGCC antibody", [["na", "Not done"], ["pos", "Positive"], ["neg", "Negative"]])}${sel("ct", "Tumour search so far", [["none", "None yet"], ["ctneg", "CT chest negative"], ["petneg", "CT + PET negative"], ["found", "Tumour found"]])}</div><div class="checks">${chk("prox", "Proximal leg weakness")}${chk("aref", "Reduced/absent reflexes (improve after contraction)")}${chk("auto", "Dry mouth / impotence / constipation")}${chk("age", "Age 50 or older")}${chk("smk", "Current smoker")}${chk("wt", "Weight loss")}${chk("bulb", "Bulbar symptoms")}${chk("ed", "Erectile dysfunction (men)")}${chk("kps", "Poor performance status")}${chk("sox", "SOX1 antibody positive")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const inc = parseFloat(g("inc").value), vg = g("vgcc").value, ct = g("ct").value;
      const clin = ["prox", "aref", "auto"].filter(c).length;
      L.push(`Clinical triad features: ${clin}/3.`);
      if (!isNaN(inc)) L.push(inc > 100 ? `Increment ${inc}% (> 100%) — <b>diagnostic of a presynaptic disorder</b>.` : inc >= 60 ? `Increment ${inc}% (≥ 60%) — <b>highly suggestive</b> of LEMS.` : `Increment ${inc}% (< 60%) — not supportive; repeat with proper 10 s maximal exercise.`);
      const likely = (clin >= 2 && (vg === "pos" || inc >= 60));
      L.push(likely ? "<b>LEMS likely.</b>" : "LEMS not confirmed — need clinical features plus increment or VGCC antibodies.");
      const risk = ["age", "smk", "wt", "bulb", "ed", "kps"].filter(c).length;
      if (likely || clin >= 2) {
        L.push(`DELTA-P-type risk factors present: ${risk}/6${c("sox") ? " + SOX1 positive" : ""} — more factors mean higher chance of small cell lung cancer.`);
        if (ct === "none") L.push("<b>CT chest now</b>; FDG-PET if CT non-diagnostic.");
        else if (ct === "ctneg") L.push("CT negative — do <b>FDG-PET</b>; repeat imaging at 3–6 months.");
        else if (ct === "petneg") L.push("CT + PET negative — <b>repeat at 3–6 months</b> (sooner if high risk); SCLC found in 96% within one year when present.");
        else L.push("Tumour found — oncology; tumour treatment often improves LEMS.");
      }
      L.push("Symptoms: 3,4-diaminopyridine first; pyridostigmine only as add-on; IVIG 2 g/kg or prednisolone ± azathioprine if not controlled. Avoid aminoglycosides and magnesium.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  spastsort(el, U) {
    el.innerHTML = `<h4>Progressive spastic paraparesis — what to exclude</h4><div class="row">${sel("tempo", "Course", [["yrs", "Slow over years"], ["mon", "Over weeks–months"], ["static", "Present since infancy, not worsening"]])}${sel("fam", "Family", [["none", "No family history"], ["yes", "Relatives affected"]])}</div><div class="checks">${chk("lvl", "Sensory level or back/neck pain")}${chk("arm", "Arm symptoms, numb clumsy hands")}${chk("vib", "Marked vibration/position loss")}${chk("b12", "Vegetarian, metformin, gastric surgery, nitrous oxide, anaemia")}${chk("cu", "Zinc supplements, bariatric surgery (copper)")}${chk("htlv", "Transfusion, IV drugs, sex work, endemic area, breastfed by carrier")}${chk("mnd", "Fasciculations, wasting, bulbar signs")}${chk("rel", "Previous optic neuritis or relapses")}${chk("cx", "Ataxia, optic atrophy, deafness, seizures, intellectual disability")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const tempo = g("tempo").value, fam = g("fam").value;
      L.push("<b>MRI of the whole spine and brain</b> first for everyone.");
      if (c("lvl") || c("arm") || tempo === "mon") L.push("Level, arm/neck features or a faster course: <b>cord compression or cervical myelopathy</b> — urgent MRI.");
      if (c("vib") || c("b12")) L.push("<b>B12 deficiency</b> (subacute combined degeneration) — check B12 ± methylmalonic acid and treat.");
      if (c("cu")) L.push("Check <b>copper</b> (and zinc) — copper-deficiency myelopathy mimics B12.");
      if (c("htlv")) L.push("<b>HTLV-1 myelopathy</b> — serum and CSF serology/PCR.");
      if (c("mnd")) L.push("Lower motor neuron or bulbar signs — MND/primary lateral sclerosis; EMG.");
      if (c("rel")) L.push("Relapses/optic neuritis — MS or NMOSD.");
      if (tempo === "static") L.push("Non-progressive since infancy — spastic diplegic <b>cerebral palsy</b> more likely; HSP if family affected or slowly worsening.");
      if (fam === "yes" && !c("lvl") && !c("mnd")) L.push(c("cx") ? "<b>Complicated HSP</b> likely — genetic panel with counselling." : "<b>Pure HSP</b> likely once mimics excluded — genetic panel with counselling.");
      if (fam === "none" && tempo === "yrs") L.push("No family history does not exclude HSP (recessive or new mutation) — test only after mimics excluded.");
      L.push("Also send HIV and syphilis serology. Treat spasticity (baclofen/tizanidine, botulinum toxin), bladder urgency (oxybutynin) and give physiotherapy.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  msacrit(el, U) {
    el.innerHTML = `<h4>MSA — MDS 2022 criteria (simplified)</h4><div class="row"><label>Age at onset (years)<input type="number" data-k="age" min="0" max="100" step="1"></label><label>Supine systolic BP<input type="number" data-k="sbp1" min="50" max="250" step="1"></label><label>Standing systolic BP<input type="number" data-k="sbp2" min="40" max="250" step="1"></label>${sel("oht", "BP drop measured by", [["3", "3 minutes standing"], ["10", "10 minutes standing"]])}<label>Post-void residual (mL)<input type="number" data-k="pvr" min="0" max="2000" step="10"></label>${sel("cer", "Cerebellar signs (gait/limb ataxia, dysarthria, nystagmus)", [["0", "None"], ["1", "One"], ["2", "Two or more"]])}</div><div class="checks">${chk("entry", "Sporadic, progressive (no family history)")}${chk("urge", "Urinary urge incontinence")}${chk("park", "Parkinsonism")}${chk("poorld", "Poor levodopa response (< 30% on up to 1000 mg ≥ 1 month)")}${chk("s1", "Supportive: stridor or inspiratory sighs")}${chk("s2", "Supportive: severe speech/swallow problems or instability within 3 y")}${chk("s3", "Supportive: antecollis/Pisa, jerky myoclonic tremor, cold hands, pathological laughing/crying")}${chk("ed", "Erectile dysfunction under 60")}${chk("mri", "MRI marker (putaminal atrophy/hypointensity, hot cross bun, MCP atrophy)")}${chk("excl", "Exclusion: strong lasting levodopa response, early dementia/hallucinations, vertical gaze palsy, anosmia")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value), s1 = parseFloat(g("sbp1").value), s2 = parseFloat(g("sbp2").value), pvr = parseFloat(g("pvr").value), oht = g("oht").value, cer = +g("cer").value;
      const drop = (!isNaN(s1) && !isNaN(s2)) ? s1 - s2 : NaN;
      if (!isNaN(drop)) L.push(`Systolic drop ${drop} mmHg — ${drop >= 20 ? "<b>neurogenic OH criterion met</b>" : "below 20 mmHg"}.`);
      const noh = drop >= 20;
      const autEst = (noh && oht === "3") || (!isNaN(pvr) && pvr > 100) || c("urge");
      const autProb = noh || (!isNaN(pvr) && pvr > 0) || c("urge");
      const supp = ["s1", "s2", "s3"].filter(c).length, suppAll = supp + (c("ed") ? 1 : 0);
      const entry = c("entry") && (isNaN(age) || age > 30);
      if (!entry) L.push("Entry criteria not confirmed — must be sporadic, progressive, onset after age 30.");
      if (c("excl")) L.push("<b>Exclusion feature present</b> — MSA unlikely; consider PD, DLB, PSP.");
      const motorEst = (c("park") && c("poorld")) || cer >= 2;
      const established = entry && !c("excl") && autEst && motorEst && suppAll >= 2 && c("mri");
      const coreProb = [autProb, c("park"), cer >= 1].filter(Boolean).length;
      const probable = entry && !c("excl") && coreProb >= 2 && supp >= 1;
      L.push(established ? "<b>Clinically established MSA</b>." : probable ? "<b>Clinically probable MSA</b>" + (autEst && motorEst && suppAll >= 2 && !c("mri") ? " (would be established with an MRI marker)." : ".") : "Criteria for MSA not met with entered data.");
      if (!isNaN(pvr) && pvr > 100) L.push(`Residual ${pvr} mL — teach intermittent self-catheterisation.`);
      if (noh) L.push("OH: fluids/salt, compression, head-up bed ~10 cm; fludrocortisone, midodrine (check supine BP), pyridostigmine. Avoid oxybutynin/tamsulosin/sildenafil where possible; mirabegron for urgency.");
      if (c("s1")) L.push("Stridor — sleep study and airway review.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  aecrit(el, U) {
    el.innerHTML = `<h4>Autoimmune encephalitis — 2016 "possible AE" entry criteria</h4><div class="row">${sel("ons", "Onset to current state", [["sub", "Under 3 months"], ["long", "Over 3 months"]])}${sel("hsv", "HSV PCR in CSF", [["na", "Not done"], ["neg", "Negative"], ["pos", "Positive"]])}</div><div class="checks">${chk("mem", "Working (short-term) memory deficit")}${chk("ams", "Altered mental status / lethargy / personality change")}${chk("psy", "New psychiatric symptoms")}${chk("foc", "New focal CNS findings")}${chk("sz", "New-onset seizures")}${chk("csf", "CSF pleocytosis (> 5 cells/µL)")}${chk("mri", "MRI suggestive (e.g. mesial temporal T2/FLAIR)")}${chk("dysk", "Orofacial dyskinesia, catatonia or autonomic instability")}${chk("fbds", "Frequent brief arm–face dystonic jerks")}${chk("alt", "Alternative cause (infection, metabolic, drug, tumour) reasonably excluded")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const sub = g("ons").value === "sub", hsv = g("hsv").value;
      const core = c("mem") || c("ams") || c("psy");
      const sup = ["foc", "sz", "csf", "mri"].filter(c).length;
      if (hsv === "pos") L.push("<b>HSV encephalitis</b> — IV aciclovir; watch for post-HSV anti-NMDAR relapse weeks later.");
      else if (hsv === "na") L.push("Send CSF HSV PCR and give aciclovir until negative.");
      const possible = sub && core && sup >= 1 && c("alt");
      if (possible) L.push(`<b>Meets possible autoimmune encephalitis</b> (subacute, core feature, ${sup} supportive). Send <b>serum AND CSF</b> antibodies; start steroids + IVIG or plasma exchange without waiting.`);
      else {
        const miss = [];
        if (!sub) miss.push("onset < 3 months");
        if (!core) miss.push("memory deficit, altered mental status or psychiatric symptoms");
        if (sup < 1) miss.push("≥ 1 of focal signs, seizures, CSF pleocytosis, supportive MRI");
        if (!c("alt")) miss.push("reasonable exclusion of other causes");
        L.push("Possible AE not yet met — missing: " + miss.join("; ") + ".");
      }
      if (c("dysk")) L.push("Dyskinesia/catatonia/autonomic instability suggests <b>anti-NMDAR</b> — CSF antibody; pelvic imaging for ovarian teratoma.");
      if (c("fbds")) L.push("Brief arm–face dystonic seizures suggest <b>LGI1</b> — check sodium; early immunotherapy.");
      if (c("psy") && !c("foc") && !c("sz") && !c("csf") && !c("mri") && !c("dysk")) L.push("Isolated psychiatric picture without neuro signs is rarely AE — reassess, but keep a low threshold for LP/MRI/EEG.");
      L.push("Serum-only NMDAR or low-titre GAD65 positivity is less specific; NMDAR needs CSF confirmation.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  cvtcheck(el, U) {
    el.innerHTML = `<h4>Cerebral venous thrombosis — suspicion and treatment check</h4><div class="row"><label>Platelets (×10⁹/L)<input type="number" data-k="plt" min="1" max="1500" step="1"></label><label>GCS<input type="number" data-k="gcs" min="3" max="15" step="1"></label></div><div class="checks">${chk("hd", "New persistent/worsening headache")}${chk("sz", "Seizure")}${chk("pap", "Papilloedema / blurred vision")}${chk("foc", "Focal deficit or aphasia")}${chk("preg", "Pregnant or within 6 weeks postpartum")}${chk("ocp", "Oestrogen contraceptive")}${chk("inf", "Ear/sinus/face infection")}${chk("vac", "Adenoviral COVID vaccine in past 4 weeks")}${chk("conf", "Venogram confirms CVT")}${chk("ich", "Haemorrhagic infarct on scan")}${chk("deter", "Worsening despite heparin / herniation signs")}${chk("aps", "Antiphospholipid syndrome or severe thrombophilia")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const plt = parseFloat(g("plt").value), gcs = parseFloat(g("gcs").value);
      const feat = ["hd", "sz", "pap", "foc"].filter(c).length, risk = ["preg", "ocp", "inf", "vac", "aps"].filter(c).length;
      if (!c("conf")) L.push(feat && risk ? `<b>Suspect CVT</b> (${feat} feature${feat > 1 ? "s" : ""} + ${risk} risk factor${risk > 1 ? "s" : ""}) — CT + CT venogram or MRI + MRV now.` : feat ? "Features present — consider venography if headache persistent, seizures or papilloedema." : "Enter features and risk factors.");
      if (c("vac") && !isNaN(plt) && plt < 150) L.push("<b>Possible VITT</b> (recent vaccine + low platelets) — avoid heparin; urgent haematology.");
      if (c("conf")) {
        if (!(c("vac") && plt < 150)) L.push("<b>Anticoagulate now</b> with full-dose LMWH (UFH if surgery may be needed)" + (c("ich") ? " — <b>haemorrhagic infarct is not a contraindication</b>." : "."));
        L.push(c("preg") ? "Pregnant: continue LMWH; avoid warfarin/DOAC in pregnancy." : "Then warfarin or dabigatran for 3–12 months" + (c("aps") ? "; <b>long-term</b> anticoagulation for APS/severe thrombophilia." : "."));
      }
      if (c("sz")) L.push("Seizure: start an antiseizure medicine (e.g. levetiracetam).");
      if (c("deter") || (!isNaN(gcs) && gcs < 9)) L.push("<b>High risk</b> (deterioration/GCS < 9) — ICU; neurosurgery for decompression if herniation; endovascular therapy if worsening on anticoagulation.");
      if (c("ocp")) L.push("Stop oestrogen contraception; use non-hormonal or progestogen-only method.");
      if (c("inf")) L.push("Treat the infection source (antibiotics, ENT review).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
