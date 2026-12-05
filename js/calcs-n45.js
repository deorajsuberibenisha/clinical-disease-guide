/* New-disease batch N-45 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n45.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  slipgrade(el, U) {
    el.innerHTML = `<h4>Spondylolisthesis — slip grade and management step (Merck 2026; AAOS)</h4><div class="row"><label>Forward slip (mm)<input type="number" data-k="slip" min="0" max="100" step="0.5"></label><label>AP length of lower vertebral body (mm)<input type="number" data-k="body" min="10" max="80" step="0.5"></label><label>Or slip (% if known)<input type="number" data-k="pct" min="0" max="100" step="1"></label><label>Age (years)<input type="number" data-k="age" min="5" max="100" step="1"></label></div><div class="checks">${chk("pain", "Back pain")}${chk("acute", "Sudden onset in an athlete (recent pars fracture)")}${chk("rad", "Leg numbness, tingling or weakness")}${chk("claud", "Leg pain on walking eased by sitting or bending")}${chk("prog", "Slip larger than on previous X-ray")}${chk("fail", "Pain despite months of good non-operative care")}${chk("ces", "Saddle numbness or new bladder/bowel problem")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const slip = n("slip"), body = n("body"), age = n("age");
      let pct = n("pct");
      if (!isNaN(slip) && !isNaN(body) && body > 0) pct = (slip / body) * 100;
      if (c("ces")) L.push("<b>Possible cauda equina syndrome — emergency surgical referral now.</b>");
      let gr = 0;
      if (!isNaN(pct)) {
        gr = pct <= 25 ? 1 : pct <= 50 ? 2 : pct <= 75 ? 3 : 4;
        L.push("Slip <b>" + pct.toFixed(0) + "% → grade " + ["I", "II", "III", "IV"][gr - 1] + "</b>" + (pct > 50 ? " — <b>high grade</b> (> 50%): more pain, nerve injury and need for surgery." : " — low grade."));
      } else L.push("Enter slip and vertebral body length (lateral X-ray), or the % slip.");
      const surg = pct > 50 || c("rad") || c("prog") || c("fail");
      if (surg) L.push("Refer to a spine surgeon: " + [pct > 50 ? "high-grade slip" : "", c("prog") ? "progressing slip" : "", c("rad") ? "nerve symptoms" : "", c("fail") ? "failed non-operative care" : ""].filter(Boolean).join(", ") + ". Options: fusion; pars repair for less severe slips; decompression if nerves compressed.");
      if (!surg && (c("pain") || c("acute"))) {
        L.push("Non-operative: rest from provoking sport, NSAID (e.g. ibuprofen), physiotherapy — core stabilisation and hamstring stretching.");
        L.push(c("acute") ? "Acute pars fracture: consider a brace to allow healing." : "Long-standing pain: bracing is not helpful (fracture unlikely to heal).");
      }
      if (!c("pain") && !c("rad") && !c("claud") && !isNaN(pct) && pct <= 50) L.push("Asymptomatic low-grade slip: reassure; no treatment needed.");
      if (c("claud")) L.push("Neurogenic claudication → likely lumbar spinal stenosis: MRI; physiotherapy, analgesia ± neuropathic agents; epidural steroid in selected; decompression if severe. Check pulses to exclude vascular claudication.");
      if (!isNaN(age) && age < 18) L.push("Still growing: repeat X-rays to watch for progression (slips progress in growth spurts).");
      if (!isNaN(age) && age > 50 && !isNaN(pct)) L.push("Age > 50: likely degenerative (type III) slip, commonly L4–L5.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  cjdcheck(el, U) {
    el.innerHTML = `<h4>Rapidly progressive dementia — CJD likelihood and mimic checklist (Merck 2026)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="10" max="100" step="1"></label><label>Duration of decline (months)<input type="number" data-k="mo" min="0" max="60" step="0.5"></label></div><p><b>Clinical</b></p><div class="checks">${chk("my", "Myoclonus (startle)")}${chk("at", "Ataxia / incoordination")}${chk("vis", "Visual disturbance or agnosia")}${chk("psy", "Psychiatric onset (anxiety, depression)")}${chk("fh", "Family history of CJD / prion disease")}${chk("exp", "Neurosurgery, tissue transplant, or beef exposure in an at-risk country")}</div><p><b>Tests</b></p><div class="checks">${chk("mri", "DWI MRI: cortical ribbon and/or basal ganglia hyperintensity")}${chk("rtq", "CSF RT-QuIC positive")}${chk("eeg", "EEG periodic sharp wave complexes")}</div><p><b>Mimics excluded</b></p><div class="checks">${chk("x_thy", "Thyroid antibodies checked (Hashimoto encephalopathy)")}${chk("x_enc", "Encephalitis / CSF infection screen")}${chk("x_vas", "CNS vasculitis considered")}${chk("x_drug", "Lithium / bismuth excluded")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const age = n("age"), mo = n("mo");
      const cl = ["my", "at", "vis"].filter(c).length, ts = ["mri", "rtq", "eeg"].filter(c).length;
      const mim = ["x_thy", "x_enc", "x_vas", "x_drug"], miss = mim.filter(k => !c(k));
      if (!isNaN(mo)) L.push(mo <= 24 ? "Decline over " + mo + " months — rapidly progressive: CJD must be considered." : "Decline over > 2 years — CJD less typical (most die within 6 months).");
      if (cl) L.push(cl + " supporting clinical feature(s) (myoclonus, ataxia, visual).");
      if (c("rtq")) L.push("<b>RT-QuIC positive</b> — ~99% specific for prion disease.");
      if (c("mri")) L.push("DWI pattern strongly suggests CJD.");
      if (c("eeg")) L.push("Periodic sharp waves support CJD (seen in ~65%).");
      if (!c("mri") && !c("rtq")) L.push("Next: MRI with DWI and CSF RT-QuIC (plus routine CSF).");
      if (miss.length) L.push("<b>Still to exclude:</b> " + miss.map(k => ({ x_thy: "Hashimoto encephalopathy (steroid-responsive)", x_enc: "encephalitis", x_vas: "CNS vasculitis", x_drug: "lithium/bismuth toxicity" })[k]).join("; ") + ". Also rapid Alzheimer, Lewy body dementia, intravascular lymphoma.");
      if ((c("rtq") || c("mri")) && !miss.length) L.push("<b>Probable CJD</b> — supportive and palliative plan; advance directives now; prion precautions for CNS tissue/instruments.");
      if (c("fh")) L.push("Family history: PRNP genetic testing and counselling for relatives (autosomal dominant).");
      if (c("psy") && !isNaN(age) && age < 30) L.push("Young + psychiatric onset: consider variant CJD (BSE beef exposure); survival ~1.5 years.");
      if (c("exp")) L.push("Possible iatrogenic/acquired exposure — document and inform infection control.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  pkuphe(el, U) {
    el.innerHTML = `<h4>PKU — phenylalanine level interpretation (Merck 2024)</h4><div class="row"><label>Plasma phenylalanine<input type="number" data-k="phe" min="0" max="3000" step="0.1"></label><label>Unit${"<select data-k=\"u\"><option value=\"mg\">mg/dL</option><option value=\"um\">µmol/L</option></select>"}</label><label>Situation${"<select data-k=\"ctx\"><option value=\"new\">New positive screen / new diagnosis</option><option value=\"tx\">Child on treatment</option><option value=\"preg\">Woman planning or in pregnancy</option><option value=\"ad\">Adult on treatment</option></select>"}</label></div><div class="checks">${chk("bh4", "Biopterin/neopterin profile done and normal")}${chk("neuro", "Neurological problems despite good Phe control")}${chk("sap", "Sapropterin trial done")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const v = n("phe"), u = g("u").value, ctx = g("ctx").value;
      if (isNaN(v)) { L.push("Enter the plasma phenylalanine level."); }
      else {
        const mg = u === "mg" ? v : v / 60.54, um = u === "mg" ? v * 60.54 : v;
        L.push("Phe = <b>" + mg.toFixed(1) + " mg/dL ≈ " + Math.round(um) + " µmol/L</b>.");
        if (ctx === "new") {
          if (mg > 20) L.push("> 20 mg/dL — typical of <b>classic PKU</b>: start phenylalanine-restricted diet (Phe-free formula) now.");
          else if (mg > 6) L.push("> 6 mg/dL — <b>needs treatment</b> (partial deficiency often < 8–10 mg/dL on normal diet): start diet; PAH genetics to classify.");
          else L.push("≤ 6 mg/dL — mild hyperphenylalaninaemia: monitor; very mild forms may not need treatment.");
          if (!c("bh4")) L.push("<b>Send urine (± blood) biopterin/neopterin profile now</b> — BH4 deficiency needs extra treatment.");
          if (!c("sap") && mg > 6) L.push("Plan a sapropterin trial (all PAH deficiency).");
        } else {
          if (mg < 2) L.push("Below target (2–6 mg/dL) — too little phenylalanine for growth; increase measured natural protein.");
          else if (mg <= 6) L.push("Within target 2–6 mg/dL (120–360 µmol/L).");
          else L.push("Above target — review diet adherence, hidden protein, aspartame, intercurrent illness; dietitian review.");
          if (ctx === "preg") L.push("Pregnancy: high maternal Phe causes microcephaly, heart defects, low birth weight and developmental deficit — strict control before and throughout pregnancy with the metabolic team.");
          if (ctx === "ad") L.push("Adults: diet is lifelong; mild cognitive and mental-health problems can still occur.");
        }
      }
      if (c("neuro")) L.push("Neurological decline despite good Phe control → suspect <b>BH4 deficiency</b>: tetrahydrobiopterin 1–5 mg/kg three times daily, levodopa/carbidopa, 5-hydroxytryptophan (specialist).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  mastcrit(el, U) {
    el.innerHTML = `<h4>Systemic mastocytosis (WHO) and MCAS criteria (Merck 2026)</h4><div class="row"><label>Baseline serum tryptase (ng/mL)<input type="number" data-k="bt" min="0" max="1000" step="0.1"></label><label>Tryptase during event (ng/mL)<input type="number" data-k="et" min="0" max="1000" step="0.1"></label><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="1"></label></div><p><b>Systemic mastocytosis</b></p><div class="checks">${chk("maj", "MAJOR: multifocal dense aggregates > 15 mast cells in marrow / extracutaneous organ")}${chk("m1", "> 25% atypical or spindle-shaped mast cells")}${chk("m2", "KIT codon 816 mutation")}${chk("m3", "Mast cells CD2 and/or CD25 positive")}</div><p><b>Mast cell activation syndrome</b></p><div class="checks">${chk("sym", "Episodic symptoms of mediator release (flushing, urticaria, tachycardia, syncope, GI)")}${chk("uri", "Raised urinary N-methylhistamine, PGD2 or LTE4 during an event")}${chk("resp", "Clear response to anti-mediator therapy")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const bt = n("bt"), et = n("et"), age = n("age");
      const m4 = !isNaN(bt) && bt > 20;
      const minor = ["m1", "m2", "m3"].filter(c).length + (m4 ? 1 : 0);
      if (!isNaN(bt)) L.push("Baseline tryptase " + bt + " ng/mL — " + (bt > 20 ? "<b>> 20: minor criterion met</b>." : bt > 11.4 ? "elevated (> 11.4) but below the 20 ng/mL criterion." : "normal (typical of cutaneous mastocytosis and MCAS)."));
      const sm = (c("maj") && minor >= 1) || minor >= 3;
      L.push("<b>Systemic mastocytosis: " + (sm ? "criteria MET" : "criteria not met") + "</b> (major " + (c("maj") ? "yes" : "no") + ", minor " + minor + "/4; need 1 major + ≥ 1 minor, or ≥ 3 minor).");
      let rise = false;
      if (!isNaN(bt) && !isNaN(et)) {
        const thr = bt * 1.2 + 2;
        rise = et >= thr;
        L.push("Event tryptase threshold = baseline × 1.2 + 2 = " + thr.toFixed(1) + " ng/mL → " + (rise ? "<b>significant rise</b>." : "no significant rise."));
      }
      const med = rise || c("uri");
      const mcas = c("sym") && med && c("resp");
      if (c("sym") || med || c("resp")) L.push("<b>MCAS: " + (mcas ? "all 3 criteria met" : "not met") + "</b> (symptoms " + (c("sym") ? "✓" : "✗") + ", mediator rise " + (med ? "✓" : "✗") + ", treatment response " + (c("resp") ? "✓" : "✗") + "). MCAS is often over-diagnosed — all three are required.");
      if (sm) L.push("Treat: H1 + H2 blockers for all; adrenaline autoinjector; cromolyn/ketotifen; haematology to classify (indolent vs aggressive). Bone density.");
      else if (mcas) L.push("Treat: cromolyn/ketotifen, H1 + H2 blockers, aspirin (adults), montelukast; avoid triggers; adrenaline plan.");
      if (!sm && !isNaN(age) && age < 18) L.push("Child with skin lesions only: cutaneous mastocytosis is usual — H1 blocker; most resolve. No aspirin.");
      if (!sm && !isNaN(age) && age >= 18 && m4) L.push("Adult with tryptase > 20: bone marrow biopsy to look for systemic disease.");
      L.push("Every patient: adrenaline for anaphylaxis; avoid NSAIDs, opioids, alcohol, friction/heat, stings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ctdscore(el, U) {
    const S = [["wt", "Wrist AND thumb sign", 3], ["wo", "Wrist OR thumb sign (only one)", 1], ["pc", "Pectus carinatum", 2], ["pe", "Pectus excavatum or chest asymmetry", 1], ["hv", "Hindfoot valgus", 2], ["pp", "Pes planus (without hindfoot valgus)", 1], ["px", "Spontaneous pneumothorax", 2], ["de", "Dural ectasia (MRI)", 2], ["pa", "Protrusio acetabuli (X-ray)", 2], ["sc", "Scoliosis (Cobb ≥ 20°) or thoracolumbar kyphosis", 1], ["el", "Reduced elbow extension", 1], ["fa", "≥ 3 of 5 facial features", 1], ["st", "Skin striae", 1], ["my", "Myopia > 3 dioptres", 1], ["mv", "Mitral valve prolapse (echo)", 1], ["sg", "Reduced upper/lower segment AND increased arm span/height", 1]];
    const B = [["b5l", "Left little finger extends > 90°"], ["b5r", "Right little finger extends > 90°"], ["btl", "Left thumb touches forearm"], ["btr", "Right thumb touches forearm"], ["bel", "Left elbow hyperextends > 10°"], ["ber", "Right elbow hyperextends > 10°"], ["bkl", "Left knee hyperextends > 10°"], ["bkr", "Right knee hyperextends > 10°"], ["bsp", "Palms flat on floor, knees straight"]];
    el.innerHTML = `<h4>Marfan systemic score (revised Ghent) and Beighton hypermobility score (Merck 2025–26)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="1"></label><label>Puberty${"<select data-k=\"pub\"><option value=\"post\">Postpubertal</option><option value=\"pre\">Prepubertal</option></select>"}</label><label>Aortic root Z-score (echo)<input type="number" data-k="z" min="-5" max="15" step="0.1"></label></div><div class="checks">${chk("el_", "Ectopia lentis")}${chk("fbn", "FBN1 pathogenic variant")}${chk("fh", "First-degree relative with Marfan")}</div><p><b>Systemic score</b></p><div class="checks">${S.map(([k, t, p]) => chk(k, t + " (" + p + ")")).join("")}</div><p><b>Beighton (1 point each)</b></p><div class="checks">${B.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const age = n("age"), z = n("z");
      let sc = 0;
      S.forEach(([k, , p]) => { if (c(k)) sc += p; });
      if (c("wt") && c("wo")) sc -= 1;
      if (c("hv") && c("pp")) sc -= 1;
      if (c("pc") && c("pe")) sc -= 1;
      const sys = sc >= 7;
      L.push("<b>Systemic score " + sc + "/20</b> — " + (sys ? "≥ 7: positive." : "below 7.") + (c("wt") && c("wo") ? " (Wrist/thumb counted once as 3.)" : "") + (c("hv") && c("pp") ? " (Foot counted once as 2.)" : "") + (c("pc") && c("pe") ? " (Chest counted once as 2.)" : ""));
      const zc = c("fh") && !isNaN(age) && age <= 20 ? 3 : 2;
      const dil = !isNaN(z) && z >= zc;
      if (!isNaN(z)) L.push("Aortic root Z " + z + " → " + (dil ? "<b>dilated</b>" : "not dilated") + " (cut-off ≥ " + zc + (zc === 3 ? " — family history and age ≤ 20" : "") + ").");
      let dx = false, why = "";
      if (!c("fh")) {
        if (dil && (c("fbn") || c("el_") || sys)) { dx = true; why = "aortic root dilation + " + (c("fbn") ? "FBN1" : c("el_") ? "ectopia lentis" : "systemic score ≥ 7"); }
        else if (c("fbn") && c("el_")) { dx = true; why = "FBN1 + ectopia lentis"; }
      } else if (c("el_") || dil || sys) { dx = true; why = "family history + " + (c("el_") ? "ectopia lentis" : dil ? "aortic root dilation" : "systemic score ≥ 7"); }
      L.push(dx ? "<b>Revised Ghent criteria met</b> (" + why + "). Exclude Loeys-Dietz, vascular EDS, homocystinuria (urine homocystine)." : "Ghent criteria not met — consider FBN1 testing if features suggestive; children may evolve — re-assess.");
      if (dx) L.push("Marfan care: beta-blocker and/or losartan" + (!isNaN(age) && age < 18 ? " (children: once root Z ≥ 2)" : " (all adults, maximum tolerated dose)") + "; yearly echo/eye/skeletal review; surgery when root > 5.0 cm (> 4.5 high-risk); no heavy lifting or contact sport.");
      const b = B.filter(([k]) => c(k)).length;
      const thr = !isNaN(age) && age > 50 ? 4 : g("pub").value === "pre" ? 6 : 5;
      L.push("<b>Beighton " + b + "/9</b> — " + (b >= thr ? "positive for generalised hypermobility" : "not hypermobile by Beighton") + " (cut-off ≥ " + thr + ")." + (b >= thr ? " Hypermobility alone is common; EDS needs skin/tissue features and type criteria; genetic testing for all types except hypermobile." : ""));
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
